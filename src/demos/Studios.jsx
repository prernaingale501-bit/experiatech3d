import { useState } from 'react';
import { useDemoSession } from './store';
import { Metrics, Tabs } from './Shared';

const studioStart = { layout: 'Split', color: '#805bf5', type: 'Modern', viewport: 'Desktop', title: 'Make space for better work.' };

export function DesignStudio() {
  const [state, change] = useDemoSession('studio', studioStart);
  const [published, setPublished] = useState(null);
  return <div className="demo-stack">
    <form className="demo-panel" onSubmit={(event) => { event.preventDefault(); setPublished({ ...state }); }}>
      <h2>Design controls</h2>
      <div className="demo-fields">
        <label>Layout<select value={state.layout} onChange={(event) => change({ layout: event.target.value })}><option>Split</option><option>Stacked</option></select></label>
        <label>Accent color<input type="color" value={state.color} onChange={(event) => change({ color: event.target.value })} /></label>
        <label>Typography<select value={state.type} onChange={(event) => change({ type: event.target.value })}><option>Modern</option><option>Editorial</option><option>Monospace</option></select></label>
      </div>
      <label>Headline<input type="text" value={state.title} required maxLength={90} onChange={(event) => change({ title: event.target.value })} /></label>
      <div className="demo-actions">
        <button className="demo-primary" type="submit">Save preview</button>
        <button type="button" onClick={() => { change(published ?? studioStart); }}>Restore {published ? 'saved preview' : 'defaults'}</button>
      </div>
      {published && Object.keys(published).every((key) => published[key] === state[key]) && <p role="status">Preview saved for this visit.</p>}
    </form>
    <section className="demo-panel">
      <h2>Responsive preview</h2>
      <Tabs label="Preview device" values={['Desktop','Tablet','Phone']} active={state.viewport} onChange={(viewport) => change({ viewport })} />
      <div className={`studio-preview studio-${state.viewport.toLowerCase()}`} style={{ '--preview-accent': state.color, fontFamily: { Modern: 'system-ui', Editorial: 'Georgia, serif', Monospace: 'monospace' }[state.type] }}>
        <div className={`studio-canvas studio-${state.layout.toLowerCase()}`}><div><p className="demo-caption">Common Ground Studio</p><h3>{state.title || 'Your headline'}</h3><p>Flexible workspaces for independent teams.</p></div><div aria-hidden="true" className="studio-color-block" /></div>
      </div>
    </section>
  </div>;
}

const workflows = [
  { id:'orders', label:'Order entry', hours: 26, target: 12 },
  { id:'stock', label:'Inventory reconciliation', hours: 38, target: 15 },
  { id:'vendor', label:'Supplier onboarding', hours: 20, target: 9 },
];
const transformationStart = { active: ['orders'], weeks: 6 };

export function TransformationPlanner() {
  const [state, change] = useDemoSession('transformation', transformationStart);
  const [plan, setPlan] = useState(null);
  const selected = workflows.filter(({ id }) => state.active.includes(id));
  const saved = selected.reduce((total, item) => total + item.hours - item.target, 0);
  return <div className="demo-stack">
    <form className="demo-panel" onSubmit={(event) => { event.preventDefault(); setPlan({ labels: selected.map((item) => item.label), saved, weeks: state.weeks }); }}>
      <h2>Build a rollout plan</h2><p>Estimate the impact of modernizing workflows at a sample distributor.</p>
      <fieldset><legend>Workflows to modernize</legend>{workflows.map((item) => <label className="demo-checkbox" key={item.id}><input type="checkbox" checked={state.active.includes(item.id)} onChange={(event) => { const checked = event.target.checked; change(({ active }) => ({ active: checked ? [...active, item.id] : active.filter((id) => id !== item.id) })); setPlan(null); }} />{item.label} · {item.hours} hours/week today</label>)}</fieldset>
      <label>Rollout length (weeks)<input min="2" max="16" required type="number" value={state.weeks} onChange={(event) => { change({ weeks: event.target.value }); setPlan(null); }} /></label>
      <Metrics items={[[ 'Workflows selected', selected.length], ['Estimated weekly hours saved', saved]]} />
      <button className="demo-primary" type="submit" disabled={!selected.length}>Generate rollout plan</button>
    </form>
    {plan && <section className="demo-panel" aria-live="polite"><h2>Sample rollout</h2><p>{plan.weeks} weeks · {plan.saved} estimated hours saved per week after rollout</p><ol>{plan.labels.map((label, index) => <li key={label}>Phase {index + 1} · Pilot and migrate {label}</li>)}</ol></section>}
  </div>;
}

export const spatialStart = { shape: 'Torus', color: '#63dfff', size: 100, rotation: 0, guides: true };

export function SpatialStudio() {
  const [state, change] = useDemoSession('spatial', spatialStart);
  return <div className="demo-panel">
    <h2>Spatial object controls</h2><p>Adjust the model in the 3D viewport. The settings also describe the object when WebGL is unavailable.</p>
    <div className="demo-fields">
      <label>Geometry<select value={state.shape} onChange={(event) => change({ shape: event.target.value })}><option>Torus</option><option>Crystal</option><option>Cube</option></select></label>
      <label>Material color<input type="color" value={state.color} onChange={(event) => change({ color: event.target.value })} /></label>
      <label>Scale · {state.size}%<input type="range" min="50" max="145" value={state.size} onChange={(event) => change({ size: Number(event.target.value) })} /></label>
      <label>Rotation · {state.rotation}°<input type="range" min="0" max="360" value={state.rotation} onChange={(event) => change({ rotation: Number(event.target.value) })} /></label>
    </div>
    <label className="demo-checkbox"><input type="checkbox" checked={state.guides} onChange={(event) => change({ guides: event.target.checked })} /> Show stage guides</label>
    <button type="button" onClick={() => change(spatialStart)}>Reset object</button>
  </div>;
}
