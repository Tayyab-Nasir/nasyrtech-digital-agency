import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../../worker/index.ts';

test('private inbox responses retain content and carry protective headers',async()=>{
  const env={ASSETS:{fetch:async()=>new Response('Inbox shell',{status:200,headers:{'Content-Type':'text/html','Cache-Control':'public, max-age=600'}})}};
  for(const path of ['/assistant-inbox','/assistant-inbox/','/assistant-inbox/index.html']){
    const response=await worker.fetch(new Request(`https://nasyrtech.test${path}`),env,{});
    assert.equal(await response.text(),'Inbox shell');
    assert.equal(response.headers.get('cache-control'),'private, no-store');
    assert.equal(response.headers.get('x-frame-options'),'DENY');
    assert.equal(response.headers.get('x-content-type-options'),'nosniff');
    assert.equal(response.headers.get('referrer-policy'),'no-referrer');
    assert.equal(response.headers.get('x-robots-tag'),'noindex, nofollow, noarchive');
  }
});

test('public assets keep their existing cache behavior',async()=>{
  const env={ASSETS:{fetch:async()=>new Response('Public asset',{headers:{'Cache-Control':'public, max-age=600'}})}};
  const response=await worker.fetch(new Request('https://nasyrtech.test/assets/example.js'),env,{});
  assert.equal(await response.text(),'Public asset');
  assert.equal(response.headers.get('cache-control'),'public, max-age=600');
  assert.equal(response.headers.get('x-frame-options'),null);
});
