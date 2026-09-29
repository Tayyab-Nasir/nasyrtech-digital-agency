import { useEffect, useRef } from "react";
import { useInView } from "framer-motion";
import { ArrowUp, ArrowUpRight, ArrowCounterClockwise, Pause, Play } from "@phosphor-icons/react";
import { BrandLogo } from "./BrandLogo";
import { AnimatedWords, RollingLink, useSiteMotion } from "./MotionExperience";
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
  return <footer className="studio-footer" id="footer">
    <div className="footer-panels">
      <div className="footer-film-card"><FooterFilm/><div className="footer-film-content">
        <a href="#top" aria-label="NasyrTech home"><BrandLogo tone="white" animated/></a>
        <h2><AnimatedWords text="Good people."/><br/><AnimatedWords text="Bold ideas."/><br/><AnimatedWords text="Great work."/></h2>
        <div className="footer-film-bottom"><span className="handwritten">Let’s make it happen.</span><a className="footer-project-link" href="#contact">Start a project <ArrowUpRight size={22}/></a></div>
      </div></div>
      <div className="footer-navigation-card">
        <button className="lucky-brand" onClick={onExplore} aria-label="Feeling lucky? Explore a concept study"><span className="handwritten">Feeling lucky?</span><span className="brand-cube"><BrandLogo symbolOnly tone="white"/></span></button>
        <div className="footer-link-columns"><nav aria-label="Explore NasyrTech"><h3 className="handwritten">Explore</h3>{[["The studio","about"],["Our work","work"],["What we do","services"],["Our process","process"],["Ideas","ideas"]].map(([label,id])=><RollingLink key={id} href={`#${id}`}>{label}</RollingLink>)}</nav>
        <nav aria-label="Studio actions"><h3 className="handwritten">Make a connection</h3><RollingLink href="#contact">Start a project</RollingLink><button onClick={onReplay}><ArrowCounterClockwise size={16}/>Replay intro</button><button onClick={onToggleMotion}>{enabled?<Pause size={16}/>:<Play size={16}/>} {enabled?"Pause motion":"Enable motion"}</button><button onClick={onPrivacy}>Your privacy</button><a href="#top">Back to top <ArrowUp size={16}/></a></nav></div>
        <a className="footer-brief-pill" href="#contact"><span>Your next big idea starts here.</span><span>Let’s talk <ArrowUpRight size={18}/></span></a>
        <div className="footer-legal"><span>© {new Date().getFullYear()} NasyrTech</span><a href="https://skiper-ui.com" target="_blank" rel="noreferrer">Motion inspiration: Skiper UI</a></div>
      </div>
    </div>
    <div className="footer-watermark" aria-hidden="true"><BrandLogo tone="blue"/></div>
  </footer>;
}
