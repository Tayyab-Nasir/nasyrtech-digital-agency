import { useRef, useState } from "react";
import { motion as m, useScroll, useTransform } from "framer-motion";
import { ArrowLeft, ArrowUpRight, Asterisk } from "@phosphor-icons/react";
import { AnimatedWords, useSiteMotion } from "./MotionExperience";
import { PhysicsLink, PhysicsButton } from "./PhysicsControl";
import { BrandLogo } from "./BrandLogo";
import { projects, services } from "./content";
import { StudyCard } from "./CaseStudies";
import ServicesGallery from "./ServicesGallery";
import AboutSection from "./AboutSection";
import ProcessSection from "./ProcessSection";
import FAQSection from "./FAQSection";
import ContactSection from "./ContactSection";
import { contactPath, projectPath, servicePath } from "./routes";
import type { Page } from "./routes";

function PageHeading({ first, second, body, ready }: { first: string; second: string; body: string; ready: boolean }) {
  return <section className="inner-hero section">
    <h1><AnimatedWords text={first} play={ready}/><br/><span className="soft-word"><AnimatedWords text={second} play={ready}/></span></h1>
    <div className="inner-hero-bottom"><BrandLogo symbolOnly tone="blue" animated/><p className="inner-lede">{body}</p></div>
  </section>;
}

function ImageStage({ src, alt, logo = false, eager = false, srcSet, position }: { src: string; alt: string; logo?: boolean; eager?: boolean; srcSet?: string; position?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const enabled = useSiteMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  return <div ref={ref} className={`inner-image-stage ${logo ? "is-logo" : ""}`}>
    <m.img src={src} srcSet={srcSet} sizes={srcSet ? "(max-width: 800px) 100vw, 92vw" : undefined} alt={alt} width="1200" height="800" loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : "auto"} decoding="async" style={{ y: enabled ? y : 0, scale: enabled && !logo ? 1.14 : 1, objectPosition:position }}/>
  </div>;
}

function ProjectInvitation({ serviceId, title = "Your next big idea.", second = "Let’s make it happen." }: { serviceId?: string; title?: string; second?: string }) {
  return <section className="section page-invitation">
    <h2><AnimatedWords text={title}/><br/><span className="soft-word"><AnimatedWords text={second}/></span></h2>
    <PhysicsLink href={contactPath(serviceId)} className="pill-button dark">Plan your project <ArrowUpRight size={20}/></PhysicsLink>
  </section>;
}

const projectServices = [[0, 1], [0, 1], [4, 5, 3], [0, 1, 4]];
const conceptNotes = [
  { challenge: "Make everyday listening feel like a personal statement. The concept asks how a new audio brand could stand out through a recognisable identity, without relying on a long list of technical claims.", application: "A bold packaging direction gives the product a clear presence on a shelf or a screen. The same typography, palette and image language carry into merchandise, campaign layouts and a proposed digital storefront.", takeaway: "One confident visual system, from the first impression to the product in your hands." },
  { challenge: "Create a skincare direction that makes choosing feel simple. The brief explores how restraint, useful product information and tactile materials could bring clarity to a crowded category.", application: "A packaging family and storefront direction share generous spacing and a clear hierarchy. Silver and chalk-white materials create continuity between the physical product and its digital presentation.", takeaway: "A calm, coherent identity that gives the product room to speak." },
  { challenge: "Turn the energy of gaming into a visual world people would want to enter. The concept explores a campaign that feels expressive across static images, motion and interactive touchpoints.", application: "The art direction establishes a language for campaign graphics, proposed motion sequences and interactive experiences. These are exploratory directions; they are not presented as a shipped game or measured campaign.", takeaway: "A visual invitation to participate, built around the energy of play." },
  { challenge: "Connect a broad creative and technology offering through one recognisable identity. The supplied circuit-inspired N and custom wordmark provide the starting point for the NasyrTech experience.", application: "The original mark appears in the opening animation, site navigation, editorial sections and dimensional footer. Royal blue, Archivo typography and repeatable motion connect the identity across the website.", takeaway: "A consistent digital identity with movement built into its expression." },
];

