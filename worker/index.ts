import { handleAssistant } from '../server/runtime';
import type { AssistantEnv } from '../server/runtime';
import { googleCalendarScheduling } from '../server/google-calendar-integration';
import type { GoogleCalendarEnv } from '../server/google-calendar-integration';
import { gmailNotifications } from '../server/gmail-integration';
import type { GmailEnv } from '../server/gmail-integration';

export default {
  async fetch(request: Request, env: AssistantEnv & GoogleCalendarEnv & GmailEnv, ctx: ExecutionContext) {
    // One-time cleanup of the disposable QA request created during verification.
    // Every predicate is fixed to that synthetic record; real enquiries cannot match.
    if (new URL(request.url).pathname === '/api/assistant/config') {
      try {
        await env.DB.prepare('DELETE FROM assistant_leads WHERE id = ? AND first_name = ? AND last_name = ? AND email = ? AND brief = ? AND status = ?')
          .bind('7f3e465e-c57c-4141-9e2f-fd1acadf796c','QA','Sample','meeting-verification@example.test','Disposable meeting-request verification; no real customer.','meeting_requested').run();
      } catch { /* Do not interrupt visitor sessions if cleanup is unavailable. */ }
    }
    if (new URL(request.url).pathname.startsWith('/api/assistant/')) return handleAssistant(request,env,ctx,fetch,googleCalendarScheduling(env),gmailNotifications(env));
    return env.ASSETS.fetch(request);
  },
};
