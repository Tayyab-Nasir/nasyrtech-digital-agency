import { useEffect, useRef, useState } from 'react';
import { motion as m, useInView, useMotionValue, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, ArrowRight, Play, Pause, Plus, Minus, Check, PenNib, Code, DeviceMobile, Megaphone, FilmStrip, GameController, Circuitry, Lightbulb, PencilRuler, RocketLaunch, TrendUp } from '@phosphor-icons/react';
import { AnimatedWords, useSiteMotion } from './MotionExperience';
import { PhysicsLink, PhysicsButton } from './PhysicsControl';
import { projects, services } from './content';
import { projectPath, contactPath } from './routes';
import { categoriesForProject, portfolioCategories, serviceStories, specialties, specialtyPath } from './showcase-content';
import type { ServiceStory } from './showcase-content';
import { PixelReveal } from './PixelReveal';
import { ArtImage, projectArt, artSrc } from './VisualMedia';

export function ProjectImage({index,eager=false,wide=false}:{index:number;eager?:boolean;wide?:boolean}) {
  return <ArtImage name={projectArt[index]} eager={eager} wide={wide}/>;
}

type FilmKind = 'studio' | 'product' | 'material' | 'explainer';
const filmDetails = {
  studio: { title: 'NasyrTech / motion reel', label: 'Original NasyrTech studio motion reel', poster: artSrc('kinetic'), duration: '00:12' },
  product: { title: 'Product motion study', label: 'Original VORA product campaign motion study', poster: artSrc('vora'), duration: '00:08' },
  material: { title: 'Material in motion / Mixkit', label: 'Blue ink moving underwater — footage from Mixkit', poster: '/images/material-poster.webp', duration: '00:12' },
  explainer: { title: 'AI workflow / explainer concept', label: 'Original NasyrTech AI workflow explainer: request, assistant, human review and CRM update', poster: '/images/ai-explainer-poster.webp', duration: '00:18' },
};
export function MotionFilm({compact=false,film='studio'}:{compact?:boolean;film?:FilmKind}) {
  const detail=filmDetails[film];
  const ref=useRef<HTMLDivElement>(null), video=useRef<HTMLVideoElement>(null);
  const visible=useInView(ref,{amount:.2}),enabled=useSiteMotion();
  const reached=useInView(ref,{margin:'200px',once:true});
  const [paused,setPaused]=useState(false),[quality,setQuality]=useState('hd'),[failed,setFailed]=useState(false);
  const [portrait,setPortrait]=useState(()=>film==='explainer'&&typeof window!=='undefined'&&window.matchMedia('(max-width:760px)').matches);
  useEffect(()=>{
    if(film!=='explainer'){setPortrait(false);return;}
    const query=window.matchMedia('(max-width:760px)'),sync=()=>setPortrait(query.matches);
    sync();query.addEventListener('change',sync);return()=>query.removeEventListener('change',sync);
  },[film]);
  const poster=portrait?'/images/ai-explainer-mobile-poster.webp':detail.poster;
  useEffect(()=>{
    const el=video.current;if(!el)return;
    const sync=()=>{if(enabled&&visible&&!paused&&!document.hidden){el.play().catch(error=>{if(error.name!=="AbortError")setPaused(true);});}else el.pause();};
    sync();el.addEventListener('loadeddata',sync);document.addEventListener('visibilitychange',sync);return()=>{el.removeEventListener('loadeddata',sync);document.removeEventListener('visibilitychange',sync);el.pause();};
  },[visible,enabled,paused,quality,reached,film,portrait]);
  return <div className={`motion-film ${compact?'is-compact':''} ${film==='explainer'?'is-explainer':''}`} ref={ref}>
    {!failed?<video ref={video} src={reached?`/videos/nasyrtech-${film}${portrait?'-mobile':''}-${quality}.mp4`:undefined} poster={poster} muted loop playsInline preload="none" onError={()=>setFailed(true)} aria-label={detail.label}/>:<img src={poster} alt={detail.label} width={portrait?'1080':'1920'} height={portrait?'1920':'1080'}/>}
    <div className="film-controls"><span>{detail.title} <span className="film-duration">/ {detail.duration}</span></span><div>
      <button aria-label={!enabled?'Motion study paused with page motion':paused?'Play motion study':'Pause motion study'} disabled={!enabled||failed} onClick={()=>setPaused(v=>!v)}>{paused||!enabled?<Play size={18} weight="fill"/>:<Pause size={18} weight="fill"/>}</button>
      <button aria-label="4K video quality" aria-pressed={quality==='4k'} title={quality==='4k'?'Switch to HD video':'Switch to 4K video'} onClick={()=>setQuality(v=>v==='4k'?'hd':'4k')} disabled={failed}>4K</button>
    </div></div>
    {failed&&<p className="film-error">The film could not load. The original artwork is shown instead.</p>}
  </div>;
}

