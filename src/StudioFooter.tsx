import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { ArrowUp, ArrowUpRight, ArrowCounterClockwise, Pause, Play, LinkedinLogo, FacebookLogo, InstagramLogo } from "@phosphor-icons/react";
import { BrandLogo } from "./BrandLogo";
import { AnimatedWords, RollingLink, useSiteMotion } from "./MotionExperience";
import { PhysicsLink, PhysicsButton } from "./PhysicsControl";
import "@fontsource-variable/caveat/wght.css";

const footerFilm="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260503_104800_bc43ae09-f494-43e3-97d7-2f8c1692cfd7.mp4";

function FooterFilm() {
  const ref=useRef<HTMLVideoElement>(null);
  const near=useInView(ref,{margin:"300px",once:true});
  const visible=useInView(ref);
  const enabled=useSiteMotion();
  useEffect(()=>{
    const video=ref.current;if(!video)return;
    const sync=()=>{if(enabled&&visible&&!document.hidden)void video.play().catch(()=>{});else video.pause();};
    video.addEventListener("loadeddata",sync);document.addEventListener("visibilitychange",sync);sync();
    return()=>{video.removeEventListener("loadeddata",sync);document.removeEventListener("visibilitychange",sync);video.pause();};
  },[enabled,visible,near]);
  return <video ref={ref} src={near?footerFilm:undefined} muted loop playsInline preload="metadata" aria-hidden="true" tabIndex={-1}/>;
}

export default function StudioFooter({onReplay,onPrivacy,onToggleMotion,onExplore}:{onReplay:()=>void;onPrivacy:()=>void;onToggleMotion:()=>void;onExplore:()=>void}) {
  const enabled=useSiteMotion();
  const [socialNote, setSocialNote] = useState("Social profiles coming soon.");
  return <footer className="studio-footer" id="footer">
    <div className="footer-panels">
      <div className="footer-film-card"><FooterFilm/><div className="footer-film-content">
        <a href="/" aria-label="NasyrTech home"><BrandLogo tone="white" animated/></a>
        <h2><AnimatedWords text="Good people."/><br/><AnimatedWords text="Bold ideas."/><br/><AnimatedWords text="Great work."/></h2>
        <div className="footer-film-bottom"><span className="handwritten">Let’s make it happen.</span><PhysicsLink className="footer-project-link" href="/contact/">Start a project <ArrowUpRight size={22}/></PhysicsLink></div>
      </div></div>
      <div className="footer-navigation-card">
        <PhysicsButton className="lucky-brand" onClick={onExplore} aria-label="Feeling lucky? Explore a project"><span className="handwritten">Feeling lucky?</span><span className="brand-cube"><BrandLogo symbolOnly tone="white"/></span></PhysicsButton>
        <div className="footer-link-columns"><nav aria-label="Explore NasyrTech"><h3 className="handwritten">Explore</h3>{[["The studio","/about/"],["Portfolio","/portfolio/"],["Case studies","/case-studies/"],["Services","/services/"],["Pricing","/pricing/"],["Our process","/about/#process"],["FAQs","/contact/#faq"]].map(([label,id])=><RollingLink key={id} href={id}>{label}</RollingLink>)}</nav>
        <nav aria-label="Studio actions"><h3 className="handwritten">Make a connection</h3><RollingLink href="/contact/">Start a project</RollingLink><PhysicsButton onClick={onReplay}><ArrowCounterClockwise size={16}/>Replay intro</PhysicsButton><PhysicsButton onClick={onToggleMotion}>{enabled?<Pause size={16}/>:<Play size={16}/>} {enabled?"Pause motion":"Enable motion"}</PhysicsButton><PhysicsButton onClick={onPrivacy}>Your privacy</PhysicsButton><a href="#top">Back to top <ArrowUp size={16}/></a></nav></div>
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
