// Run after `npm run build`. All provider responses are synthetic and every
// outbound request is intercepted; this does not contact Google or OpenAI.
import assert from 'node:assert/strict';
import {randomUUID} from 'node:crypto';
import {readFile, readdir} from 'node:fs/promises';
import {resolve} from 'node:path';
import {Miniflare, convertV4MiniflareOptions} from 'miniflare';

const calendarId='studio@example.test', ownerEmail='owner@example.test';
const policy={
  timeZone:'UTC', windows:Array.from({length:7},(_,day)=>({day,startMinute:0,endMinute:1440})),
  durationMinutes:30, intervalMinutes:30, minimumNoticeMinutes:0, maximumAdvanceDays:14,
};
const bindings={
  OPENAI_API_KEY:'synthetic-provider-credential',
  ASSISTANT_CALENDAR_ENABLED:'true',
  ASSISTANT_GOOGLE_CLIENT_ID:'synthetic-client',
  ASSISTANT_GOOGLE_CLIENT_SECRET:'synthetic-secret',
  ASSISTANT_GOOGLE_REFRESH_TOKEN:'synthetic-refresh',
  ASSISTANT_GOOGLE_CALENDARS:JSON.stringify({developer:{calendarId,ownerEmail,policy}}),
  ASSISTANT_GMAIL_ENABLED:'true',
  ASSISTANT_GMAIL_CLIENT_ID:'synthetic-mail-client',
  ASSISTANT_GMAIL_CLIENT_SECRET:'synthetic-mail-secret',
  ASSISTANT_GMAIL_REFRESH_TOKEN:'synthetic-mail-refresh',
  ASSISTANT_GMAIL_SENDER_ADDRESS:'sender@example.test',
  ASSISTANT_GMAIL_OWNER_ADDRESS:ownerEmail,
};
let event,writes=0,reads=0,aiRequests=0;
const sent=[],unexpected=[];
const outboundService=async request=>{
  const url=new URL(request.url);
  if(url.href==='https://oauth2.googleapis.com/token')
    return Response.json({access_token:'synthetic-access',token_type:'Bearer',expires_in:3600});
  if(url.href==='https://www.googleapis.com/calendar/v3/freeBusy'){
    const input=await request.json();
    return Response.json({timeMin:input.timeMin,timeMax:input.timeMax,calendars:{[calendarId]:{busy:[]}}});
  }
  if(url.origin==='https://www.googleapis.com'&&url.pathname.endsWith('/events')&&request.method==='POST'){
    writes++;event=await request.json();
    return Response.json({...event,status:'confirmed',conferenceData:{createRequest:{status:{statusCode:'pending'}}}});
  }
  if(url.origin==='https://www.googleapis.com'&&url.pathname.includes('/events/')&&request.method==='GET'){
    reads++;
    return Response.json({...event,status:'confirmed',conferenceData:{createRequest:{status:{statusCode:'success'}},entryPoints:[{entryPointType:'video',uri:'https://meet.google.com/abc-defg-hij'}]}});
  }
  if(url.href==='https://gmail.googleapis.com/gmail/v1/users/me/messages/send'){
    const body=await request.json();sent.push(Buffer.from(body.raw,'base64url').toString('utf8'));
    return Response.json({id:`synthetic-${sent.length}`});
  }
  if(url.href==='https://api.openai.com/v1/responses'){
    aiRequests++;
    return new Response(null,{status:302,headers:{Location:'https://other.example.test/collect'}});
  }
  unexpected.push(`${request.method} ${url.origin}${url.pathname}`);
  return new Response('blocked',{status:403});
};