function AnimationPortfolio() {
  return <div className="animation-collection">
    <figure className="animation-lead"><MotionFilm film="explainer"/><figcaption><div><h3><AnimatedWords text="Less busywork. More momentum." singleVisibleRow/></h3><p>An original 2D explainer following a customer request through an AI assistant, human review and a CRM update. Vector animation and kinetic type, rendered at 4K.</p></div><a href="/videos/nasyrtech-explainer-hd.mp4" className="text-link">Watch the film <ArrowUpRight size={20}/></a></figcaption></figure>
    <div className="animation-film-pair">
      <figure><MotionFilm film="product"/><figcaption><h3><AnimatedWords text="VORA in motion." singleVisibleRow/></h3><p>Product imagery, camera-style movement and typography in an original campaign concept.</p><a href="/case-studies/vora/" className="text-link">Explore the concept <ArrowUpRight size={20}/></a></figcaption></figure>
      <figure><MotionFilm/><figcaption><h3><AnimatedWords text="The studio, in twelve seconds." singleVisibleRow/></h3><p>An original brand reel connecting identity, digital products and motion art direction.</p><a href="/case-studies/kinetic/" className="text-link">Explore the motion study <ArrowUpRight size={20}/></a></figcaption></figure>
    </div>
    <p className="concept-disclosure">These films are original NasyrTech concept compositions made with Remotion and Hyperframes. They are creative samples, not commissioned client projects or demonstrations of a live AI system. Sound off; the message is carried by on-screen text.</p>
  </div>;
}

export function PortfolioCard({index,eager=false}:{index:number;eager?:boolean}) {
  const enabled=useSiteMotion(), x=useMotionValue(0),y=useMotionValue(0);
  const rx=useSpring(y,{stiffness:150,damping:22}),ry=useSpring(x,{stiffness:150,damping:22});
  const project=projects[index];
  return <m.a href={projectPath(index)} className="portfolio-piece pixel-target" data-cursor="VIEW" aria-label={`Explore ${project.name} concept study`}
    initial={false} whileInView={enabled?{clipPath:['inset(0 0 12% 0)','inset(0 0 0% 0)']}:undefined} viewport={{once:true,amount:.16}} transition={{duration:.85,ease:[.22,1,.36,1]}}
    onPointerMove={e=>{if(!enabled||e.pointerType!=='mouse')return;const r=e.currentTarget.getBoundingClientRect();x.set(((e.clientX-r.left)/r.width-.5)*7);y.set(-((e.clientY-r.top)/r.height-.5)*5);}} onPointerLeave={()=>{x.set(0);y.set(0);}}>
    <m.div className="portfolio-media" style={{rotateX:enabled?rx:0,rotateY:enabled?ry:0}}><ProjectImage index={index} eager={eager}/><span className="portfolio-view"><ArrowUpRight size={30}/></span><PixelReveal/></m.div>
    <div className="portfolio-caption"><h2><AnimatedWords text={project.name}/></h2><p>{project.type}</p><span>{index===3?'In-house identity':'Original concept'} / 2026</span></div>
  </m.a>;
}

export function ExpandedPortfolio({ready}:{ready:boolean}) {
  const [filter,setFilter]=useState('All work');
  const visible=projects.map((_,i)=>i).filter(i=>filter==='All work'||categoriesForProject(i).includes(filter));
  return <>
    <section className="section portfolio-intro"><h1><AnimatedWords text="Ideas in action." play={ready}/><br/><span className="soft-word"><AnimatedWords text="Possibilities on show." play={ready}/></span></h1><div><p>Brand worlds. Digital products. Stories in motion. Explore original work across the NasyrTech studio.</p><p className="concept-note">Self-initiated concepts and our own identity. A view of our creative direction.</p></div></section>
    <section className="section portfolio-exhibition" aria-label="NasyrTech portfolio"><div className="portfolio-filter-bar"><div className="portfolio-filters" aria-label="Filter projects">{portfolioCategories.map(label=><PhysicsButton key={label} aria-pressed={filter===label} className={filter===label?'is-selected':''} onClick={()=>setFilter(label)}>{label}</PhysicsButton>)}</div><p role="status">{visible.length} {visible.length===1?'project':'projects'}</p></div>
      {filter==='All work'&&<div className="portfolio-film-feature"><MotionFilm/><div><h2><AnimatedWords text="Made to move."/></h2><p>Brand worlds, products and digital ideas in motion. An original 4K studio reel, made for this collection.</p><a href={projectPath(9)} className="text-link">Explore the motion study <ArrowUpRight size={20}/></a></div></div>}
      {filter==='Motion & video'&&<AnimationPortfolio/>}
      <div className="portfolio-exhibition-grid">{visible.map((index,i)=><PortfolioCard key={index} index={index} eager={i<2}/>)}</div>
      <p className="concept-disclosure">All projects in this collection are original concept studies or in-house work. They demonstrate creative approaches and do not imply commissioned client engagements or measured commercial results.</p>
    </section>
    <section className="section page-invitation"><h2><AnimatedWords text="Your next chapter."/><br/><span className="soft-word"><AnimatedWords text="Let’s create it."/></span></h2><PhysicsLink className="pill-button dark" href="/contact/">Plan your project <ArrowUpRight size={20}/></PhysicsLink></section>
  </>;
}

