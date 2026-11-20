import { newConcepts, specialties } from "./showcase-content";
import { completedProjects } from './completed-projects';
import { expansionProjects } from './project-expansion';
import { projects, services } from "./content";
import { cityNames, studioContact } from '../shared/studio-locations';
import { offerings } from './service-offerings';
import { marketPath, markets } from './market-index';
import { marketPhotos } from './market-photos';

export const origin = "https://www.nasyrtech.com";
export const navigation = [
  { label: "The studio", href: "/about/" },
  { label: "Services", href: "/services/" },
  { label: "Pricing", href: "/pricing/" },
  { label: "Portfolio", href: "/portfolio/" },
  { label: "Case studies", href: "/case-studies/" },
];
export const projectSlugs = ["vora", "forme", "play-shift", "nasyrtech", ...newConcepts.map(p=>p.slug), ...completedProjects.map(p=>p.slug), ...expansionProjects.map(p=>p.slug)];
export const projectPath = (index: number) => `/case-studies/${projectSlugs[index]}/`;
export const servicePath = (id: string) => `/services/${id}/`;
export const contactPath = (id?: string) => id ? `/contact/?service=${encodeURIComponent(id)}#project-brief` : "/contact/";

const marketSearchTitles = new Map([
  ['toronto', 'Toronto Fintech Explainer Videos & Web Design | NasyrTech'],
  ['dallas', 'Dallas Showroom Web Design & Product Animation | NasyrTech'],
]);
const offeringSearchTitles = new Map([
  ['game-prototypes', 'Game Prototypes & Interactive Testing | NasyrTech'],
  ['game-ui-ux', 'Game UI/UX Design Services | NasyrTech'],
]);
const offeringSearchDescriptions = new Map([
  ['website-design', 'Plan a custom website or redesign. Download the editable project brief and URL map, and compare NasyrTech’s design and development packages.'],
]);

