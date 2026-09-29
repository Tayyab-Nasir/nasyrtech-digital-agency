import { useEffect, useRef, useState } from "react";
import { motion as m } from "framer-motion";
import { ArrowUpRight, Plus } from "@phosphor-icons/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { services } from "./content";
import { AnimatedWords, useSiteMotion } from "./MotionExperience";

const imagery = [["branding-design", "Pastel design stationery, silver paper clips and a planner arranged on a white studio surface.", "60% 62%"], ["websites-ecommerce", "Minimal desktop workstation with a widescreen display, white keyboard and silver accessories.", "48% 48%"], ["apps-products", "Close view of a hand holding a slim silver smartphone against a dark background.", "49% 48%"], ["marketing-growth", "Large outdoor campaign billboard in a clean silver frame against a pale sky.", "55% 46%"], ["animation-motion", "Blue light trails sweep across a dark curved tunnel in a long-exposure photograph.", "42% 48%"], ["games-experiences", "Silver game controller with illuminated cyan rings around both analog sticks.", "48% 40%"]];

export default function ServicesGallery({ onChoose }: { onChoose:(title:string)=>void }) {
  const [active,setActive] = useState(0);
  const enabled = useSiteMotion();
  const intent = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(intent.current), []);
  return <section className="section services" id="services" aria-labelledby="services-heading">
    <div className="services-intro">
      <h2 id="services-heading"><AnimatedWords text="Big picture."/><br/><span className="soft-word"><AnimatedWords text="Every little detail."/></span></h2>
      <p>From the first sketch to the final launch.<br/>Everything your brand needs, working together.<span className="gallery-hint">Hover to explore. Tap to choose.</span></p>
    </div>
    <div className="service-gallery">
      {services.map((service,index) => {
        const selected = active === index;
        const [file,alt,position] = imagery[index];
        return <m.article key={service.title} className={`service-panel ${selected?"is-expanded":""}`} initial={false}
          animate={{flexGrow:selected?1:0}} transition={enabled?{type:"spring",stiffness:115,damping:25}:{duration:0}}
          onPointerEnter={event => {if(event.pointerType!=="touch" && matchMedia("(hover: hover)").matches) {clearTimeout(intent.current);intent.current=setTimeout(()=>setActive(index),100);}}}
          onPointerLeave={()=>clearTimeout(intent.current)} onAnimationComplete={()=>ScrollTrigger.refresh()}>
          <button className="service-rail" aria-expanded={selected} aria-controls={`service-detail-${index}`} onClick={()=>setActive(index)} onFocus={()=>setActive(index)}>
            <span className="rail-number">0{index+1}</span><span className="rail-title">{service.title}</span><Plus size={22}/>
          </button>
          <div className="service-panel-body" id={`service-detail-${index}`} inert={!selected} aria-hidden={!selected}>
            <div className="service-media-clip">
            <img src={`/images/services/${file}-1440.webp`} srcSet={[720,1440,2560,3840].map(w=>`/images/services/${file}-${w}.webp ${w}w`).join(", ")} sizes="(max-width: 760px) 92vw, (max-width: 1700px) calc(92vw - 480px), 1080px" alt={alt} style={{objectPosition:position}} width="3840" height="2560" loading="lazy" decoding="async"/>
            <div className="service-photo-caption"><span>{service.preview}</span><ArrowUpRight size={26}/></div>
            </div>
          </div>
        </m.article>;
      })}
    </div>
    <div className="service-gallery-detail" aria-live="polite" aria-atomic="true">
      <div><span className="service-detail-index">0{active+1} / 06</span><h3><AnimatedWords text={services[active].title}/></h3><p>{services[active].description}</p></div>
      <div className="service-detail-right"><div className="service-tags">{services[active].items.map(item=><span key={item}>{item}</span>)}</div><a href="#contact" className="text-link" onClick={()=>onChoose(services[active].title)}>Let’s build it <ArrowUpRight size={20}/></a></div>
    </div>
  </section>;
}
