import { services, projects } from '../src/content';
import { offerings, offeringPath, pricingPath } from '../src/service-offerings';
import { plansFor } from '../src/pricing-data';
import { projectSlugs } from '../src/routes';
import type { AssistantOffering, Specialist } from '../shared/assistant';

export const catalog: AssistantOffering[] = offerings.map(item => ({
  slug: item.slug, title: item.title, family: services[item.parent].id,
  description: item.intro, href: offeringPath(item),
  pricingHref: pricingPath(services[item.parent].id, item.slug), plans: plansFor(item),
}));
export const catalogBySlug = new Map(catalog.map(item => [item.slug, item]));
export const serviceOverview = services.map(item => ({name: item.title, description: item.description, href: `/services/${item.id}/`}));
export const projectOverview = projects.map((item, index) => ({
  name: item.name, description: item.description, scope: item.type,
  status: item.status, href: `/case-studies/${projectSlugs[index]}/`,
}));

const aliases: [RegExp, string[]][] = [
  [/\b(redesign|rebuild|refresh|existing website|business website|new website)\b/i, ['website-design']],
  [/\b(shopify|online store|storefront|ecommerce|e-commerce)\b/i, ['shopify-development']],
  [/\b(wordpress|webflow)\b/i, ['wordpress-webflow']],
  [/\b(logo|logotype|wordmark)\b/i, ['logo-design']],
  [/\b(brand|branding|identity)\b/i, ['brand-identity']],
  [/\b(seo|search engine|organic traffic)\b/i, ['seo']],
  [/\b(ppc|google ads|paid ads|adwords)\b/i, ['google-ads-ppc']],
  [/\b(social media|instagram|facebook|linkedin)\b/i, ['social-media-management']],
  [/\b(whatsapp|whats app)\b/i, ['whatsapp-automation']],
  [/\b(chatbot|chat bot)\b/i, ['ai-chatbots']],
  [/\b(voice agent|voice bot)\b/i, ['ai-voice-agents']],
  [/\b(automation|automate|workflow)\b/i, ['workflow-automation']],
  [/\b(mobile app|ios|android|flutter)\b/i, ['mobile-app-development']],
  [/\b(web app|saas platform)\b/i, ['web-app-development']],
  [/\b(3d product|product animation)\b/i, ['3d-product-animation']],
  [/\b(2d|explainer|animated video|animation)\b/i, ['2d-animation']],
  [/\b(game|gaming|unity|unreal)\b/i, ['game-development']],
];
const stopWords = new Set('the and for with what how can need want your our have a an i my me to of is do you it that on in are please price pricing package packages cost'.split(' '));
export function retrieveCatalog(query: string, page = '/', history = '') {
  const words = query.toLowerCase().match(/[a-z0-9]+/g)?.filter(word => word.length > 2 && !stopWords.has(word)) ?? [];
  const context = `${query} ${history}`;
  let path='/', pageOffering='';
  try {
    const url=new URL(page,'https://nasyrtech.invalid');
    path=url.pathname.endsWith('/')?url.pathname:`${url.pathname}/`;
    pageOffering=url.searchParams.get('service')||'';
  } catch { /* A malformed page hint must not change the catalog. */ }
  return catalog.map(item => {
    let score = 0;
    const title = `${item.title} ${item.slug}`.toLowerCase();
    if (query.toLowerCase().includes(item.title.toLowerCase())) score += 100;
    for (const word of words) score += title.includes(word) ? 4 : item.description.toLowerCase().includes(word) ? 1 : 0;
    if (path === item.href || pageOffering === item.slug) score += 100;
    for (const [pattern, slugs] of aliases) if (pattern.test(query) && slugs.includes(item.slug)) score += 24;
    // A follow-up such as "what is the difference?" keeps the previous subject.
    if (words.length < 4) for (const [pattern, slugs] of aliases) if (pattern.test(context) && slugs.includes(item.slug)) score += 8;
    return {item, score};
  }).filter(entry => entry.score > 0).sort((a, b) => b.score - a.score).slice(0, 3).map(entry => entry.item);
}

export function specialistFor(family: string): Specialist {
  const map: Record<string,Specialist> = {'branding-design':'designer', 'websites-ecommerce':'developer', 'apps-products':'developer', 'marketing-growth':'marketing', 'animation-video':'animation', 'games-experiences':'developer', 'ai-automation':'ai'};
  return map[family] ?? 'consultant';
}
