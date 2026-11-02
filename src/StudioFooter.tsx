import { useState } from "react";
import { ArrowUp, ArrowUpRight, ArrowCounterClockwise, Pause, Play, LinkedinLogo, FacebookLogo, InstagramLogo } from "@phosphor-icons/react";
import { BrandLogo } from "./BrandLogo";
import { AnimatedWords, RollingLink, useSiteMotion } from "./MotionExperience";
import { PhysicsLink, PhysicsButton } from "./PhysicsControl";
import "@fontsource-variable/caveat/wght.css";
import AmbientFilm from './AmbientFilm';

export default function StudioFooter({onReplay,onPrivacy,onToggleMotion}:{onReplay:()=>void;onPrivacy:()=>void;onToggleMotion:()=>void}) {
  const enabled=useSiteMotion();
  const [socialNote, setSocialNote] = useState("Social profiles coming soon.");
  return <footer className="studio-footer" id="footer">
    <div className="footer-panels">
      <div className="footer-film-card"><AmbientFilm name="footer"/><div className="footer-film-content">
        <a href="/" aria-label="NasyrTech home"><BrandLogo tone="white" animated/></a>
        <h2><AnimatedWords text="Good people."/><br/><AnimatedWords text="Bold ideas."/><br/><AnimatedWords text="Great work."/></h2>
        <div className="footer-film-bottom"><span className="handwritten">Let’s make it happen.</span><PhysicsLink className="footer-project-link" href="/contact/">Start a project <ArrowUpRight size={22}/></PhysicsLink></div>
      </div></div>
      <div className="footer-navigation-card">
        <PhysicsLink className="lucky-brand" href="/contact/" aria-label="Contact NasyrTech"><span className="handwritten">Let’s connect.</span><span className="brand-cube"><BrandLogo symbolOnly tone="white"/></span></PhysicsLink>
        <div className="footer-link-columns"><nav aria-label="Explore NasyrTech"><h3 className="handwritten">Explore</h3>{[["The studio","/about/"],["Portfolio","/portfolio/"],["Case studies","/case-studies/"],["Services","/services/"],["Pricing","/pricing/"],["Our process","/about/#process"],["FAQs","/contact/#faq"]].map(([label,id])=><RollingLink key={id} href={id}>{label}</RollingLink>)}</nav>
        <nav aria-label="Studio actions"><h3 className="handwritten">Make a connection</h3><RollingLink href="/contact/">Start a project</RollingLink><a href="mailto:contact@nasyrtech.com">contact@nasyrtech.com</a><PhysicsButton onClick={onReplay}><ArrowCounterClockwise size={16}/>Replay intro</PhysicsButton><PhysicsButton onClick={onToggleMotion}>{enabled?<Pause size={16}/>:<Play size={16}/>} {enabled?"Pause motion":"Enable motion"}</PhysicsButton><PhysicsButton onClick={onPrivacy}>Your privacy</PhysicsButton><a href="#top">Back to top <ArrowUp size={16}/></a></nav></div>
        <div className="footer-socials" aria-label="NasyrTech social profiles">
          {[{name:"LinkedIn",Icon:LinkedinLogo},{name:"Facebook",Icon:FacebookLogo},{name:"Instagram",Icon:InstagramLogo}].map(({name,Icon})=><PhysicsButton key={name} className="social-icon" aria-label={`${name} — profile coming soon`} title={`${name} profile coming soon`} onClick={()=>setSocialNote(`${name} profile coming soon. The link will be added here.`)}><Icon size={22}/></PhysicsButton>)}
          <p className="social-note" role="status">{socialNote}</p>
        </div>
        <PhysicsLink className="footer-brief-pill" href="/contact/"><span>Your next big idea starts here.</span><span>Let’s talk <ArrowUpRight size={18}/></span></PhysicsLink>
        <div className="footer-legal"><span>© {new Date().getFullYear()} NasyrTech</span><a href="https://skiper-ui.com" target="_blank" rel="noreferrer">Motion inspiration: Skiper UI</a></div>
      </div>
    </div>
    <div className="footer-watermark" aria-hidden="true"><BrandLogo tone="blue"/></div>
  </footer>;
}