export type Page = { path: string; kind: "home" | "about" | "services" | "service" | "specialty" | "offering" | "pricing" | "portfolio" | "cases" | "case" | "contact" | "locations" | "service-areas" | "market" | "privacy" | "terms" | "not-found"; title: string; description: string; index?: number; image?: string; imageAlt?: string; projectStatus?: string; liveUrl?: string };
export const pages: Page[] = [
  { path: "/", kind: "home", title: "NasyrTech | Branding, Web Development & AI Automation", description: "NasyrTech connects branding, website and app development, animation, digital marketing and AI automation. Explore our services and plan your next project." },
  { path: "/about/", kind: "about", title: "About NasyrTech | A Creative & Technology Studio", description: "Meet NasyrTech: a creative digital agency connecting brand design, development, motion, marketing and AI. Discover our approach to thoughtful digital work." },
  { path: "/services/", kind: "services", title: "Design, Development & AI Services | NasyrTech", description: "Explore NasyrTech services: branding, websites, e-commerce, apps, digital marketing, animation, games and AI automation. Find the right direction for your project." },
  { path: "/pricing/", kind: "pricing", title: "Service Pricing & Packages | NasyrTech", description: "Compare USD prices and package inclusions for branding, websites, apps, SEO, social media, animation, games and AI automation. One-time projects and monthly plans." },
  { path: "/portfolio/", kind: "portfolio", title: "Web, Apps, Games & Animation Portfolio | NasyrTech", description: "Explore NasyrTech work: Cybertruck 3D, CDRC, FastestVPN, Zoox, Boddle, Cobra Kai and published animation films, alongside original AI workflow concepts." },
  { path: "/case-studies/", kind: "cases", title: "Digital, AI & Animation Case Studies | NasyrTech", description: "See website walkthroughs, mobile app visuals, game projects and animation work. Explore NasyrTech project contributions and original AI automation concepts." },
  { path: "/contact/", kind: "contact", title: "Contact NasyrTech | Phone, Addresses & Project Enquiries", description: `Call ${studioContact.phone} or email NasyrTech about your project. Find our addresses in ${cityNames}.`, image: "/images/nasyrtech-locations.png", imageAlt: "Map of NasyrTech locations in Canada, the United States and the United Arab Emirates" },
  { path: "/privacy-policy/", kind: "privacy", title: "Privacy Policy | NasyrTech", description: "Learn how NasyrTech handles enquiries, assistant conversations, cookies and personal information, and how to contact us with privacy requests." },
  { path: "/terms-and-conditions/", kind: "terms", title: "Terms and Conditions | NasyrTech", description: "Read NasyrTech's website and project terms, including packages, revisions, payments, deliverables, cancellations and refund requests." },
  { path: "/locations/", kind: "locations", title: "Toronto, Sheridan, Brooklyn & Dubai Locations | NasyrTech", description: "Find NasyrTech addresses in Toronto, Sheridan, Brooklyn and Dubai. Contact our digital agency for branding, web development, SEO, paid media and AI automation.", image: "/images/nasyrtech-locations.png", imageAlt: "NasyrTech locations in Toronto, Sheridan, Brooklyn and Dubai" },
  { path: "/service-areas/", kind: "service-areas", title: "Digital Agency Service Areas & City Guides | NasyrTech", description: "Explore NasyrTech’s web design, workflow automation, marketing and animation services by city, with local project briefs and clear pricing.", image: "/images/markets/service-areas-globe.webp", imageAlt: "NasyrTech service areas on a world globe" },
  ...markets.map((market, index): Page => ({
    kind: 'market', index, path: marketPath(market.slug),
    title: marketSearchTitles.get(market.slug) ?? `${market.city} Web Design, Automation, Marketing & Animation | NasyrTech`,
    description: market.description,
    image: marketPhotos[market.slug] ? `/images/markets/${market.slug}-1280.webp` : `/images/markets/${market.slug}-atlas.webp`,
    imageAlt: marketPhotos[market.slug]?.alt ?? `Atlas centered on ${market.city}, ${market.country}`,
  })),
  ...services.map((service, index): Page => ({ path: servicePath(service.id), kind: "service", index, title: `${service.title} Services | NasyrTech`, description: service.description, image: `/images/services/${service.image}-1440.webp`, imageAlt: service.alt })),
  ...specialties.map((item,index):Page=>{
    const worksheet = item.slug === 'workflow-automation';
    return {path:`/services/${item.slug}/`, kind:"specialty", index,
      title: worksheet ? 'Workflow Automation Services & Time Savings Calculator | NasyrTech' : `${item.title} | NasyrTech`,
      description: worksheet ? 'Compare up to three workflows, estimate weekly time saved and see when setup pays back. Plan a workflow automation pilot with NasyrTech.' : item.intro,
      image: worksheet ? '/images/services/workflow-worksheet-social.webp' : projects[item.project].image,
      imageAlt: worksheet ? 'Workflow worksheet example showing 1 hour 45 minutes of estimated weekly capacity from routing 25 enquiries' : projects[item.project].alt};
  }),
  ...offerings.map((item,index):Page=>({path:`/services/${item.slug}/`,kind:'offering',index,title:offeringSearchTitles.get(item.slug) ?? `${item.title} Services | NasyrTech`,description:offeringSearchDescriptions.get(item.slug) ?? item.intro,image:`/images/services/${services[item.parent].image}-1440.webp`,imageAlt:services[item.parent].alt})).filter(page=>!specialties.some(item=>page.path===`/services/${item.slug}/`)),
  ...projects.map((project, index): Page => ({ path: projectPath(index), kind: "case", index, title: `${project.name} — ${project.slug==='boddle'?'Educational Game Case Study':project.type} | NasyrTech`, description: project.status==='completed'?`${project.name}: ${project.type}. Explore NasyrTech's project contribution, actual published visuals, approach and delivered scope.`:`${project.description} Explore the brief, creative direction and applications behind this original NasyrTech concept study.`, image: project.image, imageAlt: project.alt, projectStatus:project.status==='completed'?'Completed':project.status==='in-house'?'In-house identity':'Concept study',liveUrl:project.liveUrl })),
];
export function resolvePage(path: string): Page {
  const normalized = `/${path.split("?")[0].split("#")[0].split("/").filter(Boolean).join("/")}`;
  const canonical = normalized === "/" ? "/" : `${normalized}/`;
  return pages.find(page => page.path === canonical) ?? { path: "/404/", kind: "not-found", title: "Page Not Found | NasyrTech", description: "Find your next direction. Explore NasyrTech services, portfolio and case studies." };
}
