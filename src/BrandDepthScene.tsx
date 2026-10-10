import { useEffect, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { MathUtils } from 'three';
import type { Group } from 'three';
import type { MotionValue } from 'framer-motion';

type Input = { x: MotionValue<number>; y: MotionValue<number> };
function CircuitFrame({ x, y }: Input) {
  const ref = useRef<Group>(null);
  const invalidate = useThree(state => state.invalidate);
  useEffect(() => {
    const offX = x.on('change', invalidate), offY = y.on('change', invalidate);
    invalidate();
    return () => { offX(); offY(); };
  }, [x, y, invalidate]);
  useFrame((_, delta) => {
    if (!ref.current) return;
    const targetX = .12 - y.get() * .3, targetY = -.12 + x.get() * .4;
    ref.current.rotation.x = MathUtils.damp(ref.current.rotation.x, targetX, 8, delta);
    ref.current.rotation.y = MathUtils.damp(ref.current.rotation.y, targetY, 8, delta);
    if (Math.abs(ref.current.rotation.x - targetX) + Math.abs(ref.current.rotation.y - targetY) > .001) invalidate();
  });
  return <group ref={ref}>
    <mesh><boxGeometry args={[4, 1.7, .06]}/><meshPhysicalMaterial color="#2447ff" transparent opacity={.055} roughness={.15} metalness={.3} depthWrite={false}/></mesh>
    {([-1, 1] as const).map(side => <group key={side}>
      <mesh position={[0, side * .85, 0]}><boxGeometry args={[4, .016, .016]}/><meshStandardMaterial color="#2447ff" metalness={.55} roughness={.3}/></mesh>
      <mesh position={[side * 2, 0, 0]}><boxGeometry args={[.016, 1.7, .016]}/><meshStandardMaterial color="#2447ff" metalness={.55} roughness={.3}/></mesh>
      {[-1, 1].map(row => <mesh key={row} position={[side * 2, row * .85, .035]}><sphereGeometry args={[.045, 12, 8]}/><meshStandardMaterial color="#2447ff" metalness={.6} roughness={.2}/></mesh>)}
    </group>)}
  </group>;
}

export default function BrandDepthScene(props: Input) {
  return <Canvas frameloop="demand" dpr={[1, 1.25]} camera={{ position: [0, 0, 5.6], fov: 25 }}
    gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }} fallback={null}>
    <ambientLight intensity={2}/><directionalLight position={[2, 3, 5]} intensity={3}/>
    <CircuitFrame {...props}/>
  </Canvas>;
}
