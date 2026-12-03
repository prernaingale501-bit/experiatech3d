import React, { Component, lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { m } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowDown, ChevronLeft, ChevronRight, Minus, Plus, RotateCcw } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Scene = lazy(() => import('./Scene'));
export const serviceKinds = {
  'software-development': 'processor',
  'web-development': 'browser',
  'mobile-app-development': 'mobile',
  'ai-machine-learning': 'neural',
  'ui-ux-design': 'design',
  'cloud-devops': 'cloud',
  cybersecurity: 'shield',
  'digital-transformation': 'city',
  'emerging-technologies': 'spatial',
};

let webglAvailable;

function supportsWebGL() {
  if (webglAvailable !== undefined) return webglAvailable;
  try {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 1;
    const context = canvas.getContext('webgl2');
    webglAvailable = Boolean(context);
    context?.getExtension('WEBGL_lose_context')?.loseContext();
  } catch {
    webglAvailable = false;
  }
  return webglAvailable;
}

class SceneBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onFailure(false); }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function ViewportQuality({ onDecline }) {
  useEffect(() => {
    const query = window.matchMedia('(max-width: 760px), (pointer: coarse)');
    const update = () => onDecline(query.matches || (navigator.hardwareConcurrency ?? 8) <= 4 || navigator.connection?.saveData === true);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, [onDecline]);
  return null;
}

export function SceneView({ kind, reduced, className = '', cursor, progress, items, active, onSelect, onActivate, color, variant, visualState, flight, compact = false }) {
  const host = useRef(null);
  const sceneProgress = useRef(0);
  const [visible, setVisible] = useState(false);
  const [near, setNear] = useState(false);
  const [ready, setReady] = useState(false);
  const [canRender, setCanRender] = useState(false);
  const [simple, setSimple] = useState(true);
  const [lowerQuality, setLowerQuality] = useState(false);
  const hero = kind === 'hero';

  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      setNear(true);
      setVisible(true);
      return;
    }
    const element = host.current;
    const preload = new IntersectionObserver(([entry]) => setNear(entry.isIntersecting), { rootMargin: '120px' });
    const render = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    preload.observe(element);
    render.observe(element);
    return () => { preload.disconnect(); render.disconnect(); };
  }, []);

  useEffect(() => {
    if (!near || reduced) {
      setReady(false);
      return;
    }
    setCanRender(supportsWebGL());
  }, [near, reduced]);

  useEffect(() => {
    if (reduced || compact || progress || !near) return;
    const trigger = ScrollTrigger.create({
      trigger: host.current,
      start: 'top bottom',
      end: 'bottom top',
      onUpdate: ({ progress }) => { sceneProgress.current = progress; },
    });
    sceneProgress.current = trigger.progress;
    return () => trigger.kill();
  }, [reduced, compact, progress, near]);

  const onReady = useCallback((available, decline = false) => {
    setReady(available);
    if (decline) setLowerQuality(true);
  }, []);

  return (
    <div ref={host} className={`scene-view scene-${kind} ${className}`} style={{ '--scene-accent': color }} aria-hidden="true">
      <div className="scene-fallback"><div className="scene-fallback-object"><i /><i /><i /><i /></div></div>
      <ViewportQuality onDecline={setSimple} />
      {near && !reduced && canRender && (
        <div className={`scene-render ${ready ? 'is-ready' : ''}`}>
          <SceneBoundary onFailure={onReady}>
            <Suspense fallback={hero ? <div className="scene-loading"><i />Rendering world</div> : null}>
              <Scene {...{ kind, reduced, cursor, items, active, onSelect, onActivate, color, variant, visualState, flight, visible, compact }} progress={progress ?? sceneProgress}
                simple={simple || lowerQuality || compact} ready={onReady} />
            </Suspense>
          </SceneBoundary>
        </div>
      )}
    </div>
  );
}