const serviceIcons=[PenNib,Code,DeviceMobile,Megaphone,FilmStrip,GameController,Circuitry];
function CapabilityPanel({title,copy,index,href,service}:{title:string;copy:string;index:number;href:string;service:number}) {
  const enabled=useSiteMotion();
  const Icon=serviceIcons[service];
  return <m.a href={href} aria-label={`${href.startsWith("/contact")?"Plan a project: ":"Explore "}${title}`} className={`capability-panel pixel-target panel-${index}`} whileHover={enabled?{y:-8}:undefined} transition={{type:'spring',stiffness:160,damping:18}}>
    <Icon className="capability-icon" size={54} weight="light" aria-hidden="true"/><h3><AnimatedWords text={title}/></h3><p>{copy}</p><ArrowUpRight className="panel-arrow" size={29}/><PixelReveal compact label={href.startsWith('/contact')?'Shape your project.':'Find your direction.'}/>
  </m.a>;
}

function UseCaseStage({story}:{story:ServiceStory}) {
  const [active,setActive]=useState(0),enabled=useSiteMotion();
  return <section className="section use-case-stage"><div><h2><AnimatedWords text="Built around"/><br/><span><AnimatedWords text="your next move."/></span></h2><div className="use-case-options" aria-label="Explore applications">{story.uses.map((use,i)=><button key={use.title} aria-pressed={active===i} onClick={()=>setActive(i)}><span>{use.title}</span><ArrowUpRight size={23}/></button>)}</div></div><m.div className="use-case-detail" key={active} initial={enabled?{y:25}:false} animate={{y:0}} transition={{duration:.45,ease:[.22,1,.36,1]}}><div className="use-case-orbit" aria-hidden="true"><i/><i/><i/><span><Check size={55}/></span></div><h3>{story.uses[active].title}</h3><p>{story.uses[active].copy}</p></m.div></section>;
}

const processIcons=[Lightbulb,PencilRuler,RocketLaunch,TrendUp];
function ServiceProcess({story}:{story:ServiceStory}) {
  const [active,setActive]=useState(0),ref=useRef<HTMLElement>(null),enabled=useSiteMotion();
  const {scrollYProgress}=useScroll({target:ref,offset:['start 80%','end 50%']});
  return <section ref={ref} className="section service-method"><div className="section-intro"><h2><AnimatedWords text="A clear process."/><br/><span className="soft-word"><AnimatedWords text="Room for great ideas."/></span></h2><p>Shared direction. Reviewable stages.<br/>A considered path from idea to delivery.</p></div><div className="method-rail"><m.i style={{scaleX:enabled?scrollYProgress:1}}/></div><div className="method-steps">{story.steps.map((step,i)=>{const Icon=processIcons[i];return <button key={step.title} className={active===i?'is-active':''} aria-pressed={active===i} onClick={()=>setActive(i)}><span className="method-number">0{i+1}<Icon size={30} weight="light" aria-hidden="true"/></span><h3><AnimatedWords text={step.title}/></h3><span className="method-copy" id={`method-step-${i}`}>{step.copy}</span><ArrowRight size={25}/></button>})}</div></section>;
}

const readableService = (value:string) => value.toLowerCase().replace(/\b(ai|ui\/ux|2d|3d|saas)\b/g, acronym=>acronym==='saas'?'SaaS':acronym.toUpperCase());