const serviceApproach = [
  ["Start with what makes you different.", "We explore your audience, positioning and existing brand before shaping the visual direction. The goal is an identity that feels like your business wherever it appears.", "Leave with a system you can use.", "Agreed deliverables can include production-ready artwork, practical brand guidance and application files. We define formats and usage needs with you before design begins."],
  ["Design the journey. Build the detail.", "We map the content, customer actions and technical requirements together. That informs the site structure, interface design and platform choice—whether a business website, Shopify store or marketplace presence.", "A considered path to launch.", "Responsive behavior, accessible navigation, descriptive metadata and performance-minded media are part of the build. Walmart and eBay work stays within each platform’s available features."],
  ["Make a useful idea easy to use.", "We turn your product goals into user journeys, wireframes and interactive designs. Features, integrations and the first release are scoped around the people who will use the product.", "From interface to working product.", "Web and mobile development brings the agreed design to life. Testing covers key journeys and device behavior; handover and ongoing improvements are planned around your project."],
  ["Start with the audience, not the channel.", "We connect your positioning, offer and customer journey before selecting the right mix of search, social, paid campaigns, email and outreach.", "Make every iteration informed.", "Campaign structure, creative, measurement and reporting are agreed to suit your goals. Search positions, traffic and leads depend on many factors; the focus is on useful work and clear learning."],
  ["Give your story a clear direction.", "We shape the message, script and storyboard before production. Whether an explainer, product animation, SaaS walkthrough or ad, the format follows the story and the audience.", "Built for where it will be seen.", "Aspect ratios, duration, captions and delivery formats are planned for your intended channels. Voice, character, product and AI-avatar requirements are agreed before the final production scope."],
  ["An experience people can take part in.", "We explore the play loop, audience, platform and interaction model first. Art direction and prototypes help make the experience tangible before the full build.", "Design, test, refine.", "Game design and development connect interface, mechanics, art and implementation. Testing and iteration focus on how the experience feels, with platform and release requirements agreed in the brief."],
  ["Start with the work worth automating.", "We map the task, data and systems involved before choosing a model or tool. That can mean an AI assistant, voice agent, WhatsApp workflow or a connected e-commerce process.", "Keep people in control.", "Integration boundaries, permissions, human review points and failure handling are part of the design. We test the workflow against real operating needs before planning rollout and improvements."],
];

function ServicesPage({ ready }: { ready: boolean }) {
  return <>
    <PageHeading first="Big picture." second="Every little detail." body="Branding, development, marketing and AI. Seven connected disciplines, shaped around the things your business needs next." ready={ready}/>
    <ServicesGallery heading={false}/>
    <section className="section service-directory" aria-labelledby="directory-title">
      <div className="section-intro"><h2 id="directory-title"><AnimatedWords text="Find your"/><br/><span className="soft-word"><AnimatedWords text="next direction."/></span></h2><p>Explore the thinking, deliverables and possibilities<br/>behind each service.</p></div>
      <div className="directory-list">{services.map(service => <a href={servicePath(service.id)} className="directory-row" key={service.id}><h3><AnimatedWords text={service.title}/></h3><p>{service.preview}</p><ArrowUpRight size={26}/></a>)}</div>
    </section>
    <FAQSection/><ProjectInvitation/>
  </>;
}

function ServicePage({ index, ready }: { index: number; ready: boolean }) {
  const service = services[index], approach = serviceApproach[index];
  const next = services[(index + 1) % services.length];
  return <>
    <section className="section service-page-hero">
      <nav className="breadcrumbs" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><a href="/services/">Services</a><span>/</span><span aria-current="page">{service.title}</span></nav>
      <h1><AnimatedWords text={service.title} play={ready}/><span className="blue-word">.</span></h1>
      <div className="service-hero-grid"><p className="inner-lede">{service.description}</p><PhysicsLink href={contactPath(service.id)} className="pill-button dark">Plan a project <ArrowUpRight size={20}/></PhysicsLink></div>
      <div className="service-page-photo"><ImageStage src={`/images/services/${service.image}-1440.webp`} srcSet={[720,1440,2560,3840].map(w=>`/images/services/${service.image}-${w}.webp ${w}w`).join(", ")} alt={service.alt} position={service.position} eager/></div>
    </section>
    <section className="section service-scope"><div><h2><AnimatedWords text="What we"/><br/><span className="soft-word"><AnimatedWords text="can create."/></span></h2><p>{service.preview}</p></div><div className="scope-groups">{service.groups.map(group=><div className="scope-group" key={group.title}><h3><AnimatedWords text={group.title}/></h3><ul>{group.items.map(item=><li key={item}>{item}</li>)}</ul></div>)}</div></section>
    <section className="section service-approach"><h2><AnimatedWords text="The thinking"/><br/><span className="soft-word"><AnimatedWords text="behind the making."/></span></h2><div>{[0,2].map(i=><article key={approach[i]}><h3><AnimatedWords text={approach[i]}/></h3><p>{approach[i+1]}</p></article>)}</div></section>
    <ProjectInvitation serviceId={service.id}/>
    <section className="section related-direction"><a href={servicePath(next.id)}><h2><AnimatedWords text={next.title}/></h2><ArrowUpRight size={40}/></a><a className="text-link" href="/services/">View all services <ArrowUpRight size={18}/></a></section>
  </>;
}