export function Hero({ reduced, services }) {
  const { hash } = useLocation();
  const navigate = useNavigate();
  const [exploring, setExploring] = useState(hash === '#digital-city');
  const [active, setActive] = useState(0);
  const [destination, setDestination] = useState(null);
  const section = useRef(null);
  const progress = useRef(0);
  const cursor = useRef({ x: 0, y: 0 });
  const flight = useRef({ district: null, angle: 0, tilt: 0, zoom: 1 });
  const drag = useRef(null);
  const items = React.useMemo(() => services.map(({ title, accent }) => ({ label: title, color: accent })), [services]);
  const service = services[active];

  useEffect(() => {
    if (reduced || exploring) return;
    const trigger = ScrollTrigger.create({
      trigger: section.current,
      start: 'top top',
      end: 'bottom top',
      onUpdate: ({ progress: value }) => { progress.current = value; },
    });
    return () => trigger.kill();
  }, [reduced, exploring]);

  function steer(change) {
    Object.assign(flight.current, change);
  }

  function focusDistrict(index) {
    setActive(index);
    setDestination(index);
    steer({ district: index, angle: 0, tilt: 0, zoom: 1 });
  }

  function launch(index) {
    if (drag.current?.moved) return;
    navigate(`/services/${services[index].slug}/demo`, { state: { from: 'city' } });
  }

  function move(event) {
    if (reduced) return;
    const rect = event.currentTarget.getBoundingClientRect();
    cursor.current = { x: (event.clientX - rect.left) / rect.width * 2 - 1, y: 1 - (event.clientY - rect.top) / rect.height * 2 };
    if (!exploring || !drag.current || drag.current.id !== event.pointerId) return;
    const { x, y, angle, tilt } = drag.current;
    const dx = event.clientX - x;
    const dy = event.clientY - y;
    if (Math.hypot(dx, dy) < 6 && !drag.current.moved) return;
    drag.current.moved = true;
    steer({ angle: angle - dx * .007, tilt: Math.max(-.35, Math.min(.57, tilt + dy * .004)) });
  }

  return (
    <section id="digital-city" className={`world-hero spatial-hero ${exploring ? 'city-flight-active' : ''}`} ref={section}>
      <div className="hero-visual"
        onPointerDown={(event) => {
          if (!exploring || reduced || event.button !== 0) return;
          drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY, angle: flight.current.angle, tilt: flight.current.tilt, moved: false };
        }}
        onPointerMove={move}
        onPointerUp={() => { if (drag.current) drag.current.id = null; }}
        onPointerCancel={() => { drag.current = null; }}
        onPointerLeave={() => { cursor.current = { x: 0, y: 0 }; if (drag.current) drag.current.id = null; }}>
        <SceneView kind="hero" {...{ reduced, cursor, progress, items, active, flight }} onSelect={setActive} onActivate={launch} />
      </div>
      {!exploring && <m.div className="hero-content" initial={reduced ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduced ? 0 : .45 }}>
        <p className="world-kicker">Aetheris Dynamics</p>
        <h1>WE BUILD THE TECHNOLOGY<br className="hero-desktop-break" /> THAT BUILDS <em>TOMORROW.</em></h1>
        <p className="hero-description">Transforming ambitious ideas into intelligent digital experiences through software engineering, AI, mobile applications, and next-generation technology.</p>
        <div className="hero-actions">
          <button className="world-button world-button-primary" type="button" onClick={() => {
            steer({ district: null, angle: -.42, tilt: .12, zoom: 1 });
            setExploring(true);
            section.current.scrollIntoView({ block: 'start', behavior: reduced ? 'instant' : 'smooth' });
            window.requestAnimationFrame(() => section.current?.querySelector('.city-pilot select')?.focus({ preventScroll: true }));
          }}>Explore Our Digital World</button>
          <Link className="world-button world-button-secondary" to="/contact">Start Your Project</Link>
        </div>
      </m.div>}
      {exploring && <div className="city-pilot">
        <div className="city-pilot-tools">
          <label>Fly to a district
            <select value={destination ?? ''} onChange={(event) => {
              if (event.target.value === '') { steer({ district: null, angle: 0, tilt: 0, zoom: 1 }); setActive(0); setDestination(null); return; }
              focusDistrict(Number(event.target.value));
            }}>
              <option value="">City overview</option>
              {services.map(({ id, title }, index) => <option key={id} value={index}>{title}</option>)}
            </select>
          </label>
          {!reduced && <div className="city-camera-controls" aria-label="Camera controls">
            <button type="button" aria-label="Orbit left" onClick={() => steer({ angle: flight.current.angle - .48 })}><ChevronLeft size={19} /></button>
            <button type="button" aria-label="Orbit right" onClick={() => steer({ angle: flight.current.angle + .48 })}><ChevronRight size={19} /></button>
            <button type="button" aria-label="Zoom in" onClick={() => steer({ zoom: Math.max(.58, flight.current.zoom - .16) })}><Plus size={17} /></button>
            <button type="button" aria-label="Zoom out" onClick={() => steer({ zoom: Math.min(1.6, flight.current.zoom + .16) })}><Minus size={17} /></button>
            <button type="button" aria-label="Reset camera" onClick={() => steer({ angle: 0, tilt: 0, zoom: 1 })}><RotateCcw size={16} /></button>
          </div>}
        </div>
        <div className="city-pilot-district">
          <h2>{service.title}</h2>
          <Link className="world-button world-button-primary" to={`/services/${service.slug}/demo`} state={{ from: 'city' }}>Enter Demo</Link>
          <button type="button" className="world-button world-button-secondary" onClick={() => {
            steer({ district: null, angle: 0, tilt: 0, zoom: 1 });
            setDestination(null);
            setExploring(false);
            window.requestAnimationFrame(() => section.current?.querySelector('.hero-actions button')?.focus({ preventScroll: true }));
          }}>Exit City</button>
        </div>
      </div>}
      {!exploring && <a className="spatial-scroll" href="#company-overview"><ArrowDown size={16} /> Company overview</a>}
    </section>
  );
}

