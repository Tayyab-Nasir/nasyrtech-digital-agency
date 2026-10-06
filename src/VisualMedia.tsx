import { useRef } from 'react';
import { motion as m, useScroll, useTransform } from 'framer-motion';
import { useSiteMotion } from './MotionExperience';

import { artSrc, artSrcSet, artworkAlt, artDimensions } from './media-catalog';
export { artSrc, artSrcSet, artworkAlt, projectArt, serviceArt } from './media-catalog';

export function ArtImage({ name, eager = false, wide = false }: { name: string; eager?: boolean; wide?: boolean }) {
  const dimensions=artDimensions(name);
  return <img src={artSrc(name)} srcSet={artSrcSet(name)} sizes={wide ? '100vw' : '(max-width:760px) 100vw, 50vw'} alt={artworkAlt[name]} width={dimensions.width} height={dimensions.height} loading={eager ? 'eager' : 'lazy'} decoding="async" />;
}

export function ScrollArtwork({ name, className = '', children }: { name:string; className?:string; children?:React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null), enabled = useSiteMotion();
  const { scrollYProgress } = useScroll({target:ref,offset:['start end','end start']});
  const y = useTransform(scrollYProgress,[0,1],['-5%','5%']);
  return <div ref={ref} className={`scroll-artwork ${className}`}><m.div style={{y:enabled?y:0,scale:enabled?1.12:1}}><ArtImage name={name} wide/></m.div>{children}</div>;
}
