import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { motion as m } from 'framer-motion';
import { ArrowUpRight, ArrowRight, Check, PenNib, Code, DeviceMobile, Megaphone, FilmStrip, GameController, Circuitry, MagnifyingGlass, Plus } from '@phosphor-icons/react';
import { services } from './content';
import { AnimatedWords, useSiteMotion } from './MotionExperience';
import { PhysicsLink } from './PhysicsControl';
import { ScrollArtwork, serviceArt } from './VisualMedia';
import { PortfolioCard, ServiceProcess } from './ShowcaseExperience';
import { serviceStories } from './showcase-content';
import { servicePath } from './routes';
import { offerings, offeringPath, offeringContact, pricingPath } from './service-offerings';
import type { Offering } from './service-offerings';
import { PixelReveal } from './PixelReveal';

const icons=[PenNib,Code,DeviceMobile,Megaphone,FilmStrip,GameController,Circuitry];
const projectsByFamily=[[11,0],[11,10],[12,13],[11,7],[18,20],[14,15],[16,17]];
const startingPoints=[
  'Your business story, audience, existing brand files and the applications you need. For print work, include the supplier’s dimensions and production requirements.',
  'Your business goals, sitemap or product collection, brand assets and existing platform details. We also review how your team will edit the content after launch.',
  'The core user journey, required features, current systems and target devices. Existing prototypes, API documentation and release priorities help shape the first scope.',
  'Your offer, priority markets, current channels and campaign objectives. Access to relevant performance data helps establish a useful baseline before planning activity.',
  'Your audience, message, product references, intended placements and preferred visual direction. Duration, aspect ratios, language and sound requirements shape the production plan.',
  'Your audience, target platform, core mechanic and visual references. Existing game assets or prototypes help us define the next useful production stage.',
  'The workflow you want to improve, representative examples, current systems and approved data access. We identify the task owner and practical evaluation criteria together.',
];

function Questions({items,label}:{items:{title:string;copy:string}[];label:string}) {
  return <section className="section catalog-faq"><div><h2><AnimatedWords text="Good questions."/><br/><span className="soft-word"><AnimatedWords text="Clear answers."/></span></h2><p>{label}</p></div><div>{items.map((item,i)=><details key={item.title} open={i===0}><summary>{item.title}<Plus size={22}/></summary><p>{item.copy}</p></details>)}</div><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@type':'FAQPage',mainEntity:items.map(item=>({'@type':'Question',name:item.title,acceptedAnswer:{'@type':'Answer',text:item.copy}}))}).replace(/</g,'\\u003c')}}/></section>;
}

export function OfferingDirectory({parent}:{parent?:number}) {
  const [family,setFamily]=useState(parent??-1),[query,setQuery]=useState('');
  const filtered=offerings.filter(item=>(family===-1||item.parent===family)&&`${item.title} ${item.intro}`.toLowerCase().includes(query.trim().toLowerCase()));
  return <section className="section offering-directory" id="service-directory" aria-labelledby="offering-directory-title"><div className="section-intro"><h2 id="offering-directory-title"><AnimatedWords text="Every service."/><br/><span className="soft-word"><AnimatedWords text="A clear direction."/></span></h2><p>Find the exact expertise your project needs.<br/>Explore the scope, process and possibilities.</p></div>
    <div className="catalog-directory-controls">{parent===undefined&&<div className="catalog-family-filters" aria-label="Filter service categories">{[{title:'All services',index:-1},...services.map((s,index)=>({title:s.title,index}))].map(item=><button key={item.index} aria-pressed={family===item.index} onClick={()=>setFamily(item.index)}>{item.title}</button>)}</div>}<label className="catalog-search"><MagnifyingGlass size={21}/><span className="sr-only">Find a service</span><input type="search" placeholder="Find a service" value={query} onChange={e=>setQuery(e.target.value)}/></label></div>
    <p className="catalog-result-count" role="status">{filtered.length} {filtered.length===1?'service':'services'}</p><div className="offering-directory-grid">{services.map((service,index)=>{const visible=filtered.filter(item=>item.parent===index);const Icon=icons[index];return visible.length>0?<div key={service.id}><h3><Icon size={22}/>{service.title}</h3>{visible.map(item=><a className="offering-directory-link pixel-target" href={offeringPath(item)} key={item.slug}><span>{item.title}</span><ArrowUpRight size={19}/><PixelReveal compact label="Find your focus."/></a>)}</div>:null;})}</div>{!filtered.length&&<p className="catalog-empty">No matching service. Try a broader term or <a href="/contact/">plan a custom project</a>.</p>}
  </section>;
}