function PortfolioPage({ ready }: { ready: boolean }) {
  const [filter,setFilter] = useState("All work");
  const filters = ["All work", "Branding", "Digital", "Motion & play"];
  const matches = (index:number) => filter==="All work" || (filter==="Branding" && index!==2) || (filter==="Digital" && [1,3].includes(index)) || (filter==="Motion & play" && [2,3].includes(index));
  const visible = projects.map((_,index)=>index).filter(matches);
  return <>
    <PageHeading first="A little taste" second="of what’s possible." body="Original explorations in identity, digital experiences and motion. A collection of ideas that shows how we think, make and connect." ready={ready}/>
    <section className="section portfolio-collection" aria-label="Portfolio">
      <div className="portfolio-toolbar"><div className="portfolio-filters" aria-label="Filter projects">{filters.map(label=><PhysicsButton key={label} className={filter===label?"is-selected":""} aria-pressed={filter===label} onClick={()=>setFilter(label)}>{label}</PhysicsButton>)}</div><p role="status">{visible.length} concept {visible.length===1?"study":"studies"}</p></div>
      <div className="studies-grid">{visible.map(index=><StudyCard key={projects[index].name} index={index}/>)}</div>
      <p className="concept-disclosure">Self-initiated concepts and our in-house identity. Creative directions, not commissioned client projects.</p>
    </section>
    <ProjectInvitation title="Imagine your brand here." second="Let’s make it real."/>
  </>;
}

function CasesPage({ ready }: { ready: boolean }) {
  return <>
    <PageHeading first="Behind the work." second="Inside the thinking." body="From the first question to a connected visual direction. Explore the briefs, decisions and applications behind our original concept studies." ready={ready}/>
    <section className="section case-index" aria-label="Case studies">{projects.map((project,index)=><a key={project.name} href={projectPath(index)} className="case-index-row" data-cursor="READ"><div className={`case-index-image ${index===3?"is-logo":""}`}><img src={project.image} alt={project.alt} width="1200" height="800" loading="lazy"/></div><div className="case-index-copy"><h2><AnimatedWords text={project.name}/></h2><p className="case-category">{project.type}</p><p className="case-index-description">{project.description}</p><span className="case-read">Explore the concept <ArrowUpRight size={22}/></span><span className="concept-label">{index===3?"In-house identity":"Self-initiated concept"} / 2026</span></div></a>)}</section>
    <ProjectInvitation/>
  </>;
}

