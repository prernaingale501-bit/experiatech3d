import { useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Billboard, Html, Line } from '@react-three/drei';
import * as THREE from 'three';

const random = (index) => {
  const value = Math.sin(index * 127.1 + 311.7) * 43758.5453;
  return value - Math.floor(value);
};

const facadeVertex = `
  varying vec2 vUv;
  varying vec3 face;
  varying vec3 world;
  varying vec3 dimensions;
  void main() {
    vUv = uv;
    face = normal;
    dimensions = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
    vec4 p = modelMatrix * instanceMatrix * vec4(position, 1.);
    world = p.xyz;
    gl_Position = projectionMatrix * viewMatrix * p;
  }
`;

const facadeFragment = `
  varying vec2 vUv;
  varying vec3 face;
  varying vec3 world;
  varying vec3 dimensions;
  uniform float uTime;
  float hash(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
  void main() {
    float width = abs(face.x) > .5 ? dimensions.z : dimensions.x;
    vec2 grid = vUv * vec2(max(2., floor(width * 4.)), max(2., floor(dimensions.y * 3.6)));
    vec2 cell = fract(grid);
    float room = hash(vec3(floor(grid), floor(world.x + world.z * 5.)));
    float windows = step(.16, cell.x) * step(cell.x, .72) * step(.18,cell.y) * step(cell.y,.42);
    float metal = .38 + .40 * max(0., dot(face, normalize(vec3(.5, .9, .7))));
    vec3 glass = mix(vec3(.018,.040,.080), vec3(.10,.21,.33), pow(vUv.y, 2.)) * metal;
    vec3 light = mix(vec3(.15,.63,.99), vec3(.53,.37,.98), step(.83,room));
    float edge = step(min(min(vUv.x, 1.-vUv.x), min(vUv.y, 1.-vUv.y)), .018);
    float scan = exp(-abs(fract(world.y * .17 - uTime * .14) - .5)*32.);
    vec3 color = glass + light * (windows * step(.38, room) * (.23 + room * .48) + edge*.34 + scan*.12);
    if(face.y > .5) color = vec3(.046,.118,.185) + edge * vec3(.09,.55,.77);
    float fog = smoothstep(9., 43., length(cameraPosition - world));
    gl_FragColor = vec4(mix(color, vec3(.016,.024,.059), fog * .87), 1.);
  }
`;

const gridVertex = `
  varying vec3 world;
  void main() {
    vec4 p = modelMatrix * vec4(position, 1.);
    world = p.xyz;
    gl_Position = projectionMatrix * viewMatrix * p;
  }
`;

const gridFragment = `
  varying vec3 world;
  uniform float uTime;
  float lines(vec2 p) {
    vec2 uv = abs(fract(p - .5) - .5) / max(fwidth(p), vec2(.001));
    return 1. - min(min(uv.x, uv.y), 1.);
  }
  void main() {
    float fade = exp(-length(world.xz)*.084);
    float road = lines(world.xz / 3.25);
    float pulse = .56+.44*sin(world.x*.65 + world.z*.47 - uTime*2.);
    vec3 color = vec3(.023,.036,.074) + vec3(.04,.13,.22)*lines(world.xz*2.)*fade
      + vec3(.12,.56,.95)*road*fade*pulse;
    gl_FragColor = vec4(color, fade*.94);
  }
`;

export const districts = [
  [-5.1, 3.7, 4.6], [-2.4, 5.2, 2.8], [1.3, 5.5, 3.8],
  [4.8, 1.4, 5.3], [-6.6, -.5, 3.6], [6.1, -3.6, 4.5],
  [2.5, -5.8, 3.4], [-3.2, -5.3, 4.3], [-6.7, -4.6, 2.9],
];