export function OfferingPage({index,ready}:{index:number;ready:boolean}) {
  const item=offerings[index],family=services[item.parent],Icon=icons[item.parent],story=serviceStories[item.parent],enabled=useSiteMotion();
  const faqs=[{title:`What does ${item.title.toLowerCase()} include?`,copy:`${item.intro} The scope can include ${item.scope.map(s=>s.toLowerCase()).join(', ')}. We agree the deliverables and review stages before production.`},{title:'What do you need from us to start?',copy:startingPoints[item.parent]},{title:'How is the project priced?',copy:'We prepare a custom quote after reviewing the brief. Complexity, deliverables, integrations and production requirements determine the scope. Explore the Focused, Complete and Connected packages as starting points.'},...story.faqs.slice(1,3)];
  return <>
    <section className="section offering-hero"><nav className="breadcrumbs" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><a href="/services/">Services</a><span>/</span><a href={servicePath(family.id)}>{family.title}</a><span>/</span><span aria-current="page">{item.title}</span></nav><div className="offering-eyebrow"><Icon size={22}/><span>{family.title} / NasyrTech</span></div><h1><AnimatedWords text={item.title} play={ready}/><span className="blue-word">.</span></h1><div className="offering-hero-bottom"><p className="inner-lede">{item.intro}</p><div><PhysicsLink className="pill-button dark" href={offeringContact(item)}>Plan this project <ArrowUpRight size={20}/></PhysicsLink><PhysicsLink className="text-link" href={pricingPath(family.id,item.slug)}>Explore packages <ArrowUpRight size={19}/></PhysicsLink></div></div><div className="offering-visual"><ScrollArtwork name={serviceArt[item.parent]}/><span>{family.preview}</span></div></section>
    <section className="section offering-scope"><div><span className="catalog-kicker">The deliverables</span><h2><AnimatedWords text="A focused brief."/><br/><span className="soft-word"><AnimatedWords text="A useful outcome."/></span></h2><p>{story.intro}</p></div><div className="offering-scope-grid">{item.scope.map((scope,i)=><m.div key={scope} whileHover={enabled?{y:-5}:undefined} transition={{type:'spring',stiffness:160,damping:21}}><span>0{i+1}<Icon size={26} weight="light"/></span><h3><AnimatedWords text={scope}/></h3></m.div>)}</div></section>
    <ServiceProcess story={story}/>
    <section className="section offering-work"><div className="section-intro"><h2><AnimatedWords text="See the thinking."/><br/><span className="soft-word"><AnimatedWords text="Explore the work."/></span></h2><p>Relevant projects from the NasyrTech portfolio.<br/>Each case study brings the approach into focus.</p></div><div className="portfolio-exhibition-grid">{projectsByFamily[item.parent].map(project=><PortfolioCard key={project} index={project}/>)}</div></section>
    <section className="section offering-package-callout"><Icon size={45} weight="light"/><div><h2><AnimatedWords text="The right scope for you."/></h2><p>One priority, a complete project or connected services. Compare the starting points, then shape a custom quote around your brief.</p></div><PhysicsLink href={pricingPath(family.id,item.slug)} className="pill-button">Compare packages <ArrowUpRight size={20}/></PhysicsLink></section>
    <Questions items={faqs} label={`About ${item.title.toLowerCase()}, the scope and where to start.`}/><OfferingDirectory parent={item.parent}/>
    <section className="section page-invitation"><h2><AnimatedWords text="Your next move."/><br/><span className="soft-word"><AnimatedWords text="Let’s shape it."/></span></h2><PhysicsLink href={offeringContact(item)} className="pill-button dark">Start with your brief <ArrowUpRight size={20}/></PhysicsLink></section>
  </>;
}

