import { handleAssistant } from '../server/runtime';
import type { AssistantEnv } from '../server/runtime';
import { googleCalendarScheduling } from '../server/google-calendar-integration';
import type { GoogleCalendarEnv } from '../server/google-calendar-integration';

export default {
  async fetch(request: Request, env: AssistantEnv & GoogleCalendarEnv, ctx: ExecutionContext) {
    if (new URL(request.url).pathname.startsWith('/api/assistant/')) return handleAssistant(request,env,ctx,fetch,googleCalendarScheduling(env));
    return env.ASSETS.fetch(request);
  },
};
