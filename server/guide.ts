import type { AssistantReply, ChatTurn } from '../shared/assistant';
import { catalog, retrieveCatalog, specialistFor } from './catalog';

// This deliberately limited, clearly labelled fallback never impersonates AI.
// It offers published catalog cards only when a visitor supplies a service hint.
const serviceHint = /\b(brand(?:ing)?|logo|graphic|identity|guidelines?|packaging|merchandise|website|websites|web\s+design|web\s+development|redesign|e-?commerce|shopify|store|wordpress|webflow|apps?|saas|mobile|ios|android|flutter|ui|ux|marketing|seo|search\s+engine|google\s+ads|ppc|adwords|social\s+media|facebook|instagram|linkedin|email|outreach|lead\s+generation|animation|animated|explainer|motion|video|2d|3d|ugc|avatar|games?|gaming|unity|unreal|ai|artificial\s+intelligence|chatbots?|voice\s+agents?|automation|workflow|whatsapp|inventory)\b/i;
const meetingHint = /\b(meeting|appointment|consultation|book\s+a\s+call|schedule\s+a\s+call|speak\s+to|talk\s+to)\b/i;

export function answerGuide(messages: ChatTurn[], page: string, calendarConnected = false): AssistantReply {
  const latest = messages.at(-1)!.content;
  const history = messages.filter(message => message.role === 'user').slice(-4).map(message => message.content).join(' ');
  const base: AssistantReply = {
    mode: 'guide', offerings: [], suggestions: ['Explore website design', 'Explore branding', 'Explore AI automation'],
    nextStep: 'question', specialist: 'consultant', sources: [{title: 'Explore all services', href: '/services/'}],
    reply: 'I can guide you through NasyrTech’s published services and packages. What would you like to build or improve?',
  };
  let pageHasService = false;
  try {
    const url = new URL(page, 'https://nasyrtech.invalid');
    const pathname = url.pathname.endsWith('/') ? url.pathname : `${url.pathname}/`;
    pageHasService = catalog.some(item => item.href === pathname || item.slug === url.searchParams.get('service'));
  } catch { /* The page hint is optional. */ }
  const hasService = serviceHint.test(history) || pageHasService;
  const latestTopic = [...messages].reverse().find(message => message.role === 'user' && serviceHint.test(message.content));
  const selected = hasService ? retrieveCatalog(serviceHint.test(latest) ? latest : latestTopic?.content || latest, page, history).slice(0, 1) : [];
  if (meetingHint.test(latest)) {
    const explicit = /\bdesigner\b/i.test(latest) ? 'designer' : /\bdeveloper\b/i.test(latest) ? 'developer'
      : /\bmarketing\s+specialist\b/i.test(latest) ? 'marketing' : /\banimation\s+specialist\b/i.test(latest) ? 'animation'
        : /\bai\s+specialist\b/i.test(latest) ? 'ai' : undefined;
    return {
      ...base, offerings: selected, specialist: explicit || (selected[0] ? specialistFor(selected[0].family) : 'consultant'),
      reply: calendarConnected
        ? 'You can use the form below to choose an available time if your specialist has a connected calendar. Nothing is booked until you confirm and the booking succeeds.'
        : 'You can request a conversation with a specialist using the form below. Your preferred time is a request; no meeting or invitation is confirmed yet.',
      suggestions: ['Explore website design', 'Compare packages'], nextStep: 'meeting',
      sources: selected.length ? [{title: selected[0].title, href: selected[0].href}] : base.sources,
    };
  }
  if (!selected.length) return base;
  const item = selected[0];
  return {
    mode: 'guide', offerings: selected, specialist: specialistFor(item.family), nextStep: 'packages',
    reply: `Here is a published option for ${item.title}. Compare the price, scope, timing and exclusions below. What are you hoping to achieve?`,
    suggestions: ['Compare packages', 'Request a meeting'],
    sources: [{title: item.title, href: item.href}],
  };
}