const packageFit=[
  ['A first identity or one brand application.','A coherent brand system and agreed launch assets.','A brand rollout across digital, print and campaigns.'],
  ['A focused page, store update or integration.','A complete website or store within an agreed scope.','A website connected to commerce and business workflows.'],
  ['Discovery, a prototype or one defined feature.','A complete first release around the core user journey.','A product with multiple workflows, integrations and release stages.'],
  ['A channel audit, strategy or focused campaign.','A coordinated launch or ongoing channel program.','Connected search, social, content and lead workflows.'],
  ['A single message, animation or campaign asset.','A complete film with an agreed production scope.','A connected video campaign with formats and creative variants.'],
  ['A core mechanic, playable prototype or interaction.','A scoped game or interactive campaign experience.','A larger game world or connected multi-stage experience.'],
  ['A workflow assessment or focused proof of concept.','A tested solution connected to approved systems.','Multiple workflows with monitoring and operational handover.'],
];
const planNames=['Focused','Complete','Connected'];
function initialSelection(){
  if(typeof window==='undefined')return {family:0,slug:offerings[0].slug};
  const query=new URLSearchParams(window.location.search),requested=offerings.find(i=>i.slug===query.get('service'));
  const family=requested?.parent??Math.max(0,services.findIndex(s=>s.id===query.get('category')));
  return {family,slug:requested?.slug??offerings.find(i=>i.parent===family)!.slug};
}
function arrowTabs(event:KeyboardEvent<HTMLButtonElement>,index:number,count:number,choose:(index:number)=>void){
  const next=event.key==='ArrowRight'?(index+1)%count:event.key==='ArrowLeft'?(index+count-1)%count:event.key==='Home'?0:event.key==='End'?count-1:null;
  if(next===null)return;event.preventDefault();choose(next);const buttons=event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>('[role="tab"]');buttons?.[next]?.focus();buttons?.[next]?.scrollIntoView({block:'nearest',inline:'nearest',behavior:'smooth'});
}

