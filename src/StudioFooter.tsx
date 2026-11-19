import { ArrowUp, ArrowUpRight, ArrowCounterClockwise, Pause, Play, LinkedinLogo, FacebookLogo, InstagramLogo } from "@phosphor-icons/react";
import { BrandLogo } from "./BrandLogo";
import { AnimatedWords, RollingLink, useSiteMotion } from "./MotionExperience";
import { PhysicsLink, PhysicsButton } from "./PhysicsControl";
import "@fontsource-variable/caveat/wght.css";
import AmbientFilm from './AmbientFilm';
import { studioContact, studioLocations } from '../shared/studio-locations';
import { marketForStudio, marketPath } from './market-index';
import { socialProfiles } from './social-links';

const socialIcons = { LinkedIn: LinkedinLogo, Facebook: FacebookLogo, Instagram: InstagramLogo };

export default function StudioFooter({onReplay,onPrivacy,onToggleMotion}:{onReplay:()=>void;onPrivacy:()=>void;onToggleMotion:()=>void}) {
  const enabled=useSiteMotion();
  return <footer className="studio-footer" id="footer">
    <div className="footer-panels">
      <div className="footer-film-card"><AmbientFilm name="footer"/><div className="footer-film-content">
        <a href="/" aria-label="NasyrTech home"><BrandLogo tone="white" animated/></a>
        <h2><AnimatedWords text="Good people."/><br/><AnimatedWords text="Bold ideas."/><br/><AnimatedWords text="Great work."/></h2>
        <div className="footer-film-bottom"><span className="handwritten">Let’s make it happen.</span><PhysicsLink className="footer-project-link" href="/contact/">Start a project <ArrowUpRight size={22}/></PhysicsLink></div>
      </div></div>
      <div className="footer-navigation-card">
        <PhysicsLink className="lucky-brand" href="/contact/" aria-label="Contact NasyrTech"><span className="handwritten">Let’s connect.</span><span className="brand-cube"><BrandLogo symbolOnly tone="white"/></span></PhysicsLink>
        <div className="footer-link-columns"><nav aria-label="Explore NasyrTech"><h3 className="handwritten">Explore</h3>{[["The studio","/about/"],["Portfolio","/portfolio/"],["Case studies","/case-studies/"],["Services","/services/"],["Pricing","/pricing/"],["Locations","/locations/"],["Our process","/about/#process"],["FAQs","/contact/#faq"]].map(([label,id])=><RollingLink key={id} href={id}>{label}</RollingLink>)}</nav>
        <nav aria-label="Studio actions"><h3 className="handwritten">Make a connection</h3><RollingLink href="/contact/">Start a project</RollingLink><a href={`mailto:${studioContact.email}`}>{studioContact.email}</a><a href={`tel:${studioContact.telephone}`}>{studioContact.phone}</a><PhysicsButton onClick={onReplay}><ArrowCounterClockwise size={16}/>Replay intro</PhysicsButton><PhysicsButton onClick={onToggleMotion}>{enabled?<Pause size={16}/>:<Play size={16}/>} {enabled?"Pause motion":"Enable motion"}</PhysicsButton><PhysicsButton onClick={onPrivacy}>Your privacy</PhysicsButton><a href="#top">Back to top <ArrowUp size={16}/></a></nav></div>
        <nav className="footer-locations" aria-label="Service locations">
          <a href="/locations/"><strong>All service locations</strong></a>
          {studioLocations.map(location => <a key={location.id} href={marketPath(marketForStudio(location.id)!.slug)}>{location.city}</a>)}
        </nav>
        <nav className="footer-socials" aria-label="NasyrTech social profiles">
          {socialProfiles.map(({name,url})=>{const Icon=socialIcons[name];return <PhysicsLink key={name} className="social-icon" href={url} target="_blank" rel="noopener noreferrer" aria-label={`NasyrTech on ${name} (opens in a new tab)`} title={`NasyrTech on ${name}`}><Icon size={22} aria-hidden="true"/></PhysicsLink>;})}
          <p className="social-note">Follow NasyrTech.</p>
        </nav>
        <PhysicsLink className="footer-brief-pill" href="/contact/"><span>Your next big idea starts here.</span><span>Let’s talk <ArrowUpRight size={18}/></span></PhysicsLink>
        <div className="footer-legal"><span>© {new Date().getFullYear()} NasyrTech</span><a href="https://skiper-ui.com" target="_blank" rel="noreferrer">Motion inspiration: Skiper UI</a></div>
      </div>
    </div>
    <div className="footer-watermark" aria-hidden="true"><BrandLogo tone="blue"/></div>
  </footer>;
}