function Buildings({ simple }) {
  const mesh = useRef(null);
  const shader = useRef(null);
  const uniforms = useMemo(() => ({ uTime: { value: 0 } }), []);
  const blocks = useMemo(() => {
    const output = [];
    const radius = simple ? 6 : 10;
    for (let x = -radius; x <= radius; x++) {
      for (let z = -radius; z <= radius; z++) {
        const i = (x + 13) * 29 + z + 13;
        const px = x * 1.63 + (random(i + 7) - .5) * .45;
        const pz = z * 1.63 + (random(i + 9) - .5) * .45;
        if (
          ((x % 2 === 0 || z % 2 === 0) && (Math.hypot(px, pz) < 7 || random(i+21) < .7)) || random(i) < .15 ||
          Math.hypot(px, pz) < 2.4 ||
          districts.some(([dx, dz]) => Math.hypot(dx - px, dz - pz) < 1.35)
        ) continue;
        const h = .45 + random(i + 2) ** 1.7 * (x + z < -2 ? 5.7 : 3.5) * Math.exp(-Math.hypot(px, pz) * .024);
        const w = .43 + random(i + 4) * .68;
        const d = .48 + random(i + 5) * .61;
        const base = -.99;
        output.push([px, base + h / 2, pz, w, h, d]);
        if (h > 1.4) output.push([px, base + h + .14, pz, w * .66, .28, d * .7]);
      }
    }
    return output;
  }, [simple]);

  useLayoutEffect(() => {
    const object = new THREE.Object3D();
    blocks.forEach(([x, y, z, w, h, d], index) => {
      object.position.set(x, y, z);
      object.scale.set(w, h, d);
      object.updateMatrix();
      mesh.current.setMatrixAt(index, object.matrix);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
    mesh.current.computeBoundingSphere();
  }, [blocks]);

  useFrame(({ clock }) => { shader.current.uniforms.uTime.value = clock.elapsedTime; });

  return (
    <instancedMesh ref={mesh} args={[null, null, blocks.length]}>
      <boxGeometry />
      <shaderMaterial ref={shader} uniforms={uniforms} vertexShader={facadeVertex} fragmentShader={facadeFragment} />
    </instancedMesh>
  );
}

function Grid() {
  const uniforms = useMemo(() => ({ uTime: { value: 0 } }), []);
  useFrame(({ clock }) => { uniforms.uTime.value = clock.elapsedTime; });
  return (
    <mesh position-y={-1.06} rotation-x={-Math.PI / 2}>
      <planeGeometry args={[95, 95]} />
      <shaderMaterial uniforms={uniforms} vertexShader={gridVertex} fragmentShader={gridFragment} transparent depthWrite={false} />
    </mesh>
  );
}

export function OrbitalBands({ radii, color = '#35d9ff', vertical = false }) {
  const group = useRef(null);
  useFrame(({ clock }) => {
    group.current.rotation.z = clock.elapsedTime * .11;
  });
  return (
    <group rotation-x={vertical ? 0 : -Math.PI / 2}>
      <group ref={group}>
        {radii.map((radius, index) => (
          <group key={radius} position-z={index * .025} rotation-z={index * .78}>
            <mesh>
              <torusGeometry args={[radius, .009, 6, 100]} />
              <meshBasicMaterial color={color} transparent opacity={.43} />
            </mesh>
            <mesh rotation-z={1.2}>
              <torusGeometry args={[radius, .026, 6, 56, Math.PI * (.57 + index * .18)]} />
              <meshBasicMaterial color={color} toneMapped={false} />
            </mesh>
            <Line segments color={color} transparent opacity={.64} lineWidth={1} points={Array.from({ length: 36 }, (_, i) => {
              const angle = i * Math.PI / 18;
              const extent = i % 3 === 0 ? .055 : .026;
              return [radius - extent, radius + extent].map((r) => [Math.cos(angle) * r, Math.sin(angle) * r, 0]);
            }).flat()} />
          </group>
        ))}
      </group>
    </group>
  );
}

export function Beacon({ color = '#62e8ff', position, scale = 1 }) {
  const core = useRef(null);
  useFrame(({ clock }) => {
    core.current.rotation.y = clock.elapsedTime * .22;
    core.current.position.y = 3.7 + Math.sin(clock.elapsedTime) * .15;
  });
  return (
    <group position={position} scale={scale}>
      {[2.05, 1.65, 1.15].map((r, i) => (
        <group key={r} position-y={-.88 + i * .16} rotation-y={Math.PI / 6}>
          <mesh castShadow receiveShadow>
            <cylinderGeometry args={[r * .96, r, .16, 6]} />
            <meshStandardMaterial color={i % 2 ? '#203959' : '#0e1d3a'} metalness={.55} roughness={.35} />
          </mesh>
          <Line points={Array.from({ length: 7 }, (_, j) => [r * Math.cos(j * Math.PI / 3 + Math.PI / 2), .085, r * Math.sin(j * Math.PI / 3 + Math.PI / 2)])} color={color} lineWidth={1} transparent opacity={.65} />
        </group>
      ))}
      {Array.from({ length: 6 }, (_, i) => {
        const angle = i * Math.PI / 3;
        return (
          <group key={i} rotation-y={angle}>
            <mesh position={[0, 1.25, 1.03]} rotation-x={-.12} castShadow>
              <boxGeometry args={[.16, 3.65, .31]} />
              <meshStandardMaterial color="#2c477a" metalness={.68} roughness={.23} />
            </mesh>
            <mesh position={[0, 1.25, 1.195]} rotation-x={-.12}>
              <boxGeometry args={[.024, 3.64, .018]} />
              <meshBasicMaterial color={color} toneMapped={false} />
            </mesh>
            {[.15,.91,1.64,2.37].map((height, level) => (
              <group key={height} position={[0, height, 1.16 - level * .05]}>
                <mesh rotation-x={-.12}><boxGeometry args={[.25,.13,.20]} /><meshStandardMaterial color="#5277a5" metalness={.64} roughness={.26} /></mesh>
                <mesh position-z={.11}><boxGeometry args={[.105,.019,.012]} /><meshBasicMaterial color={i % 2 ? '#8e80ff' : color} toneMapped={false} /></mesh>
              </group>
            ))}
            <mesh position={[0, 2.72, .88]} rotation-x={-.40}>
              <boxGeometry args={[.10, 1.15, .20]} />
              <meshStandardMaterial color="#456ca2" metalness={.42} roughness={.24} />
            </mesh>
          </group>
        );
      })}
      <mesh position-y={1.22}>
        <cylinderGeometry args={[.44, .83, 3.3, 6, 1, true]} />
        <meshPhysicalMaterial color="#3169b7" transparent opacity={.23} side={THREE.DoubleSide} metalness={.25} roughness={.16} depthWrite={false} />
      </mesh>
      <mesh position-y={1.60}>
        <cylinderGeometry args={[.034, .09, 4.42, 12]} />
        <meshBasicMaterial color={color} toneMapped={false} />
      </mesh>
      <group ref={core}>
        <mesh scale={[.72, 1.11, .72]}>
          <octahedronGeometry args={[.73]} />
          <meshPhysicalMaterial color="#9ceaff" emissive="#065bd5" emissiveIntensity={1.2} metalness={.59} roughness={.15} clearcoat={1} />
        </mesh>
        <mesh scale={[.98, 1.46, .98]}>
          <octahedronGeometry args={[.73]} />
          <meshBasicMaterial color={color} transparent opacity={.54} wireframe />
        </mesh>
      </group>
      <group position-y={3.55} rotation-z={.21}>
        <OrbitalBands radii={[1.27, 1.55, 1.76]} color={color} />
      </group>
      <group position-y={1.36} rotation-z={-.17}><OrbitalBands radii={[1.36,1.91]} color="#6584e9" /></group>
      <group position-y={-.6}><OrbitalBands radii={[2.35, 2.68]} color="#7961ff" /></group>
    </group>
  );
}

function District({ index, item, active, onSelect, onActivate, skyline }) {
  const [x, z, height] = districts[index];
  const color = item.color;
  const edge = active ? '#c4f5ff' : color;
  return (
    <group position={[x, -1, z]} onPointerOver={(event) => { event.stopPropagation(); onSelect(index); }}
      onClick={(event) => { event.stopPropagation(); onActivate(index); }}>
      <mesh position-y={.12}>
        <cylinderGeometry args={[.91, 1.13, .24, 6]} />
        <meshStandardMaterial color="#172d57" metalness={.6} roughness={.35} />
      </mesh>
      {Array.from({ length: 4 }, (_, level) => {
        const h = height / 4;
        const w = 1.15 - level * (index % 2 ? .11 : .17);
        return (
          <group key={level} position-y={.27 + h * (level + .5)} rotation-y={index % 2 ? level * .13 : 0}>
            <mesh castShadow>
              <boxGeometry args={[w, h * .91, w * .88]} />
              <meshPhysicalMaterial color={active ? '#285b87' : '#182e57'} metalness={.56} roughness={.27} clearcoat={.6} emissive={color} emissiveIntensity={active ? .21 : .065} />
            </mesh>
            <mesh position-y={-h * .42}>
              <boxGeometry args={[w * 1.03, .027, w * .91]} />
              <meshBasicMaterial color={edge} toneMapped={false} />
            </mesh>
            <Line points={[[w/2,.43*h,w*.445],[w/2,-.43*h,w*.445],[-w/2,-.43*h,w*.445],[-w/2,.43*h,w*.445]]} color={edge} transparent opacity={active ? 1 : .48} lineWidth={1} />
          </group>
        );
      })}
      <mesh position-y={height + .49} rotation-y={Math.PI / 4}>
        <octahedronGeometry args={[active ? .20 : .13]} />
        <meshBasicMaterial color={edge} toneMapped={false} />
      </mesh>
      {active && skyline && <Html position={[0, height + .85, 0]} center pointerEvents="none" zIndexRange={[3, 1]}>
        <span className="district-world-label">{item.label}</span>
      </Html>}
      {active && <Line points={[[0,.28,0],[-x*.6,.12,0],[-x*.6,.12,-z],[-x,.12,-z]]} color={edge} lineWidth={2.4} />}
    </group>
  );
}

function Traffic({ simple }) {
  const points = useRef(null);
  const count = simple ? 105 : 280;
  const data = useMemo(() => new Float32Array(count * 3), [count]);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    for (let i = 0; i < count; i++) {
      const lane = (i % 11 - 5) * 3.25;
      const travel = (random(i * 3) * 40 + t * (.6 + random(i + 90) * 2.4)) % 40 - 20;
      data[i * 3] = i % 2 ? lane : travel;
      data[i * 3 + 1] = i % 7 === 0 ? .3 + random(i + 20) * 8 : -.93 + random(i + 20) * .16;
      data[i * 3 + 2] = i % 2 ? travel : lane;
    }
    points.current.geometry.attributes.position.needsUpdate = true;
  });
  return (
    <points ref={points} frustumCulled={false}>
      <bufferGeometry><bufferAttribute attach="attributes-position" args={[data, 3]} /></bufferGeometry>
      <pointsMaterial color="#6fd7ff" size={.073} transparent opacity={.67} blending={THREE.AdditiveBlending} depthWrite={false} />
    </points>
  );
}

