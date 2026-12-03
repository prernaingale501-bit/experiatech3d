import { useEffect, useState } from 'react';
import { demoId, useDemoSession } from './store';
import { Chart, Metrics } from './Shared';

const datasets = {
  'Customer renewal': { left: 'Monthly sessions', right: 'Support requests', weights: [.32, -.73], intercept: .12, positive: 'Likely to renew', negative: 'Needs follow-up', shape: .20, defaults: [28, 3] },
  'Machine inspection': { left: 'Temperature index', right: 'Vibration index', weights: [.33, .74], intercept: -2.1, positive: 'Inspection recommended', negative: 'Within range', shape: .41, defaults: [40, 12] },
  'Shipment delay': { left: 'Distance index', right: 'Handoff count', weights: [.18, .85], intercept: -1.1, positive: 'Delay likely', negative: 'On schedule', shape: .61, defaults: [60, 7] },
};
const aiStart = { dataset: Object.keys(datasets)[0], epochs: 12, rate: .04, series: [], model: null };

export function NeuralLab() {
  const [state, change] = useDemoSession('neural', aiStart);
  const [run, setRun] = useState(null);
  const [prediction, setPrediction] = useState(null);
  const data = datasets[state.dataset];

  useEffect(() => {
    if (!run) return;
    let epoch = 0;
    const timer = window.setInterval(() => {
      epoch++;
      const value = Number((.26 + run.shape * Math.exp(-epoch * run.rate * 2.7) + .06 * Math.exp(-epoch / 6)).toFixed(3));
      const complete = epoch === run.epochs;
      change(({ series }) => ({ series: [...series, { label: String(epoch), value }], model: complete ? { quality: 1 - value, rate: run.rate, dataset: run.dataset } : null }));
      if (complete) {
        window.clearInterval(timer);
        setRun(null);
      }
    }, 125);
    return () => window.clearInterval(timer);
  }, [run]);

  function train(event) {
    event.preventDefault();
    setPrediction(null);
    change({ series: [], model: null });
    setRun({ dataset: state.dataset, epochs: state.epochs, rate: state.rate, shape: data.shape });
  }

  function predict(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const strength = .65 + state.model.quality + state.model.rate;
    const score = (Number(form.get('left')) / 10 * data.weights[0] + Number(form.get('right')) / 10 * data.weights[1] + data.intercept) * strength;
    const probability = 1 / (1 + Math.exp(-score));
    setPrediction({ label: probability >= .5 ? data.positive : data.negative, probability });
  }

  return <div className="demo-stack">
    <form className="demo-panel" onSubmit={train}>
      <h2>Training controls</h2><p>Simulation with synthetic data. The chart shows generated validation loss.</p>
      <div className="demo-fields">
        <label>Dataset<select disabled={!!run} value={state.dataset} onChange={(event) => { change({ dataset: event.target.value, model: null, series: [] }); setPrediction(null); }}>{Object.keys(datasets).map((name) => <option key={name}>{name}</option>)}</select></label>
        <label>Epochs<input required type="number" min="4" max="30" disabled={!!run} value={state.epochs} onChange={(e) => change({ epochs: e.target.value === '' ? '' : Number(e.target.value) })} /></label>
        <label>Learning rate<input required type="number" step=".01" min=".01" max=".2" disabled={!!run} value={state.rate} onChange={(e) => change({ rate: e.target.value === '' ? '' : Number(e.target.value) })} /></label>
      </div>
      <button className="demo-primary" disabled={!!run} type="submit">{run ? 'Training in progress' : 'Train simulated model'}</button>
      <p role="status">{run ? `Epoch ${state.series.length} of ${run.epochs}` : state.model ? 'Training complete. Test a prediction below.' : 'Ready to train.'}</p>
      <Chart name="Validation loss" data={state.series} />
    </form>
    <form className="demo-panel" key={state.dataset} onSubmit={predict}>
      <h2>Prediction sandbox</h2>
      <div className="demo-fields">
        <label>{data.left}<input name="left" type="number" min="0" max="100" required defaultValue={data.defaults[0]} /></label>
        <label>{data.right}<input name="right" type="number" min="0" max="100" required defaultValue={data.defaults[1]} /></label>
      </div>
      <button type="submit" disabled={!state.model || !!run} className="demo-primary">Test prediction</button>
      {prediction && <p role="status"><strong>{prediction.label}</strong> · {(prediction.probability * 100).toFixed(1)}% simulated positive-class score</p>}
    </form>
  </div>;
}

const replay = {
  'Unusual access burst': [18, 31, 62, 84, 76, 51, 38],
  'Unexpected traffic spike': [23, 27, 48, 86, 99, 79, 61],
  'Endpoint policy violation': [25, 39, 46, 52, 79, 67, 43],
};
const securityStart = { scenario: Object.keys(replay)[0], protected: true, events: [], traffic: [] };

