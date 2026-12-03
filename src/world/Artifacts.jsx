import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Line, RoundedBox } from '@react-three/drei';
import { AdditiveBlending, Color, DoubleSide, Shape } from 'three';
import { Beacon, OrbitalBands } from './City';

function Metal({ color = '#172a52', glow = '#000000' }) {
  return <meshPhysicalMaterial color={color} metalness={.6} roughness={.27} clearcoat={.45} emissive={glow} emissiveIntensity={.19} />;
}

function Bar({ position, size, color, opacity = .9 }) {
  return (
    <mesh position={position}>
      <boxGeometry args={size} />
      <meshBasicMaterial color={color} transparent opacity={opacity} />
    </mesh>
  );
}

function Screen({ position, rotation, color, mobile = false, variant = 0 }) {
  const width = mobile ? 1.02 : 2.65;
  const height = mobile ? 2.15 : 1.53;
  const x = width * .5;
  const y = height * .5;
  return (
    <group position={position} rotation={rotation}>
      <RoundedBox args={[width, height, .105]} radius={mobile ? .11 : .06} smoothness={3}>
        <Metal color={mobile ? '#335275' : '#213957'} />
      </RoundedBox>
      <RoundedBox args={[width - .095, height - .09, .015]} radius={.041} smoothness={2} position-z={.061}>
        <meshBasicMaterial color="#091326" />
      </RoundedBox>
      <Bar position={[0,y-.18,.082]} size={[width*.86,.095,.007]} color={color} opacity={.33} />
      <Bar position={[-x*.6,-.02,.084]} size={[width*.17,height*.53,.008]} color="#28456b" />
      {Array.from({ length: 5 }, (_, i) => (
        <Bar key={i} position={[x * (.10 + i * .145), -y*.44 + ((i + variant) % 4 + 1) * height*.05, .084]}
          size={[width*.06, ((i + variant) % 4 + 1) * height*.10, .012]} color={i % 2 ? color : '#7661ff'} opacity={.7} />
      ))}
      {Array.from({ length: 3 }, (_, i) => (
        <Bar key={i} position={[width*.17,y*.43-i*.09,.086]} size={[width*(.5-i*.09),.018,.012]} color={color} opacity={.72-i*.16} />
      ))}
    </group>
  );
}

function Processor({ color }) {
  return (
    <group rotation-x={-.62}>
      {[0,.18,.38].map((height, index) => (
        <group key={height} position-z={height}>
          <RoundedBox args={[2.08-index*.38, 2.08-index*.38, .115]} radius={.075} smoothness={2}>
            <Metal color={index === 2 ? '#415487' : '#142344'} glow={color} />
          </RoundedBox>
          <Line points={[[-1,-1,.06],[1,-1,.06],[1,1,.06],[-1,1,.06],[-1,-1,.06]].map((p) => [p[0]*(1-index*.18),p[1]*(1-index*.18),p[2]])} color={color} opacity={.56} transparent lineWidth={1.3} />
        </group>
      ))}
      {Array.from({ length: 4 }, (_, side) => (
        <group key={side} rotation-z={side*Math.PI/2}>
          {Array.from({ length: 9 }, (_, i) => {
            const x = (i - 4) * .18;
            return (
              <group key={i}>
                <Bar position={[x, 1.1, .025]} size={[.045,.21,.045]} color={color} opacity={.62} />
                <Line points={[[x,1.16,.03],[x,1.34,.03],[x*1.35,1.49,.03],[x*1.35,1.72+(i%3)*.07,.03]]} color={color} lineWidth={1} transparent opacity={.4} />
              </group>
            );
          })}
        </group>
      ))}
      <mesh position-z={.55} rotation-z={Math.PI/4}>
        <octahedronGeometry args={[.38]} />
        <Metal color="#7a8cbd" glow={color} />
      </mesh>
    </group>
  );
}