const billboardVertex = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
  }
`;

const billboardFragment = `
  varying vec2 vUv;
  uniform float uTime;
  uniform float uPhase;
  void main() {
    vec2 p = vUv;
    vec2 frame = min(p, 1.-p);
    float border = (1.-step(.012, min(frame.x,frame.y))) * .65;
    float rows = step(.82, fract(p.y*10.)) * step(.14,p.y) * (1.-step(.82,p.y));
    rows *= step(.12,p.x) * (1.-step(.19+.66*fract(sin(floor(p.y*10.)+uPhase)*34.8),p.x));
    float header = step(.1,p.x) * (1.-step(.82,p.x)) * step(.82,p.y) * (1.-step(.89,p.y));
    float sweep = exp(-abs(p.y-fract(uTime*.23+uPhase))*38.);
    gl_FragColor = vec4(vec3(.13,.56,.87), .032+border*.58+rows*.25+header*.25+sweep*.07);
  }
`;

const atmosphereFragment = `
  varying vec2 vUv;
  uniform float uPhase;
  void main() {
    vec2 p = (vUv-.5)*2.;
    float radius = dot(p,p);
    float veil = exp(-radius*3.2)*(1.-smoothstep(.39,1.,radius));
    vec3 color = mix(vec3(.070,.17,.49),vec3(.19,.10,.48),uPhase);
    gl_FragColor = vec4(color, veil*.43);
  }
