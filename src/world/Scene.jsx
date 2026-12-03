import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, PerformanceMonitor } from '@react-three/drei';
import { MathUtils, Vector3 } from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { Artifact, Network } from './Artifacts';
import { City, districts } from './City';

function Bloom() {
  const { gl, scene, camera, size, viewport } = useThree();
  const composer = useMemo(() => {
    const pipeline = new EffectComposer(gl);
    pipeline.addPass(new RenderPass(scene, camera));
    pipeline.addPass(new UnrealBloomPass(undefined, .31, .42, .84));
    pipeline.addPass(new OutputPass());
    return pipeline;
  }, [gl, scene, camera]);

  useLayoutEffect(() => {
    composer.setPixelRatio(Math.min(viewport.dpr, 1.35));
    composer.setSize(size.width, size.height);
  }, [composer, size, viewport.dpr]);

  useEffect(() => () => {
    composer.passes.forEach((pass) => pass.dispose());
    composer.dispose();
  }, [composer]);

  useFrame((_, delta) => composer.render(delta), 1);
  return null;
}

function CameraRig({ kind, progress, cursor, simple, reduced, flight }) {
  const { camera, size } = useThree();
  const city = kind === 'city' || kind === 'hero';
  const wide = size.width / Math.max(size.height, 1);
  const base = useMemo(() => {
    if (kind === 'hero') return wide < 1.12 ? [13, 8.7, 15.6] : [14, 8.6, 17];
    if (kind === 'city') return wide < 1 ? [15, 12.8, 19.2] : [13.8, 10.1, 15.1];
    return [kind === 'process' ? 1.85 : .42, kind === 'core' ? 1.2 : .7, (kind === 'process' ? 8.5 : 6.65) * Math.max(1, 1 / wide)];
  }, [kind, wide]);
  const target = useMemo(() => new Vector3(0, 1.4, 0), []);
  const aim = useMemo(() => new Vector3(), []);

  useLayoutEffect(() => {
    camera.position.set(...base);
    camera.lookAt(0, city ? (kind === 'hero' ? 1.68 : 1.02) : 0, 0);
  }, [base, camera, city, kind]);

  useFrame(({ pointer }, delta) => {
    const t = reduced ? 0 : (progress?.current ?? 0);
    const mouse = cursor?.current ?? pointer;
    const sway = reduced ? 0 : simple ? .24 : .76;
    const lerp = 1 - Math.exp(-delta * 3.2);
    if (flight) {
      const { district, angle, tilt, zoom } = flight.current;
      const sector = districts[district];
      const radius = (sector ? (wide < 1 ? 7.9 : 6.2) : Math.hypot(base[0], base[2])) * zoom;
      const heading = Math.atan2(base[0], base[2]) + angle;
      aim.set(sector?.[0] ?? 0, sector ? sector[2] * .38 : 1.38, sector?.[1] ?? 0);
      target.lerp(aim, lerp);
      camera.position.x = MathUtils.lerp(camera.position.x, aim.x + Math.sin(heading) * radius + mouse.x * sway * .5, lerp);
      camera.position.y = MathUtils.lerp(camera.position.y, (sector ? aim.y + 2.2 : base[1]) + radius * tilt, lerp);
      camera.position.z = MathUtils.lerp(camera.position.z, aim.z + Math.cos(heading) * radius - t * 1.4, lerp);
      camera.lookAt(target);
      return;
    }
    camera.position.x = MathUtils.lerp(camera.position.x, base[0] + mouse.x * sway - t * (city ? 2.6 : .65), lerp);
    camera.position.y = MathUtils.lerp(camera.position.y, base[1] + mouse.y * sway * .47 + t * (city ? 1.15 : .48), lerp);
    camera.position.z = MathUtils.lerp(camera.position.z, base[2] - t * (city ? 2.6 : .45), lerp);
    target.set(0, city ? (kind === 'hero' ? 1.68 : 1.02) - t * .73 : 0, 0);
    camera.lookAt(target);
  });
  return null;
}

function Lighting({ cinematic, simple }) {
  return (
    <>
      <hemisphereLight args={['#a5caff','#171029',1.5]} />
      <directionalLight color="#8caaff" position={[4,7,5]} intensity={3.1}
        castShadow={cinematic && !simple} shadow-mapSize={[768,768]}
        shadow-camera-left={-8} shadow-camera-right={8} shadow-camera-top={8} shadow-camera-bottom={-8} shadow-bias={-.0003} />
      <pointLight color="#795cff" position={[-3,2,-3]} intensity={28} />
      <pointLight color="#00d4ff" position={[2,.5,4]} intensity={16} />
      {!simple && (
        <Environment resolution={64}>
          <Lightformer intensity={2.2} color="#9cd5ff" position={[3,4,1]} rotation={[0,-.6,0]} scale={[3,4,1]} />
          <Lightformer intensity={1.7} color="#795cff" position={[-3,1,-3]} rotation={[0,2,0]} scale={[5,2,1]} />
        </Environment>
      )}
    </>
  );
}

function ContextStatus({ ready }) {
  const { gl } = useThree();

  useEffect(() => {
    const element = gl.domElement;
    const onLost = (event) => {
      event.preventDefault();
      ready(false);
    };
    const onRestored = () => ready(true);
    element.addEventListener('webglcontextlost', onLost);
    element.addEventListener('webglcontextrestored', onRestored);
    ready(true);
    return () => {
      element.removeEventListener('webglcontextlost', onLost);
      element.removeEventListener('webglcontextrestored', onRestored);
    };
  }, [gl, ready]);

  return null;
}

export default function Scene({ kind, color = '#56dcff', items, active, onSelect, onActivate, cursor, progress, reduced, simple, ready, variant, visualState, flight, visible, compact }) {
  const city = kind === 'city' || kind === 'hero';
  const cinematic = kind === 'hero' && !simple && !reduced;

  const launchArtifact = onActivate && !items?.length ? (event) => {
    event.stopPropagation();
    onActivate();
  } : undefined;

  return (
    <Canvas
      camera={{ fov: city ? 43 : 39, near: .1, far: 105 }}
      dpr={simple ? 1 : [1, 1.5]}
      shadows={cinematic}
      frameloop={visible && !reduced ? 'always' : 'demand'}
      gl={{ antialias: !simple, alpha: !cinematic, powerPreference: simple ? 'low-power' : 'high-performance' }}
    >
      <ContextStatus ready={ready} />
      {cinematic && <color attach="background" args={['#050711']} />}
      {cinematic && <Bloom />}
      {!simple && (
        <PerformanceMonitor flipflops={2} onDecline={({ fps }) => { if (fps < 50) ready(true, true); }} />
      )}
      <CameraRig {...{ kind, progress, cursor, simple, reduced, flight }} />
      <Lighting cinematic={cinematic} simple={simple || compact} />
      {city ? <group onClick={launchArtifact}><City {...{ items, active, onSelect, onActivate, simple }} interactive={!!items?.length} skyline={kind === 'hero'} /></group>
        : kind === 'network' || kind === 'process' ? <Network {...{ items, active, onSelect }} process={kind === 'process'} />
          : <Artifact {...{ kind, color, reduced, variant, visualState }} onActivate={launchArtifact} />}
    </Canvas>
  );
}