const mf=new Miniflare(convertV4MiniflareOptions({
  modules:true, scriptPath:resolve('dist/server/index.js'), compatibilityDate:'2026-05-15',
  compatibilityFlags:['nodejs_compat'], d1Databases:{DB:'synthetic'}, bindings, outboundService,
}));
try{
  const db=await mf.getD1Database('DB');
  for(const file of (await readdir('drizzle')).filter(name=>name.endsWith('.sql')).sort()){
    const sql=await readFile(resolve('drizzle',file),'utf8');
    for(const statement of sql.split('--> statement-breakpoint').map(item=>item.trim()).filter(Boolean))
      await db.prepare(statement).run();
  }
  const config=await mf.dispatchFetch('https://nasyrtech.test/api/assistant/config');
  assert.equal(config.status,200);
  const cookie=config.headers.get('set-cookie').split(';')[0],info=await config.json();
  assert.equal(info.calendarConnected,true);
  assert.equal(info.emailConnected,true);
  const send=(path,body)=>mf.dispatchFetch(`https://nasyrtech.test/api/assistant/${path}`,{
    method:'POST',headers:{Origin:'https://nasyrtech.test',Cookie:cookie,'X-Assistant-CSRF':info.csrf,'Content-Type':'application/json'},
    body:JSON.stringify(body),
  });
  const date=new Date();date.setUTCDate(date.getUTCDate()+1);date.setUTCHours(12,0,0,0);
  const submit=async(emailConsent,offset)=>{
    const start=date.valueOf()+offset;
    const lead={
      firstName:'Test',lastName:'Visitor',email:'visitor@example.test',phone:'+1 202 555 0100',
      company:'Synthetic QA',website:'https://example.test',offering:'website-design',plan:'Focused',
      specialist:'developer',brief:'A five-page website redesign for a test business.',timezone:'UTC',
      preferredTime:new Date(start).toISOString().slice(0,16),preferredInstant:start,
      calendarConsent:true,emailConsent,consent:true,idempotencyKey:randomUUID(),websiteTrap:'',
    };
    const savedResponse=await send('leads',lead);
    assert.equal(savedResponse.status,201);
    const saved=await savedResponse.json();
    const response=await send('book',{reference:saved.reference,specialist:'developer',start,confirm:true});
    assert.equal(response.status,200);
    const result=await response.json();
    assert.equal(result.state,'confirmed');
    assert.equal(result.conference,'pending');
    // No booking-status request follows: the Worker must finish after the
    // response through its own waitUntil task.
    const id=saved.reference.slice(3),deadline=Date.now()+8000;
    let booking,notices=[];
    while(Date.now()<deadline){
      booking=await db.prepare('SELECT state,conference,meet_url FROM assistant_bookings WHERE id=?').bind(id).first();
      notices=(await db.prepare('SELECT recipient_role,state FROM assistant_notifications WHERE booking_id=?').bind(id).all()).results;
      if(booking?.conference==='ready'&&(!emailConsent||(notices.length===2&&notices.every(row=>row.state==='accepted'))))break;
      await new Promise(resolve=>setTimeout(resolve,100));
    }
    assert.equal(booking?.conference,'ready');
    assert.equal(booking?.meet_url,'https://meet.google.com/abc-defg-hij');
    if(!emailConsent){
      // Allow the background task to finish its notification check.
      await new Promise(resolve=>setTimeout(resolve,300));
      notices=(await db.prepare('SELECT recipient_role,state FROM assistant_notifications WHERE booking_id=?').bind(id).all()).results;
    }
    return notices;
  };
  const consented=await submit(true,0);
  assert.equal(writes,1);assert.equal(reads,1);
  assert.equal(consented.length,2);assert(consented.every(row=>row.state==='accepted'));
  assert.equal(sent.length,2);
  assert(sent.some(item=>item.includes('To: <visitor@example.test>')));
  assert(sent.some(item=>item.includes('To: <owner@example.test>')));
  const unconsented=await submit(false,1800000);
  assert.equal(writes,2);assert.equal(reads,2);
  assert.equal(unconsented.length,0);assert.equal(sent.length,2);

  // The mocked provider redirects to another origin. The actual Worker must
  // refuse it and return its labelled fallback without forwarding the key.
  const chat=await send('chat',{messages:[{role:'user',content:'I need a website redesign'}],page:'/'});
  assert.equal(chat.status,200);assert.equal((await chat.json()).mode,'guide');
  assert.equal(aiRequests,1);assert.deepEqual(unexpected,[]);
  console.log('PASS: local workerd background follow-up, consent gates, and blocked provider redirect (synthetic providers only).');
}finally{
  await mf.dispose();
}