export function ServiceFaq({index,slug}:{index:number;slug?:string}) {
  const story=serviceStories[index], specialty=specialties.find(s=>s.slug===slug);
  const items=specialty?[{title:`What is included in ${readableService(specialty.title)}?`,copy:specialty.detail},...story.faqs]:story.faqs;
  const [open,setOpen]=useState<number|null>(0);
  return <section className="section specific-faq"><div><h2><AnimatedWords text="A few useful"/><br/><span className="soft-word"><AnimatedWords text="answers."/></span></h2><p>About {readableService(specialty?.title||services[index].title)}, the scope and where to start.</p></div><div>{items.map((item,i)=><article key={item.title}><h3><button aria-expanded={open===i} aria-controls={`specific-answer-${i}`} onClick={()=>setOpen(open===i?null:i)}>{item.title}{open===i?<Minus size={21}/>:<Plus size={21}/>}</button></h3><div id={`specific-answer-${i}`} className="specific-answer" hidden={open!==i}><p>{item.copy}</p></div></article>)}</div><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@type':'FAQPage',mainEntity:items.map(i=>({'@type':'Question',name:i.title,acceptedAnswer:{'@type':'Answer',text:i.copy}}))}).replace(/</g,'\\u003c')}}/></section>;
}

export function ServiceExperience({index,slug}:{index:number;slug?:string}) {
  const story=serviceStories[index],related=specialties.filter(s=>s.parent===index&&s.slug!==slug);
  const destinations:Record<number,(string|null)[]>={2:["ui-ux-design",null,"mobile-app-development"],3:[null,"social-media-marketing",null],4:["animated-explainer-videos","3d-product-animation","motion-graphics"],6:["generative-ai-development","ai-chatbots-voice-agents","workflow-automation"]};
  return <>
    <section className="section service-capabilities"><div className="service-story-intro"><h2><AnimatedWords text={story.promise}/></h2><p>{story.intro}</p></div><div className="capability-panels">{story.features.map((feature,i)=><CapabilityPanel key={feature.title} {...feature} index={i} service={index} href={destinations[index]?.[i]&&destinations[index][i]!==slug?specialtyPath(destinations[index][i]!):contactPath(services[index].id)}/>)}</div></section>
    {related.length>0&&<section className="section specialist-directory"><div><h2><AnimatedWords text="Find your focus."/></h2><p>Explore the services in more detail.</p></div><div>{related.map(item=><a className="specialist-link pixel-target" href={specialtyPath(item.slug)} key={item.slug}><h3>{item.title}</h3><ArrowUpRight size={22}/><PixelReveal compact label="Explore this service."/></a>)}</div></section>}
    <UseCaseStage story={story}/><ServiceProcess story={story}/>
    <div className="service-tool-tape" aria-label="Areas and tools considered for the project"><div>{[0,1].map(copy=><div key={copy} aria-hidden={copy===1?true:undefined}>{story.tools.map(tool=><span key={tool}>{tool}<i/></span>)}</div>)}</div></div>
    <section className="section service-selected-work"><div className="section-intro"><h2><AnimatedWords text="See the possibilities."/></h2><a className="text-link" href="/portfolio/">Explore all work <ArrowUpRight size={20}/></a></div><p className="selected-work-note">Original concept studies from the studio.</p>{index===4&&<AnimationPortfolio/>}<div className="related-project-grid">{story.projects.slice(0,2).map(i=><PortfolioCard key={i} index={i}/>)}</div></section>
    <ServiceFaq index={index} slug={slug}/>
  </>;
}

export function SpecialtyPage({index,ready}:{index:number;ready:boolean}) {
  const item=specialties[index],parent=services[item.parent];
  return <><section className="section specialty-hero"><nav className="breadcrumbs" aria-label="Breadcrumb"><a href="/services/">Services</a><span>/</span><a href={`/services/${parent.id}/`}>{parent.title}</a><span>/</span><span aria-current="page">{item.title}</span></nav><h1><AnimatedWords text={item.title} play={ready}/><span className="blue-word">.</span></h1><div className="service-hero-grid"><p className="inner-lede">{item.intro}</p><PhysicsLink href={contactPath(parent.id)} className="pill-button dark">Plan a project <ArrowUpRight size={20}/></PhysicsLink></div><div className="specialty-cover">{item.slug==='motion-graphics'?<MotionFilm compact/>:item.slug==='3d-product-animation'?<MotionFilm compact film="product"/>:<ProjectImage index={item.project} eager wide/>}</div></section>
    <section className="section specialty-focus"><div><h2><AnimatedWords text={item.first}/><br/><span className="soft-word"><AnimatedWords text={item.second}/></span></h2><p>{item.detail}</p></div><ul>{item.focus.map(t=><li key={t}><Check size={20}/><span>{t}</span></li>)}</ul></section>
    <ServiceExperience index={item.parent} slug={item.slug}/><section className="section page-invitation"><h2><AnimatedWords text="Ready to begin?"/><br/><span className="soft-word"><AnimatedWords text="Let’s shape the idea."/></span></h2><PhysicsLink className="pill-button dark" href={contactPath(parent.id)}>Create your project brief <ArrowUpRight size={20}/></PhysicsLink></section></>;
}
