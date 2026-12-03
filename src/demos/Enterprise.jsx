import { useState } from 'react';
import { demoId, useDemoSession } from './store';
import { Chart, Metrics, Tabs } from './Shared';

const views = ['Projects', 'CRM', 'Records', 'Reports'];
const stages = ['Planned', 'In progress', 'Complete'];
const seed = {
  Projects: [{ id: 'P-103', name: 'Warehouse inventory rollout', owner: 'Priya Shah', status: 'In progress' }, { id: 'P-104', name: 'Billing reconciliation', owner: 'Noah Morgan', status: 'Complete' }],
  CRM: [{ id: 'C-201', name: 'Juniper Logistics', owner: 'Jamie Cruz', status: 'Qualified' }, { id: 'C-202', name: 'Northwind Foods', owner: 'Priya Shah', status: 'New' }],
  Records: [{ id: 'R-301', name: 'Vendor onboarding policy', owner: 'Operations', status: 'Approved' }, { id: 'R-302', name: 'Q3 purchase register', owner: 'Finance', status: 'Draft' }],
};
const initial = { view: 'Projects', data: seed };
const statuses = { Projects: stages, CRM: ['New', 'Qualified', 'Won'], Records: ['Draft', 'In review', 'Approved'] };
const singular = { Projects: 'project', CRM: 'account', Records: 'record' };

export default function Enterprise() {
  const [state, change] = useDemoSession('enterprise', initial);
  const [query, setQuery] = useState('');
  const [editing, setEditing] = useState(null);
  const [notice, setNotice] = useState('');
  const { view, data } = state;
  const records = (data[view] ?? []).filter((entry) =>
    `${entry.name} ${entry.owner} ${entry.id}`.toLowerCase().includes(query.trim().toLowerCase()));
  const report = Object.entries(data).map(([label, items]) => ({ label, value: items.length }));

  function save(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = form.get('name').trim();
    const owner = form.get('owner').trim();
    if (!name || !owner) return;
    const row = { id: editing.id ?? `${view[0]}-${demoId().slice(0, 8)}`, name, owner, status: form.get('status') };
    change(({ data }) => ({ data: { ...data, [view]: editing.id ? data[view].map((item) => item.id === row.id ? row : item) : [...data[view], row] } }));
    setNotice(`Saved ${name}.`);
    setEditing(null);
  }

  return <div className="enterprise-device">
    <div className="device-chrome">Meridian Operations / workspace</div>
    <Tabs label="Enterprise workspace" values={views} active={view} onChange={(value) => { change({ view: value }); setEditing(null); setQuery(''); setNotice(''); }} />
    {view === 'Reports' ? <div className="demo-panel">
      <h2>Operations report</h2>
      <Metrics items={report.map(({ label, value }) => [label, value]).concat([['Projects complete', data.Projects.filter((item) => item.status === 'Complete').length]])} />
      <Chart data={report} name="Records" />
    </div> : <>
      <div className="demo-row">
        <label>Search {view.toLowerCase()}<input type="search" value={query} onChange={(e) => setQuery(e.target.value)} /></label>
        <button type="button" className="demo-primary" onClick={() => setEditing({})}>New {singular[view]}</button>
      </div>
      {!!notice && <p role="status">{notice}</p>}
      {editing && <form className="demo-panel" key={editing.id ?? 'new'} onSubmit={save}>
        <h2>{editing.id ? 'Edit' : 'New'} {singular[view]}</h2>
        <div className="demo-fields">
          <label>Name<input name="name" required pattern={'.*\\S.*'} defaultValue={editing.name} /></label>
          <label>Owner<input name="owner" required pattern={'.*\\S.*'} defaultValue={editing.owner} /></label>
          <label>Status<select name="status" defaultValue={editing.status}>{statuses[view].map((status) => <option key={status}>{status}</option>)}</select></label>
        </div>
        <div className="demo-actions"><button type="submit" className="demo-primary">Save {singular[view]}</button><button type="button" onClick={() => setEditing(null)}>Cancel</button></div>
      </form>}
      <div className="demo-table" tabIndex={0} aria-label={`${view} table`}>
        <table><thead><tr><th>Name</th><th>Owner</th><th>Status</th><th>Action</th></tr></thead><tbody>
          {records.map((item) => <tr key={item.id}><th scope="row">{item.name}</th><td>{item.owner}</td><td>{item.status}</td>
            <td><button type="button" onClick={() => setEditing(item)} aria-label={`Edit ${item.name}`}>Edit</button></td></tr>)}
        </tbody></table>
      </div>
      {!records.length && <p role="status">No records match this search.</p>}
    </>}
  </div>;
}