function Neural({ color, activity = 0 }) {
  const nodes = useMemo(() => Array.from({ length: 28 }, (_, i) => {
    const p = Math.acos(1 - 2 * ((i + .5) / 28));
    const a = i * 2.399;
    const r = i % 5 === 0 ? .76 : 1.33;
    return [r*Math.sin(p)*Math.cos(a)*1.08, r*Math.cos(p), r*Math.sin(p)*Math.sin(a)*.8];
  }), []);
  const links = useMemo(() => nodes.flatMap((node, i) => nodes.slice(i+1).filter((other) =>
    Math.hypot(...node.map((value, j) => value - other[j])) < .86).flatMap((other) => [node, other])), [nodes]);
  const signals = useRef(null);
  useFrame(({ clock }) => {
    signals.current.children.forEach((signal, i) => {
      const progress = (clock.elapsedTime * (.37 + i*.018 + activity * .045) + i*.22) % 1;
      const link = i * 4 % links.length;
      const a = links[link];
      const b = links[link + 1];
      signal.position.set(...a.map((v, index) => v + (b[index] - v) * progress));
    });
  });
  return (
    <>
      <Line points={links} segments color={color} transparent opacity={.48} lineWidth={1.4} />
      {nodes.map((node, i) => (
        <mesh key={i} position={node}>
          <icosahedronGeometry args={[i % 5 === 0 ? .12 : .063, 1]} />
          <meshBasicMaterial color={i % 3 ? color : '#ac98ff'} />
        </mesh>
      ))}
      <group ref={signals}>
        {Array.from({ length: 12 }, (_, i) => <mesh key={i}><sphereGeometry args={[.036,8,6]} /><meshBasicMaterial color="#ecfaff" /></mesh>)}
      </group>
      <group position-y={-1.08}><OrbitalBands radii={[1.35,1.56]} color={color} /></group>
    </>
  );
}

function Cloud({ color, capacity = 1, linked }) {
  const sites = [[0,.9,0],[-1.2,-.55,.32],[1.15,-.55,.47],[.2,-.7,-1.25]];
  return (
    <>
      {sites.map((position, index) => (
        <group key={index} position={position}>
          {Array.from({ length: Math.min(3 + capacity - 1, 6) }, (_, level) => level * .19).map((height) => (
            <group key={height} position-y={height}>
              <RoundedBox args={[.9,.135,.62]} radius={.035} smoothness={2}><Metal glow={color} /></RoundedBox>
              <Bar position={[.22,0,.321]} size={[.24,.025,.02]} color={color} />
              <Bar position={[-.29,0,.318]} size={[.035,.035,.02]} color="#c1aaff" />
            </group>
          ))}
          <Line points={[[0,.46,0],[0,.64,0],[-position[0],.64,-position[2]],[ -position[0],.9-position[1],-position[2]]]} color={color} lineWidth={linked ? 2.3 : 1.5} transparent opacity={linked === false ? .21 : .72} />
        </group>
      ))}
    </>
  );
}

function Shield({ color }) {
  const shape = useMemo(() => {
    const outline = new Shape();
    outline.moveTo(0,1.15);
    outline.lineTo(1,.77);
    outline.lineTo(.83,-.33);
    outline.quadraticCurveTo(.66,-.78,0,-1.18);
    outline.quadraticCurveTo(-.66,-.78,-.83,-.33);
    outline.lineTo(-1,.77);
    outline.closePath();
    return outline;
  }, []);
  return (
    <>
      {[[-.38,1.24],[-.12,1.09],[.15,.93]].map(([z,s], i) => (
        <group key={z} position-z={z} scale={s}>
          <mesh>
            <extrudeGeometry args={[shape, { depth: .046, bevelEnabled: true, bevelThickness: .035, bevelSize: .031, bevelSegments: 2, steps: 1 }]} />
            <meshPhysicalMaterial color={color} metalness={.42} roughness={.23} transparent opacity={.16+i*.13} depthWrite={false} side={DoubleSide} />
          </mesh>
          <Line points={shape.getPoints(18).map(({x,y}) => [x,y,.08])} color={color} lineWidth={1.7} />
        </group>
      ))}
      <group position-z={.36}>
        <mesh><octahedronGeometry args={[.39]} /><Metal glow={color} /></mesh>
        <Line points={[[-.18,.01,.35],[-.047,-.13,.41],[.21,.18,.35]]} color="#e7fbff" lineWidth={2.3} />
      </group>
      <group rotation-y={.6}><OrbitalBands radii={[1.42,1.6]} color={color} vertical /></group>
    </>
  );
}

function Spatial({ color, visualState }) {
  if (visualState) {
    const { shape, size, rotation, guides } = visualState;
    return <>
      <group rotation-y={rotation * Math.PI / 180} scale={size / 100}>
        <mesh>
          {shape === 'Cube' ? <boxGeometry args={[1.4,1.4,1.4]} /> : shape === 'Crystal' ? <octahedronGeometry args={[1.02]} /> : <torusKnotGeometry args={[.67,.19,96,12,2,3]} />}
          <Metal color={color} glow={color} />
        </mesh>
      </group>
      {guides && <group position-y={-1.15}><OrbitalBands radii={[1.05,1.45,1.8]} color="#74b5f5" /></group>}
    </>;
  }
  return (
    <>
      <mesh rotation={[.35,.45,.2]}>
        <torusKnotGeometry args={[.71,.19,110,12,2,3]} />
        <Metal color="#8c87cd" glow={color} />
      </mesh>
      <mesh rotation={[.35,.45,.2]}>
        <torusKnotGeometry args={[.72,.199,85,8,2,3]} />
        <meshBasicMaterial wireframe color={color} transparent opacity={.23} />
      </mesh>
      <mesh rotation={[.5,.2,.4]}>
        <icosahedronGeometry args={[1.49,0]} />
        <meshBasicMaterial wireframe color={color} transparent opacity={.35} />
      </mesh>
      <OrbitalBands radii={[1.5,1.65]} color={color} />
    </>
  );
}

