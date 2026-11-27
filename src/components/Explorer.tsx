import { useState } from 'react';
import { roles, features, workflows, components, labels, siteLink } from '../lib/catalog';

type Mode = 'features' | 'workflows' | 'architecture' | 'technology';
export default function Explorer({ mode }: { mode: Mode }) {
  const [role, setRole] = useState('all');
  const [group, setGroup] = useState('all');
  const [selected, setSelected] = useState(components[0].id);
  const [query, setQuery] = useState('');
  const [realization,setRealization] = useState('all');
  const matched = (text: string) => text.toLowerCase().includes(query.trim().toLowerCase());
  const cite = (ids: string[]) => <p className="cl-cite">Evidence: <a href={siteLink('references/#source-ledger')}>{ids.join(' · ')}</a></p>;
  if (mode === 'architecture') {
    const c = components.find(c => c.id === selected) ?? components[0];
    return <section className="cl-panel" aria-label="Architecture explorer">
      <p>Choose a component to inspect its responsibilities and logical relationships.</p>
      <div className="cl-graph">{components.map(x => <button key={x.id} aria-pressed={selected === x.id} onClick={() => setSelected(x.id)}>{x.title}</button>)}</div>
      <article className="cl-record" aria-live="polite"><h3>{c.title}</h3><p>{c.description}</p><p><strong>Technology:</strong> {c.technology}</p><p><strong>Logical relationships:</strong> {c.connections.map(id => components.find(x => x.id === id)?.title).join(', ') || 'No further outbound relationship shown in this view.'}</p>{cite(c.sources)}</article>
    </section>;
  }
  if (mode === 'technology') return <section className="cl-panel" aria-label="Technology finder"><label htmlFor="tech-query">Find technology or component</label><input id="tech-query" value={query} onChange={e => setQuery(e.target.value)} placeholder="e.g. PostgreSQL" /><p role="status">{components.filter(c => matched(c.technology+' '+c.title)).length} matches</p>{components.filter(c => matched(c.technology+' '+c.title)).map(c => <article className="cl-record" key={c.id}><h3>{c.title}</h3><span className="cl-chip">{c.technology}</span><p>{c.description}</p>{cite(c.sources)}</article>)}</section>;
  const roleMatches = roles.filter(r => (group === 'all' || r.group === group) && (role === 'all' || r.id === role));
  const show = (ids: string[]) => (role === 'all' && group === 'all') || ids.some(id => roleMatches.some(r => r.id === id));
  return <section className="cl-panel" aria-label={mode === 'features' ? 'Role and feature explorer' : 'Workflow explorer'}>
    <div className="cl-controls not-content">
      <div><label htmlFor="group">Audience group</label><select id="group" value={group} onChange={e => {setGroup(e.target.value);setRole('all');}}><option value="all">All groups</option>{[...new Set(roles.map(r=>r.group))].map(g => <option key={g}>{g}</option>)}</select></div>
      <div><label htmlFor="role">Role</label><select id="role" value={role} onChange={e => setRole(e.target.value)}><option value="all">All roles</option>{roles.filter(r=>group==='all'||r.group===group).map(r=><option value={r.id} key={r.id}>{r.title}</option>)}</select></div>
    </div>
    {mode === 'features' ? <><h3>Roles</h3><p role="status">{roleMatches.length} roles in view</p>{roleMatches.map(r=><article className="cl-record" key={r.id}><h4>{r.title}</h4><span className="cl-chip">{r.group}</span><p>{r.description}</p><p><strong>Boundary:</strong> {r.boundary}</p></article>)}<h3>Features</h3><label htmlFor="feature-status">Implementation status</label><select id="feature-status" value={realization} onChange={e=>setRealization(e.target.value)}><option value="all">All statuses</option>{[...new Set(features.map(f=>f.realization))].map(s=><option key={s}>{s}</option>)}</select><p role="status">{features.filter(f=>show(f.roles)&&(realization==='all'||f.realization===realization)).length} features in view</p>{features.filter(f=>show(f.roles)&&(realization==='all'||f.realization===realization)).map(f=><article className="cl-record" key={f.id}><h4>{f.title}</h4><span className="cl-chip">{f.realization}</span><p>{f.description}</p><p><strong>Design:</strong> {f.design} · <strong>Evidence:</strong> {f.evidence}</p><p><a href={siteLink('use/#'+f.workflow)}>Usage workflow</a> · <a href={siteLink('validate/')}>Validation guide</a></p>{cite(f.sources)}</article>)}</> : <><p role="status">{workflows.filter(w=>show(w.roles)).length} workflows in view</p>{workflows.filter(w=>show(w.roles)).map(w=><article className="cl-record" key={w.id} id={w.id}><h3>{w.title}</h3><p>{labels(w.roles)}</p><ol>{w.steps.map((s,i)=><li key={i}><strong>{s.actor}:</strong> {s.action}<p><strong>Observe:</strong> {s.expected}</p></li>)}</ol>{cite(w.sources)}</article>)}</>}
  </section>;
}