`;

function Holograms({ simple }) {
  const panels = useMemo(() => [
    { position: [-3.1,2.69,1.9], phase: .12 },
    { position: [2.7,3.2,-2.6], phase: .48 },
    { position: [-3.5,4.2,-4.8], phase: .83 },
    { position: [1.8,1.27,3.8], phase: .62 },
  ].map(({ position, phase }) => ({ position, uniforms: { uTime: {value: 0}, uPhase: {value: phase} } })), []);
  useFrame(({ clock }) => panels.forEach(({ uniforms }) => { uniforms.uTime.value = clock.elapsedTime; }));
  return panels.slice(0, simple ? 2 : 4).map(({ position, uniforms }, i) => (
    <Billboard key={i} position={position}>
      <mesh>
        <planeGeometry args={[i % 2 ? 1.4 : .98, i % 2 ? .57 : .41]} />
        <shaderMaterial vertexShader={billboardVertex} fragmentShader={billboardFragment} uniforms={uniforms}
          transparent depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>
    </Billboard>
  ));
}

function Atmosphere() {
  const lights = useMemo(() => [
    { position: [-5, 2, -7], scale: [13,6,1], phase: .5 },
    { position: [0, 3, -11], scale: [11,9,1], phase: .9 },
    { position: [-9, 4.4, 0], scale: [9,5,1], phase: .05 },
  ].map(({position, scale, phase}) => ({ position, scale, uniforms: { uPhase: { value: phase } } })), []);
  return lights.map(({ position, scale, uniforms }, index) => (
    <Billboard key={index} position={position}>
      <mesh scale={scale}>
        <planeGeometry />
        <shaderMaterial vertexShader={billboardVertex} fragmentShader={atmosphereFragment} uniforms={uniforms}
          transparent depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>
    </Billboard>
  ));
}

function Skyline() {
  return <>
    <mesh renderOrder={-1}>
      <sphereGeometry args={[55, 20, 12]} />
      <shaderMaterial side={THREE.BackSide} depthWrite={false}
        vertexShader="varying vec3 sky; void main() { sky = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }"
        fragmentShader={`
          varying vec3 sky;
          void main() {
            vec3 direction = normalize(sky);
            float mist = exp(-abs(direction.y + .02) * 5.5);
            float aurora = pow(.5 + .5 * sin(atan(direction.z, direction.x) * 2. + .8), 2.);
            vec3 night = vec3(.024,.039,.083);
            vec3 horizon = mix(vec3(.058,.135,.24),vec3(.126,.108,.26),aurora);
            gl_FragColor = vec4(mix(night,horizon,mist),1.);
          }
        `} />
    </mesh>
    {[[0,-7, .7],[-7,0,1.05],[0,7,.82],[7,0,.72]].map(([x,z,y], index) => (
      <group key={index} position={[x,y,z]} rotation-y={index % 2 ? Math.PI / 2 : 0}>
        <mesh receiveShadow>
          <boxGeometry args={[10.2,.13,.51]} />
          <meshStandardMaterial color="#233a58" metalness={.65} roughness={.28} />
        </mesh>
        {[-.23,.23].map((edge) => <mesh key={edge} position={[0,.075,edge]}>
          <boxGeometry args={[10.2,.024,.024]} />
          <meshBasicMaterial color={index % 2 ? '#9186ff' : '#66dcff'} />
        </mesh>)}
        {[-4.7,4.7].map((end) => <mesh key={end} position={[end,-.67,0]}>
          <boxGeometry args={[.28,1.45,.4]} />
          <meshStandardMaterial color="#283e63" metalness={.58} roughness={.34} />
        </mesh>)}
      </group>
    ))}
  </>;
}

export function City({ items, active, onSelect, onActivate, simple, interactive = false, skyline = false }) {
  return (
    <>
      {skyline && <Skyline />}
      <Atmosphere />
      <Grid />
      <Buildings simple={simple} />
      <Beacon />
      <Traffic simple={simple} />
      <Holograms simple={simple} />
      {interactive && items.map((item, index) => (
        <District key={item.label} index={index} item={item} active={active === index} skyline={skyline} onSelect={onSelect} onActivate={onActivate} />
      ))}
    </>
  );
}
