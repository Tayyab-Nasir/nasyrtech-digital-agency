import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion as m, useInView } from "framer-motion";
import { ArrowRight } from "@phosphor-icons/react";
import { useSiteMotion } from "./MotionExperience";

// The supplied PNG already has native alpha. Preserve its exact geometry;
// the filter changes only ink color for light and dark brand placements.
export function BrandLogo({ symbolOnly = false, tone = "original", animated = false, className = "" }: {
  symbolOnly?: boolean; tone?: "original" | "blue" | "white"; animated?: boolean; className?: string;
}) {
  const id = useId().replace(/:/g, "");
  const ref = useRef<HTMLSpanElement>(null);
  const enabled = useSiteMotion();
  const visible = useInView(ref);
  const art = (symbol: boolean) => (
    <svg className={symbol ? "brand-symbol" : "brand-lettering"} viewBox={symbol ? "488 145 560 525" : "65 677 1410 265"} aria-hidden="true">
      <defs><filter id={`${id}-${symbol}`} colorInterpolationFilters="sRGB">
        <feFlood floodColor={tone === "white" ? "#ffffff" : tone === "blue" || symbol ? "#2447ff" : "#ffffff"} /><feComposite in2="SourceAlpha" operator="in" />
      </filter></defs>
      <image href="/images/nasyrtech-logo.png" width="1536" height="1024" filter={`url(#${id}-${symbol})`} />
    </svg>
  );
  return <span ref={ref} className={`brand-logo ${symbolOnly ? "brand-symbol-only" : ""} ${className}`} data-animated={animated && enabled && visible} aria-label="NasyrTech" role="img">
    {art(true)}{!symbolOnly && art(false)}
  </span>;
}

export function BrandIntro({ onComplete }: { onComplete: () => void }) {
  const enabled = useSiteMotion();
  const [visible, setVisible] = useState(true);
  const finished = useRef(false);
  const skip = useRef<HTMLButtonElement>(null);
  function finish() {
    if (finished.current) return;
    finished.current = true;
    setVisible(false);
  }
  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    skip.current?.focus({ preventScroll: true });
    return () => { requestAnimationFrame(() => previousFocus?.focus({ preventScroll: true })); };
  }, []);
  useEffect(() => {
    try { sessionStorage.setItem('nasyrtech-intro-seen', 'true'); } catch { /* Intro remains optional when storage is unavailable. */ }
    const timer = window.setTimeout(finish, enabled ? 850 : 200);
    const escape = (event: KeyboardEvent) => { if (event.key === "Escape") finish(); };
    window.addEventListener("keydown", escape);
    return () => { clearTimeout(timer); window.removeEventListener("keydown", escape); };
  }, [enabled]);
  return <AnimatePresence onExitComplete={onComplete}>{visible && <m.div className="brand-intro" data-intro-motion={enabled} role="dialog" aria-modal="true" aria-label="Welcome to NasyrTech"
    onKeyDown={event => { if (event.key === "Tab") { event.preventDefault(); skip.current?.focus(); } }}
    initial={false} exit={enabled ? { y: "-100%" } : { opacity: 0 }} transition={{ duration: enabled ? .25 : .1, ease: [.76, 0, .24, 1] }}>
    <div className="intro-orbit" aria-hidden="true"><i /><i /></div>
    <div className="intro-lockup"><img className="intro-artwork" src="/images/nasyrtech-logo.png" alt="NasyrTech" width="1536" height="1024" /><span className="intro-light" aria-hidden="true" /></div>
    <p className="intro-caption">Ideas. Identity. Impact.</p>
    <div className="intro-line" aria-hidden="true"><span /></div>
    <button ref={skip} className="intro-skip" onClick={finish}>Enter the studio <ArrowRight size={18} /></button>
    <span className="sr-only" role="status">Opening NasyrTech</span>
  </m.div>}</AnimatePresence>;
}

export function shouldShowIntro() {
  if (typeof window === 'undefined' || window.location.pathname !== '/') return false;
  try { return sessionStorage.getItem('nasyrtech-intro-seen') !== 'true'; } catch { return false; }
}
