import { Component, lazy, Suspense, useEffect, useRef, useState } from 'react';
import type { PropsWithChildren } from 'react';
import { useInView, useMotionValue } from 'framer-motion';
import { BrandLogo } from './BrandLogo';
import { useSiteMotion } from './MotionExperience';

const BrandDepthScene = lazy(() => import('./BrandDepthScene'));
class CanvasBoundary extends Component<PropsWithChildren, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? null : this.props.children; }
}

export default function InteractiveBrand() {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { margin: '80px' });
  const enabled = useSiteMotion();
  const x = useMotionValue(0), y = useMotionValue(0);
  const [foreground, setForeground] = useState(true);
  useEffect(() => {
    const sync = () => setForeground(!document.hidden);
    sync(); document.addEventListener('visibilitychange', sync);
    return () => document.removeEventListener('visibilitychange', sync);
  }, []);
  return <div className="brand-depth" ref={ref}
    onPointerMove={event => {
      if (!enabled || event.pointerType !== 'mouse') return;
      const rect = event.currentTarget.getBoundingClientRect();
      x.set((event.clientX - rect.left) / rect.width - .5);
      y.set((event.clientY - rect.top) / rect.height - .5);
    }} onPointerLeave={() => { x.set(0); y.set(0); }}>
    <div className="brand-depth-canvas" aria-hidden="true">
      {enabled && visible && foreground && <CanvasBoundary><Suspense fallback={null}><BrandDepthScene x={x} y={y}/></Suspense></CanvasBoundary>}
    </div>
    <BrandLogo tone="blue" animated/>
  </div>;
}