export function CityExplorer({ services, reduced }) {
  const [active, setActive] = useState(0);
  const service = services[active];
  const items = React.useMemo(() => services.map((item) => ({ label: item.title, color: item.accent })), [services]);
  const navigate = useNavigate();

  return (
    <section id="digital-city" className="world-section city-section">
      <div className="world-section-heading">
        <div><p className="world-kicker">Our service ecosystem</p><h2>Explore Aetheris City.</h2></div>
        <p>Nine engineering practices. Select a district to see what we build there.</p>
      </div>
      <div className="city-interface">
        <SceneView kind="city" {...{ reduced, items, active }} onSelect={setActive} onActivate={(index) => navigate(`/services/${services[index].slug}/demo`, { state: { from: 'city' } })} />
        <div className="city-selection">
          <p className="world-kicker">Selected district</p>
          <h3>{service.title}</h3>
          <p>{service.description}</p>
          <div className="flex flex-wrap gap-2">
            <Link className="world-button world-button-primary" to={`/services/${service.slug}/demo`} state={{ from: 'city' }}>Launch Demo</Link>
            <Link className="world-button world-button-secondary" to={`/services/${service.slug}`}>Explore Service</Link>
          </div>
        </div>
      </div>
      <div className="world-options" aria-label="Service districts">
        {services.map((item, index) => <button key={item.id} type="button" aria-pressed={index === active} onClick={() => setActive(index)}>{item.shortTitle}</button>)}
      </div>
    </section>
  );
}

export function InteractiveNetwork({ items, kind, reduced }) {
  const [active, setActive] = useState(0);
  const item = items[active];
  return (
    <div className="world-interactive">
      <SceneView {...{ kind, items, active, reduced }} onSelect={setActive} />
      <div className="world-network-details">
        <p className="world-kicker">{item.category}</p>
        <h3>{item.label}</h3>
        <p>{item.description}</p>
      </div>
      <div className="world-options" aria-label={kind === 'process' ? 'Delivery stages' : 'Technologies'}>
        {items.map((entry, index) => <button key={entry.label} type="button" aria-pressed={index === active} onClick={() => setActive(index)}>{entry.label}</button>)}
      </div>
    </div>
  );
}

export function ProjectGallery({ projects, getVisual, reduced }) {
  const [selected, setSelected] = useState(0);
  const index = selected % Math.max(projects.length, 1);
  const project = projects[index];
  if (!project) return null;
  const change = (by) => setSelected((index + by + projects.length) % projects.length);
  return (
    <div className="world-interactive project-gallery">
      <SceneView kind={getVisual(project)} color={project.accent} variant={index} reduced={reduced} />
      <m.div key={project.id} className="world-network-details" initial={reduced ? false : { opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: reduced ? 0 : .27 }}>
        <p className="world-kicker">{project.badge}</p>
        <h3>{project.title}</h3>
        <p>{project.tagline}</p>
        <Link className="world-button world-button-secondary" to={`/portfolio/${project.id}`}>View Case Study</Link>
      </m.div>
      {projects.length > 1 && <div className="gallery-controls">
        <button type="button" aria-label="Previous project" onClick={() => change(-1)}><ChevronLeft size={19} /></button>
        <span aria-live="polite">{index + 1} / {projects.length}</span>
        <button type="button" aria-label="Next project" onClick={() => change(1)}><ChevronRight size={19} /></button>
      </div>}
    </div>
  );
}

export function CursorAccent({ reduced }) {
  const element = useRef(null);
  useEffect(() => {
    if (reduced || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const moveX = gsap.quickTo(element.current, 'x', { duration: .26, ease: 'power3.out' });
    const moveY = gsap.quickTo(element.current, 'y', { duration: .26, ease: 'power3.out' });
    const move = (event) => {
      if (event.pointerType !== 'mouse') return;
      const action = event.target.closest('a, button, [role="button"]');
      const rect = action?.getBoundingClientRect();
      moveX(rect ? event.clientX * .85 + (rect.x + rect.width / 2) * .15 : event.clientX);
      moveY(rect ? event.clientY * .85 + (rect.y + rect.height / 2) * .15 : event.clientY);
      element.current.dataset.active = action ? 'true' : 'false';
      element.current.dataset.visible = 'true';
    };
    const hide = () => { element.current.dataset.visible = 'false'; };
    window.addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', hide);
    return () => {
      window.removeEventListener('pointermove', move);
      document.documentElement.removeEventListener('pointerleave', hide);
      hide();
      moveX.tween.kill();
      moveY.tween.kill();
    };
  }, [reduced]);
  return <div className="cursor-accent" ref={element} aria-hidden="true"><i /></div>;
}
