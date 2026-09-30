import { PixelReveal } from './PixelReveal';
import { useEffect, useRef, useState } from "react";
import { motion as m } from "framer-motion";
import { ArrowUpRight, Plus } from "@phosphor-icons/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { services } from "./content";
import { AnimatedWords, useSiteMotion } from "./MotionExperience";
import { PhysicsLink } from "./PhysicsControl";
import { servicePath, contactPath } from "./routes";

export default function ServicesGallery({ heading = true }: { heading?: boolean }) {
  const [active,setActive] = useState(0);
  const enabled = useSiteMotion();
  const intent = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(intent.current), []);
  return <section className="section services" id="services" aria-label="Our services">
    {heading && <div className="services-intro">
      <h2 id="services-heading"><AnimatedWords text="Big picture."/><br/><span className="soft-word"><AnimatedWords text="Every little detail."/></span></h2>
      <p>Branding, development, marketing and AI.<br/>Seven connected disciplines. One creative partner.<span className="gallery-hint">Hover to explore. Tap to choose.</span></p>
    </div>}
    <div className="service-gallery">
      {services.map((service,index) => {
        const selected = active === index;
        const { image:file, alt, position } = service;
        return <m.article key={service.title} className={`service-panel ${selected?"is-expanded":""}`} initial={false}
          animate={{flexGrow:selected?1:0}} transition={enabled?{type:"spring",stiffness:115,damping:25}:{duration:0}}
          onPointerEnter={event => {if(event.pointerType!=="touch" && matchMedia("(hover: hover)").matches) {clearTimeout(intent.current);intent.current=setTimeout(()=>setActive(index),100);}}}
          onPointerLeave={()=>clearTimeout(intent.current)} onAnimationComplete={()=>ScrollTrigger.refresh()}>
          <button className="service-rail" aria-expanded={selected} aria-controls={`service-detail-${index} service-copy-${service.id}`} onClick={()=>setActive(index)} onFocus={()=>setActive(index)}>
            <span className="rail-number">0{index+1}</span><span className="rail-title">{service.title}</span><Plus size={22}/>
          </button>
          <div className="service-panel-body" id={`service-detail-${index}`} inert={!selected} aria-hidden={!selected}>
            <a className="service-media-clip pixel-target" href={servicePath(service.id)} aria-label={`Explore ${service.title}`}>
            <img src={`/images/services/${file}-1440.webp`} srcSet={[720,1440,2560,3840].map(w=>`/images/services/${file}-${w}.webp ${w}w`).join(", ")} sizes="(max-width: 760px) 92vw, (max-width: 1150px) calc(92vw - 434px), (max-width: 1700px) calc(92vw - 532px), 1080px" alt={alt} style={{objectPosition:position}} width="3840" height="2160" loading="lazy" decoding="async"/>
            <div className="service-photo-caption"><span>{service.preview}</span><ArrowUpRight size={26}/></div><PixelReveal label="Explore the possibilities."/>
            </a>
          </div>
        </m.article>;
      })}
    </div>
    <div className="service-copy-collection" aria-live="polite" aria-atomic="false">{services.map((service,index)=><div key={service.id} id={`service-copy-${service.id}`} className="service-gallery-detail" hidden={typeof window !== "undefined" && active !== index} role="region" aria-labelledby={`service-heading-${service.id}`}>
      <div><h3 id={`service-heading-${service.id}`}><AnimatedWords text={service.title}/></h3><p>{service.description}</p></div>
      <div className="service-detail-right"><div className="service-deliverables">{service.groups.map(group=><div key={group.title}><h4>{group.title}</h4><ul>{group.items.map(item=><li key={item}>{item}</li>)}</ul></div>)}</div><div className="service-page-actions"><PhysicsLink href={servicePath(service.id)} className="text-link">Explore {service.title.toLowerCase()} <ArrowUpRight size={20}/></PhysicsLink><PhysicsLink href={contactPath(service.id)} className="text-link">Plan a {index===6?"smarter workflow":"project"} <ArrowUpRight size={20}/></PhysicsLink></div></div>
    </div>)}</div>
  </section>;
}
