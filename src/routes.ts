import { newConcepts, specialties } from "./showcase-content";
import { projects, services } from "./content";

export const origin = "https://nasyrtech.tayyab-nasir007.chatgpt.site";
export const navigation = [
  { label: "The studio", href: "/about/" },
  { label: "Services", href: "/services/" },
  { label: "Portfolio", href: "/portfolio/" },
  { label: "Case studies", href: "/case-studies/" },
];
export const projectSlugs = ["vora", "forme", "play-shift", "nasyrtech", ...newConcepts.map(p=>p.slug)];
export const projectPath = (index: number) => `/case-studies/${projectSlugs[index]}/`;
export const servicePath = (id: string) => `/services/${id}/`;
export const contactPath = (id?: string) => id ? `/contact/?service=${encodeURIComponent(id)}#project-brief` : "/contact/";

export type Page = { path: string; kind: "home" | "about" | "services" | "service" | "specialty" | "portfolio" | "cases" | "case" | "contact" | "not-found"; title: string; description: string; index?: number; image?: string; imageAlt?: string };
export const pages: Page[] = [
  { path: "/", kind: "home", title: "NasyrTech | Branding, Web Development & AI Automation", description: "NasyrTech connects branding, website and app development, animation, digital marketing and AI automation. Explore our services and plan your next project." },
  { path: "/about/", kind: "about", title: "About NasyrTech | A Creative & Technology Studio", description: "Meet NasyrTech: a creative digital agency connecting brand design, development, motion, marketing and AI. Discover our approach to thoughtful digital work." },
  { path: "/services/", kind: "services", title: "Design, Development & AI Services | NasyrTech", description: "Explore NasyrTech services: branding, websites, e-commerce, apps, digital marketing, animation, games and AI automation. Find the right direction for your project." },
  { path: "/portfolio/", kind: "portfolio", title: "Creative Portfolio | Branding & Digital | NasyrTech", description: "Explore NasyrTech’s original portfolio of brand, digital and motion concepts. Filter the work and discover the thinking behind branding, web, app, marketing, motion and AI projects." },
  { path: "/case-studies/", kind: "cases", title: "Brand & Digital Design Case Studies | NasyrTech", description: "Go behind the work with NasyrTech’s concept case studies. Explore the creative brief, visual direction and brand applications across original studio explorations." },
  { path: "/contact/", kind: "contact", title: "Contact NasyrTech | Plan Your Creative Project", description: "Plan your branding, website, app, animation, marketing or AI project with NasyrTech. Select your services and download a project brief to start the conversation." },
  ...services.map((service, index): Page => ({ path: servicePath(service.id), kind: "service", index, title: `${service.title} Services | NasyrTech`, description: service.description, image: `/images/services/${service.image}-1440.webp`, imageAlt: service.alt })),
  ...specialties.map((item,index):Page=>({path:`/services/${item.slug}/`,kind:"specialty",index,title:`${item.title} | NasyrTech`,description:item.intro,image:projects[item.project].image,imageAlt:projects[item.project].alt})),
  ...projects.map((project, index): Page => ({ path: projectPath(index), kind: "case", index, title: `${project.name} — ${project.type} | NasyrTech`, description: `${project.description} Explore the brief, creative direction and applications behind this original NasyrTech concept study.`, image: project.image, imageAlt: project.alt })),
];
export function resolvePage(path: string): Page {
  const normalized = `/${path.split("?")[0].split("#")[0].split("/").filter(Boolean).join("/")}`;
  const canonical = normalized === "/" ? "/" : `${normalized}/`;
  return pages.find(page => page.path === canonical) ?? { path: "/404/", kind: "not-found", title: "Page Not Found | NasyrTech", description: "Find your next direction. Explore NasyrTech services, portfolio and case studies." };
}