export default function PricingPage({ready}:{ready:boolean}) {
  const [selection,setSelection]=useState(initialSelection),[expanded,setExpanded]=useState(false),enabled=useSiteMotion();
  const categoryTabs=useRef<HTMLDivElement>(null),serviceTabs=useRef<HTMLDivElement>(null);
  const family=services[selection.family],familyOffers=offerings.filter(item=>item.parent===selection.family),item=familyOffers.find(i=>i.slug===selection.slug)??familyOffers[0],Icon=icons[selection.family];
  useEffect(()=>{for(const container of [categoryTabs.current,serviceTabs.current]){if(!container||container.scrollWidth<=container.clientWidth)continue;const selected=container.querySelector<HTMLButtonElement>('[aria-selected="true"]');if(selected)container.scrollTo({left:selected.offsetLeft-(container.clientWidth-selected.offsetWidth)/2,behavior:enabled?'smooth':'instant'});}},[selection,enabled]);
  function select(next:Offering){setSelection({family:next.parent,slug:next.slug});setExpanded(false);if(typeof window!=='undefined')window.history.replaceState(null,'',pricingPath(services[next.parent].id,next.slug));}
  const faqs=[{title:'Why are the packages custom quoted?',copy:'A logo, a complete brand system and a connected product need different amounts of work. The packages organize the starting points; your final quote follows an agreed brief, deliverables and production plan.'},{title:'Can I combine services in one package?',copy:'Yes. Branding, websites, apps, animation, marketing and AI can be connected around one project. We define the dependencies, review stages and ownership so the combined scope stays clear.'},{title:'What costs are agreed separately?',copy:'Media spend, third-party subscriptions, hosting, stock licenses and specialist production are identified where relevant to your scope. The quote explains what is included before work begins.'},{title:'How do we agree the schedule?',copy:'We review the complexity, content readiness, feedback stages and required integrations before confirming a schedule. Milestones and handover requirements are included in the project scope.'},{title:'Do you work with clients in my market?',copy:'NasyrTech works with individuals, startups and businesses of every size, including clients in the US, UK, Australia and GCC. We shape the content, delivery and review process around your audience and project.'}];
  return <>
    <section className="section pricing-hero"><span className="catalog-kicker">Packages / built around your ambition</span><h1><AnimatedWords text="The right scope." play={ready}/><br/><span className="soft-word"><AnimatedWords text="A clear next step." play={ready}/></span></h1><div><p>Choose a service. Compare three starting points.<br/>We’ll shape a custom quote around what you need.</p><span>For individuals, growing businesses<br/>and established teams worldwide.</span></div></section>
    <section className="section pricing-configurator" id="packages" aria-labelledby="packages-title"><div className="pricing-section-label"><h2 id="packages-title">Find your package</h2><span>01 / Choose your direction</span></div><div ref={categoryTabs} className="pricing-category-tabs" role="tablist" aria-label="Service categories">{services.map((s,index)=>{const TabIcon=icons[index];return <button key={s.id} id={`pricing-category-${index}`} role="tab" tabIndex={selection.family===index?0:-1} aria-selected={selection.family===index} aria-controls="pricing-service-panel" onKeyDown={e=>arrowTabs(e,index,services.length,i=>select(offerings.find(o=>o.parent===i)!))} onClick={()=>select(offerings.find(o=>o.parent===index)!)}><TabIcon size={23}/><span>{s.title}</span></button>;})}</div>
      <div id="pricing-service-panel" role="tabpanel" aria-labelledby={`pricing-category-${selection.family}`}><div className="pricing-section-label"><span>02 / Choose your service</span><a className="text-link" href={servicePath(family.id)}>Explore {family.title.toLowerCase()} <ArrowUpRight size={17}/></a></div><div ref={serviceTabs} className="pricing-service-tabs" role="tablist" aria-label={`${family.title} services`}>{familyOffers.map((offer,i)=><button key={offer.slug} role="tab" id={`pricing-service-${offer.slug}`} tabIndex={item.slug===offer.slug?0:-1} aria-selected={item.slug===offer.slug} aria-controls="pricing-plan-panel" onKeyDown={e=>arrowTabs(e,i,familyOffers.length,n=>select(familyOffers[n]))} onClick={()=>select(offer)}>{offer.title}</button>)}</div>
      <div role="tabpanel" id="pricing-plan-panel" aria-labelledby={`pricing-service-${item.slug}`}><m.div key={item.slug} initial={enabled?{opacity:0,y:15}:false} animate={{opacity:1,y:0}} transition={{duration:.3}}><div className="pricing-selected-service"><div><Icon size={32} weight="light"/><h3><AnimatedWords text={item.title}/></h3></div><p>{item.intro}</p><a className="text-link" href={offeringPath(item)}>See the service <ArrowUpRight size={17}/></a></div><div className="pricing-plan-grid">{planNames.map((plan,i)=>{const features=i===0?[item.scope[0],item.scope[1],'Focused review and handover']:i===1?[...item.scope,'Agreed review milestones','Project handover']: [...item.scope,'Connected-service planning','Phased delivery and operational handover'];return <m.article key={plan} className={`pricing-plan ${i===1?'is-featured':''} pixel-target`} whileHover={enabled?{y:-7}:undefined} transition={{type:'spring',stiffness:170,damping:22}}><div className="pricing-plan-top"><span>0{i+1} / {i===0?'One priority':i===1?'The full picture':'Connected possibilities'}</span>{i===1&&<span className="pricing-plan-badge">Complete scope</span>}</div><h4>{plan}</h4><p className="pricing-fit">{packageFit[selection.family][i]}</p><div className="pricing-quote">Custom quote<span>Based on your agreed brief</span></div><ul>{features.slice(0,expanded?features.length:4).map(feature=><li key={feature}><Check size={17}/><span>{feature}</span></li>)}</ul><PhysicsLink className={`pill-button ${i===1?'light':'dark'}`} href={offeringContact(item,plan)}>Discuss {plan.toLowerCase()} <ArrowUpRight size={18}/></PhysicsLink><PixelReveal compact label="A scope that fits you."/></m.article>;})}</div></m.div><button className="pricing-compare-toggle text-link" onClick={()=>setExpanded(v=>!v)} aria-expanded={expanded}>{expanded?'Show the essentials':'Compare all inclusions'}<ArrowRight size={20}/></button><p className="pricing-scope-note">Packages are starting points for a custom scope. Deliverables, revisions, timeline and any external costs are confirmed in your quote.</p></div></div>
    </section>
    <section className="section pricing-custom"><span className="catalog-kicker">Have a bigger picture in mind?</span><h2><AnimatedWords text="Connect the services."/><br/><AnimatedWords text="Make it your own."/></h2><p>Branding to launch. Product to campaign. AI to everyday operations.<br/>Build a package around the work your business needs.</p><PhysicsLink href={offeringContact(item,'Custom')} className="pill-button light">Shape a custom package <ArrowUpRight size={21}/></PhysicsLink></section>
    <Questions items={faqs} label="Scope, quotes, delivery and working together."/>
  </>;
}