export function SecurityRoom() {
  const [state, change] = useDemoSession('security', securityStart);
  function simulate() {
    const samples = replay[state.scenario];
    change(({ events, scenario, protected: protectedMode }) => ({
      traffic: samples.map((value, index) => ({ label: `T+${index * 5}s`, value: protectedMode ? Math.round(value * .64) : value })),
      events: [{ id: demoId(), name: scenario, disposition: protectedMode ? 'Policy enforced' : 'Review required', acknowledged: false }, ...events].slice(0, 10),
    }));
  }
  return <div className="demo-stack">
    <section className="demo-panel">
      <h2>Defensive monitoring console</h2><p>Replay prerecorded sample telemetry and compare how a simulated policy changes the outcome.</p>
      <div className="demo-fields">
        <label>Incident replay<select value={state.scenario} onChange={(event) => change({ scenario: event.target.value })}>{Object.keys(replay).map((name) => <option key={name}>{name}</option>)}</select></label>
        <label>Firewall policy<select value={state.protected ? 'enforce' : 'monitor'} onChange={(event) => change({ protected: event.target.value === 'enforce' })}><option value="enforce">Enforce</option><option value="monitor">Monitor only</option></select></label>
      </div>
      <button type="button" className="demo-primary" onClick={simulate}>Replay sample incident</button>
      <Metrics items={[[ 'Open alerts', state.events.filter((item) => !item.acknowledged).length], ['Policy enforced', state.events.filter((item) => item.disposition === 'Policy enforced').length], ['Peak traffic', state.traffic.length ? `${Math.max(...state.traffic.map(({ value }) => value))} req/s` : '—']]} />
      <Chart data={state.traffic} name="Observed traffic" unit=" req/s" />
    </section>
    <section className="demo-panel"><h2>Alert queue</h2>
      {!state.events.length && <p>No alerts yet.</p>}
      {state.events.map((item) => <div className="demo-row" key={item.id}><div><strong>{item.name}</strong><p>{item.disposition}</p></div>
        <button type="button" disabled={item.acknowledged} onClick={() => change(({ events }) => ({ events: events.map((event) => event.id === item.id ? { ...event, acknowledged: true } : event) }))}>{item.acknowledged ? 'Acknowledged' : 'Acknowledge'}</button>
      </div>)}
    </section>
  </div>;
}

const cloudStart = { servers: [{ id: 'atlas', name: 'atlas-edge', region: 'Mumbai', size: '2 vCPU', linked: false, app: null }], active: 'atlas', message: '' };
const regions = ['Mumbai', 'Frankfurt', 'Virginia'];

export function CloudLab() {
  const [state, change] = useDemoSession('cloud', cloudStart);
  const active = state.servers.find((item) => item.id === state.active);
  const modify = (values, message) => change(({ servers }) => ({ servers: servers.map((item) => item.id === active.id ? { ...item, ...values } : item), message }));
  const points = active.app ? [28, 33, 39, 29, 47, 35, 31].map((value, index) => ({ label: `T+${index * 10}s`, value: Math.round(value * (active.size === '4 vCPU' ? .62 : 1) + (active.app === 'Analytics worker' ? 16 : 0)) })) : [];
  function createServer(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = form.get('name').trim();
    if (!name) return;
    if (state.servers.some((item) => item.name.toLowerCase() === name.toLowerCase())) {
      change({ message: 'A server with that name already exists.' });
      return;
    }
    const node = { id: demoId(), name, region: form.get('region'), size: form.get('size'), linked: false, app: null };
    change(({ servers }) => ({ servers: [...servers, node], active: node.id, message: `Created ${name}.` }));
    event.currentTarget.reset();
  }
  return <div className="demo-stack">
    <form className="demo-panel" onSubmit={createServer}>
      <h2>Provision a server</h2><p>Resources and deployments are simulated locally.</p>
      <div className="demo-fields">
        <label>Server name<input name="name" required maxLength={32} pattern={'.*\\S.*'} placeholder="checkout-edge" /></label>
        <label>Region<select name="region">{regions.map((item) => <option key={item}>{item}</option>)}</select></label>
        <label>Instance size<select name="size"><option>2 vCPU</option><option>4 vCPU</option></select></label>
      </div>
      <button className="demo-primary" type="submit">Create server</button>
    </form>
    <div className="demo-panel">
      <label>Inspect server<select value={active.id} onChange={(event) => change({ active: event.target.value, message: '' })}>{state.servers.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}</select></label>
      <Metrics items={[[ 'Region', active.region], ['Capacity', active.size], ['Private network', active.linked ? 'Connected' : 'Detached'], ['Deployment', active.app ?? 'None']]} />
      <button type="button" onClick={() => modify({ linked: !active.linked, ...(!active.linked ? {} : { app: null }) }, active.linked ? 'Network detached and deployment stopped.' : 'Private network connected.')}>{active.linked ? 'Disconnect private network' : 'Connect private network'}</button>
      <form className="demo-fields" onSubmit={(event) => { event.preventDefault(); const app = new FormData(event.currentTarget).get('app'); modify({ app }, `${app} deployed to ${active.name}.`); }}>
        <label>Sample application<select name="app"><option>Inventory API</option><option>Analytics worker</option></select></label>
        <button disabled={!active.linked} type="submit" className="demo-primary">Deploy application</button>
      </form>
      <p role="status">{state.message || (!active.linked ? 'Connect the private network before deploying.' : 'Ready for deployment.')}</p>
      <Chart data={points} name="Simulated CPU use" unit="%" />
    </div>
  </div>;
}
