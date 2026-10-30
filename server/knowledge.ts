import { faqs } from '../src/faq-data';
import { pricingFaqs } from '../src/pricing-faq-data';

export type SiteAnswer = {id:'process'|'start'|'markets';question:string;answer:string;href:string;sourceTitle:string};

// Share the published copy with the assistant so an edit to the site's FAQ is
// reflected in the answers rather than creating a second business policy.
const process=faqs.find(item=>item.id==='process')!;
const start=faqs.find(item=>item.id==='start')!;
const markets=pricingFaqs.find(item=>item.id==='markets')!;
export const siteAnswers:SiteAnswer[]=[
  {id:'process',question:process.question,answer:process.answer,href:'/contact/#faq',sourceTitle:'Our process'},
  {id:'start',question:start.question,answer:start.answer,href:'/contact/#faq',sourceTitle:'Starting a project'},
  {id:'markets',question:markets.title,answer:markets.copy,href:'/pricing/',sourceTitle:'Markets and pricing'},
];

/** Recognize narrow general questions without taking over a service request. */
export function findSiteAnswer(query:string):SiteAnswer|undefined {
  const text=query.toLowerCase();
  const processQuestion=/\b(process|approach|stages|phases|steps)\b/.test(text)
    && /\b(your|you|nasyrtech|project|design|development|build|work|how)\b/.test(text)
    && !/\b(automation|automate|automating|automated|workflow|whatsapp|chatbot|pricing|price|prices|cost|costs|package|packages|plans?|quote|billing|fees?)\b/.test(text);
  if(processQuestion)return siteAnswers.find(item=>item.id==='process');
  const startQuestion=/\b(start|started|begin|beginning|kick[ -]?off)\b/.test(text)
    && /\b(how|where|what|can|project|nasyrtech|you)\b/.test(text)
    && !/\b(timeline|delivery|schedule|deadline|price|prices|pricing|cost|costs|package|packages|plans?|quote|billing|fees?)\b/.test(text);
  if(startQuestion)return siteAnswers.find(item=>item.id==='start');
  const marketQuestion=(/\b(countr(?:y|ies)|markets?|regions?|locations?|abroad|overseas|international(?:ly)?|worldwide|global(?:ly)?|australia|australian|aus|canada|canadian|gcc|usa|uk|united states|united kingdom|dubai|uae|saudi|qatar|bahrain|kuwait|oman)\b|\bthe us\b/i.test(query)||/\bUS\b/.test(query))
    && /\b(work|serve|available|clients?|customers?|business(?:es)?|people|countries|markets|regions|locations)\b/.test(text)
    && !/\b(design|redesign|develop|build|advertis\w*|campaign|seo|package|pricing|prices?|cost|quote)\b/.test(text);
  if(marketQuestion)return siteAnswers.find(item=>item.id==='markets');
  return undefined;
}