const portalFragment = `
  varying vec2 vUv;
  uniform float uTime;
  uniform vec3 uColor;
  void main() {
    vec2 p = vUv * 2. - 1.;
    float r = length(p);
    float angle = atan(p.y,p.x);
    float arcs = pow(.5+.5*sin(angle*12. - r*36. + uTime*1.8), 9.);
    float ring = exp(-abs(r-.77)*17.);
    float haze = exp(-r*r*4.)*.20;
    float streak = arcs * ring * (.45+.55*sin(angle*4.+uTime));
    gl_FragColor = vec4(uColor * (.57 + streak), (ring*.53+streak*.38+haze)*(1.-smoothstep(.87,1.,r)));
  }
`;

function Portal({ color }) {
  const uniforms = useMemo(() => ({ uTime: { value: 0 }, uColor: { value: new Color("#7faaff") } }), []);
  useFrame(({ clock }) => { uniforms.uTime.value = clock.elapsedTime; });
  return (
    <>
      <group rotation-y={.13}>
        <mesh>
          <planeGeometry args={[4.2,4.2]} />
          <shaderMaterial transparent depthWrite={false} blending={AdditiveBlending} side={DoubleSide} uniforms={uniforms}
            vertexShader="varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }" fragmentShader={portalFragment} />
        </mesh>
        <mesh>
          <torusGeometry args={[1.57,.092,12,92]} />
          <Metal color="#264674" />
        </mesh>
        <OrbitalBands radii={[1.57,1.72,1.87]} color={color} vertical />
      </group>
      <group position-y={-1.6}><OrbitalBands radii={[1.58,1.95]} color="#8c6bff" /></group>
    </>
  );
}

function Workstation({ color, variant }) {
  return (
    <group rotation-y={-.17}>
      <Screen position={[0,.28,0]} rotation={[0,0,0]} color={color} variant={variant} />
      <mesh position={[0,-.72,-.035]}>
        <boxGeometry args={[.15,.46,.18]} /><Metal color="#546d93" />
      </mesh>
      <RoundedBox position={[0,-.98,.15]} args={[1.35,.08,.63]} radius={.03} smoothness={2}>
        <Metal color="#2d4167" />
      </RoundedBox>
      <group position={[0,-.96,.85]} rotation-x={-Math.PI/2}>
        <RoundedBox args={[1.55,.43,.08]} radius={.035} smoothness={2}><Metal color="#263a5f" /></RoundedBox>
        {[0,1,2].map((row) => <Bar key={row} position={[0,(row-1)*.095,.05]} size={[1.23,.022,.012]} color={color} opacity={.66} />)}
      </group>
    </group>
  );
}

function Journal({ color }) {
  return (
    <group rotation={[.14,-.2,-.19]}>
      {[-1, 0, 1].map((offset, index) => (
        <group key={offset} scale={.75} position={[offset*.57,offset*.22,index*.34-.27]}>
          <Screen position={[0,0,0]} rotation={[0,offset*-.22,offset*.13]} color={index === 0 ? '#b299ff' : color} variant={index} />
        </group>
      ))}
      <Bar position={[-.93,-.64,.52]} size={[.1,.48,.09]} color="#7edded" />
    </group>
  );
}

function Studio({ color }) {
  return (
    <>
      <group position-y={-.67}><OrbitalBands radii={[.72,1.30,1.64]} color={color} /></group>
      {[0,1,2,3].map((index) => (
        <group key={index} rotation-y={index*Math.PI/2} position-y={Math.sin(index)*.45}>
          <mesh position={[0,0,1.04]} rotation={[.33,.2,.78]}>
            <boxGeometry args={[.52,.52,.52]} />
            <Metal color={index%2 ? '#645aba' : '#345a94'} glow={color} />
          </mesh>
          <Line points={[[0,-.68,0],[0,-.68,1.04],[0,-.29,1.04]]} color={color} lineWidth={1.3} transparent opacity={.46} />
        </group>
      ))}
      <mesh position-y={.4}><icosahedronGeometry args={[.30,1]} /><Metal color="#9a9ddb" glow={color} /></mesh>
    </>
  );
}

