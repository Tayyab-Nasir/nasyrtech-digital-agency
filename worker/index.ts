import { handleAssistant, ownerIdentity } from '../server/runtime';
import type { AssistantEnv } from '../server/runtime';
import { googleCalendarScheduling } from '../server/google-calendar-integration';
import type { GoogleCalendarEnv } from '../server/google-calendar-integration';
import { gmailNotifications } from '../server/gmail-integration';
import type { GmailEnv } from '../server/gmail-integration';
import { zohoMailNotifications } from '../server/zoho-mail-integration';
import type { ZohoMailEnv } from '../server/zoho-mail-integration';
import { inboxHtml } from '../server/inbox-html';

export default {
  async fetch(request: Request, env: AssistantEnv & GoogleCalendarEnv & GmailEnv & ZohoMailEnv, ctx: ExecutionContext) {
    const path = new URL(request.url).pathname;
    if (path === '/api/assistant/admin/zoho-diagnostic') {
      const headers = {'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff','X-Robots-Tag':'noindex'};
      if (env.ASSISTANT_ZOHO_DIAGNOSTIC !== 'true') return new Response(null,{status:404,headers});
      if (request.method !== 'GET') return new Response(null,{status:405,headers});
      const site=request.headers.get('Sec-Fetch-Site');
      if (!ownerIdentity(request,env).authorized || (site && site !== 'same-origin' && site !== 'none')) return new Response(null,{status:403,headers});
      const settings=zohoMailNotifications({...env,ASSISTANT_ZOHO_ENABLED:'true'});
      return Response.json({ok:settings?await settings.gateway.check():false},{headers});
    }
    if (path.startsWith('/api/assistant/')) {
      // An explicitly selected but incomplete Zoho setup stays disabled; it
      // must never silently fall back to another mailbox.
      const notifications = env.ASSISTANT_ZOHO_ENABLED === 'true' ? zohoMailNotifications(env) : gmailNotifications(env);
      return handleAssistant(request,env,ctx,fetch,googleCalendarScheduling(env),notifications);
    }
    if (path === '/assistant-inbox' || path.startsWith('/assistant-inbox/')) {
      const isDocument = ['/assistant-inbox', '/assistant-inbox/', '/assistant-inbox/index.html'].includes(path);
      const response = isDocument ? null : await env.ASSETS.fetch(request);
      const headers = new Headers(response?.headers);
      headers.set('Cache-Control', 'private, no-store');
      headers.set('Referrer-Policy', 'no-referrer');
      headers.set('X-Content-Type-Options', 'nosniff');
      headers.set('X-Frame-Options', 'DENY');
      headers.set('X-Robots-Tag', 'noindex, nofollow, noarchive');
      if (isDocument) {
        headers.set('Content-Security-Policy', "frame-ancestors 'none'");
        if (!['GET', 'HEAD'].includes(request.method)) {
          headers.set('Allow', 'GET, HEAD');
          return new Response(null, {status: 405, headers});
        }
        if (path !== '/assistant-inbox/') {
          headers.set('Location', '/assistant-inbox/');
          return new Response(null, {status: 308, headers});
        }
        headers.set('Content-Type', 'text/html; charset=utf-8');
        return new Response(request.method === 'HEAD' ? null : inboxHtml, {status: 200, headers});
      }
      return new Response(response!.body, {status: response!.status, statusText: response!.statusText, headers});
    }
    return env.ASSETS.fetch(request);
  },
};