function CasePage({ index, ready }: { index:number; ready:boolean }) {
  const project=projects[index], notes=conceptNotes[index], next=(index+1)%projects.length;
  return <>
    <section className="section case-page-hero">
      <nav className="breadcrumbs" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><a href="/case-studies/">Case studies</a><span>/</span><span aria-current="page">{project.name}</span></nav>
      <div className="case-title-row"><h1><AnimatedWords text={project.name} play={ready}/></h1><p>{project.description}</p></div>
      <div className="case-meta"><span>{project.type}</span><span>{index===3?"In-house identity":"Self-initiated concept"}</span><span>2026</span></div>
    </section>
    <div className="case-cover"><ImageStage src={project.image} alt={project.alt} logo={index===3} eager/></div>
    <section className="section case-narrative"><aside><h2><AnimatedWords text="The brief."/></h2><p>{index===3?"Our own identity, brought into the digital experience.":"An independent exploration of what a brand could become."}</p><div className="case-tags">{project.tags.map(tag=><span key={tag}>{tag}</span>)}</div></aside><div><p className="case-lead">{project.body[0]}</p><p>{notes.challenge}</p><h2><AnimatedWords text="The direction."/></h2><p>{project.body[1]}</p><h2><AnimatedWords text="The application."/></h2><p>{notes.application}</p><p className="case-disclosure">{project.body[2]}</p></div></section>
    <section className="section case-takeaway"><Asterisk size={54} weight="bold" aria-hidden="true"/><h2><AnimatedWords text={notes.takeaway}/></h2></section>
    <section className="section case-service-links"><h2><AnimatedWords text="Connect the disciplines."/></h2><div>{projectServices[index].map(i=><a className="directory-row" key={services[i].id} href={servicePath(services[i].id)}><h3>{services[i].title}</h3><ArrowUpRight size={24}/></a>)}</div></section>
    <ProjectInvitation title="A direction for your brand." second="A place to begin."/>
    <a className="next-case section" href={projectPath(next)}><div><h2><AnimatedWords text={projects[next].name}/></h2><span>Explore the next concept</span><p>{projects[next].description}</p></div><img src={projects[next].image} alt={projects[next].alt} width="1200" height="800" loading="lazy"/><ArrowUpRight size={42}/></a>
  </>;
}

function AboutPage({ ready }: { ready:boolean }) {
  return <>
    <PageHeading first="Independent minds." second="Shared ambition." body="We’re NasyrTech. A creative and technology studio bringing thoughtful design and technical craft to the same table." ready={ready}/>
    <section className="section studio-introduction"><div className="studio-identity"><BrandLogo tone="blue" animated/><p>Ideas. Identity. Impact.</p></div><div><h2><AnimatedWords text="One studio."/><br/><span className="soft-word"><AnimatedWords text="Connected thinking."/></span></h2><p>A brand is more than what it looks like. It’s the way a website works, the story a film tells, the conversation a campaign starts and the time a better workflow gives back.</p><p>Our services bring those pieces together. Start with one challenge, or connect design, development, marketing and AI around a bigger idea.</p><PhysicsLink href="/services/" className="text-link">Explore what we do <ArrowUpRight size={20}/></PhysicsLink></div></section>
    <AboutSection standalone/>
    <ProcessSection/>
    <section className="section studio-collaboration"><h2><AnimatedWords text="Good work starts"/><br/><span className="soft-word"><AnimatedWords text="with a conversation."/></span></h2><div><p>You bring the context: your audience, ambition and the things that need to work better. We bring questions, creative directions and a practical plan for making the right thing.</p><p>Scope, deliverables and feedback points are agreed together. The result should feel like your business, with a clear path from first idea to final handover.</p><PhysicsLink className="pill-button" href="/contact/">Plan your next chapter <ArrowUpRight size={20}/></PhysicsLink></div></section>
  </>;
}

export default function InnerPages({page,ready}:{page:Page;ready:boolean}) {
  if(page.kind==="services")return <ServicesPage ready={ready}/>;
  if(page.kind==="service")return <ServicePage index={page.index!} ready={ready}/>;
  if(page.kind==="portfolio")return <PortfolioPage ready={ready}/>;
  if(page.kind==="cases")return <CasesPage ready={ready}/>;
  if(page.kind==="case")return <CasePage index={page.index!} ready={ready}/>;
  if(page.kind==="about")return <AboutPage ready={ready}/>;
  if(page.kind==="contact")return <><ContactSection standalone ready={ready}/><section className="section contact-next"><h2><AnimatedWords text="A clear place to start."/></h2><div><p>Choose the services you need, describe the idea and download your brief. You can keep it, refine it, and use it to prepare for a project conversation.</p><p>Direct inquiries and social-profile links are being set up. The brief stays on your device; this form does not send or store your details.</p><a className="text-link" href="/services/">Not sure where to begin? Explore our services <ArrowUpRight size={20}/></a></div></section><FAQSection/></>;
  return <><PageHeading first="A different direction." second="This page isn’t here." body="The page may have moved, or the address may be incomplete. The studio, services and portfolio are ready to explore." ready={ready}/><div className="section not-found-actions"><PhysicsLink href="/" className="pill-button dark"><ArrowLeft size={19}/>Back to the homepage</PhysicsLink><PhysicsLink href="/services/" className="pill-button">Explore services <ArrowUpRight size={19}/></PhysicsLink></div></>;
}