export function Artifact({ kind, color, reduced, variant = 0, visualState, onActivate }) {
  const model = useRef(null);
  useFrame(({ clock, pointer }, delta) => {
    if (kind === 'spatial' && visualState) return;
    const rotation = model.current.rotation;
    const speed = 1 - Math.exp(-delta * 3);
    rotation.y += ((reduced ? .24 : .28 + Math.sin(clock.elapsedTime * .39) * .25 + pointer.x * .71) - rotation.y) * speed;
    rotation.x += ((reduced ? .12 : .12 - pointer.y * .27) - rotation.x) * speed;
    model.current.position.y = reduced ? 0 : Math.sin(clock.elapsedTime * .8) * .10;
  });

  const compositions = {
    processor: <Processor color={color} />,
    browser: <><Screen position={[-.38,.12,0]} rotation={[0,-.28,0]} color={color} variant={variant} /><group scale={.64}><Screen position={[1.64,-.67,.87]} rotation={[0,-.5,0]} color={color} variant={variant + 1} /></group></>,
    mobile: <><Screen position={[-.44,.13,.25]} rotation={[.12,-.22,-.14]} color={color} mobile variant={variant} /><Screen position={[.65,-.1,-.22]} rotation={[-.05,.4,.13]} color="#8d73ff" mobile variant={variant + 2} /></>,
    neural: <Neural color={color} activity={visualState?.activity} />,
    design: <>{[-.7,0,.7].map((z,i) => <group key={z} scale={.69}><Screen position={[(i-1)*.83,(i-1)*-.52,z]} rotation={[.16,-.39,.12]} color={i === 1 ? color : '#a68cff'} variant={i} /></group>)}</>,
    cloud: <Cloud color={color} capacity={visualState?.capacity} linked={visualState?.linked} />,
    shield: <Shield color={color} />,
    spatial: <Spatial color={color} visualState={visualState} />,
    core: <Beacon color={color} scale={.52} position={[0,-.7,0]} />,
    portal: <Portal color={color} />,
    journal: <Journal color={color} />,
    workstation: <Workstation color={color} variant={variant} />,
    studio: <Studio color={color} />,
  };

  return <group ref={model} rotation={[.12,.24,0]} onClick={onActivate}>{compositions[kind] ?? compositions.core}</group>;
}

export function Network({ items, active, onSelect, process = false }) {
  const positions = useMemo(() => items.map((_, i) => {
    if (process) return [(i - (items.length - 1) / 2) * .82, Math.sin(i * .74) * .44, Math.cos(i * .92) * .64];
    const angle = (i / items.length) * Math.PI * 2;
    const radius = i % 2 ? 1.73 : 2.15;
    return [Math.cos(angle)*radius, Math.sin(angle)*radius*.62, Math.sin(i * 2.4)*.57];
  }), [items, process]);
  const activeIndex = active ?? 0;
  const line = useMemo(() => process ? positions.flatMap((p, i) => i ? [positions[i-1], p] : [])
    : positions.flatMap((p, i) => [p, positions[(i + 1) % positions.length], p, [0,0,0]]), [positions, process]);
  const marker = useRef(null);
  useFrame(({ clock }) => {
    if (!marker.current) return;
    marker.current.rotation.y = clock.elapsedTime * .61;
    marker.current.rotation.z = clock.elapsedTime * .20;
  });
  const scale = process ? 1 : .7;
  const shapes = [
    ['octahedronGeometry', [.28]],
    ['torusGeometry', [.21, .065, 8, 24]],
    ['boxGeometry', [.37, .37, .37]],
    ['dodecahedronGeometry', [.26]],
    ['tetrahedronGeometry', [.30]],
    ['coneGeometry', [.20, .47, 6]],
    ['icosahedronGeometry', [.25]],
  ];
  return (
    <group rotation={process ? [.22,-.33,.04] : [-.22,.07,-.11]}>
      <Line points={line} segments color={process ? '#31c5f1' : '#5868c6'} lineWidth={1.8} />
      {!process && <mesh><dodecahedronGeometry args={[.43]} /><Metal color="#4166a9" glow="#53c9ff" /></mesh>}
      {positions.map((p, i) => {
        const [Geometry, args] = shapes[i % shapes.length];
        return (
          <group key={items[i].label} position={p} onPointerOver={(e) => { e.stopPropagation(); onSelect(i); }} onClick={(e) => { e.stopPropagation(); onSelect(i); }}>
            <mesh ref={i === activeIndex ? marker : undefined} scale={scale * (i === activeIndex ? 1.38 : 1)}>
              <Geometry args={args} />
              <Metal color={items[i].color} glow={items[i].color} />
            </mesh>
            <mesh visible={false}><sphereGeometry args={[.33,8,6]} /><meshBasicMaterial /></mesh>
          </group>
        );
      })}
      <Line points={process ? [positions[Math.max(0,activeIndex-1)],positions[activeIndex],positions[Math.min(positions.length-1,activeIndex+1)]] : [[0,0,0],positions[activeIndex]]}
        color={items[activeIndex].color} lineWidth={3} />
    </group>
  );
}
