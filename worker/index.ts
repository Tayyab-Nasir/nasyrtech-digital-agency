import { handleAssistant } from '../server/runtime';
import type { AssistantEnv } from '../server/runtime';

export default {
  async fetch(request: Request, env: AssistantEnv, ctx: ExecutionContext) {
    if (new URL(request.url).pathname.startsWith('/api/assistant/')) return handleAssistant(request,env,ctx);
    return env.ASSETS.fetch(request);
  },
};
