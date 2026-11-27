import { useState, useEffect, useId } from 'react';
import registries from '@/data/technical/engineering-registries.json';
type Kind='operations'|'records'|'machines';
const label=(x:string)=>x.replaceAll('_',' ');
export default function EngineeringRegistry({kind}: {kind:Kind}) {
  const [ready,setReady]=useState(false);
  const [query,setQuery]=useState('');
  const [category,setCategory]=useState('all');
  const [limit,setLimit]=useState(20);
  const id=useId();
  useEffect(()=>setReady(true),[]);
  const match=(value:string)=>value.toLowerCase().includes(query.trim().toLowerCase());
  const rows=kind==='operations'?registries.operations:kind==='records'?registries.records:registries.machines;
  const categories=kind==='operations'?[...new Set(registries.operations.map(r=>r.owner))].sort():kind==='records'?[...new Set(registries.records.map(r=>r.database))].sort():[];
  const matches=rows.filter(r=>match(r.id+' '+JSON.stringify(r))&&(category==='all'||('owner' in r&&r.owner===category)||('database' in r&&r.database===category)));
  const recordTitle=kind==='operations'?'Contract operation':kind==='records'?'Storage record':'State machine';
  return <section className="cl-panel" aria-label={recordTitle+' registry'}>
    <div className="cl-controls not-content">
      <div><label htmlFor={id+'search'}>Search {kind}</label><input id={id+'search'} disabled={!ready} type="search" value={query} onChange={e=>{setQuery(e.target.value);setLimit(20);}} placeholder={kind==='operations'?'Operation ID, owner or contract type':kind==='records'?'Record ID or classification':'Machine, state or transition'} /></div>
      {categories.length>0&&<div><label htmlFor={id+'category'}>{kind==='operations'?'State owner':'Storage boundary'}</label><select disabled={!ready} id={id+'category'} value={category} onChange={e=>{setCategory(e.target.value);setLimit(20);}}><option value="all">All groups</option>{categories.map(c=><option key={c} value={c}>{label(c)}</option>)}</select></div>}
    </div>
    <p role="status">{matches.length} of {rows.length} {kind} · showing {Math.min(limit,matches.length)}</p>
    {matches.slice(0,limit).map(row=><article key={row.id} className="cl-record">
      <h3>{row.id}</h3>
      {'owner' in row?<><span className="cl-chip">{row.kind} · {label(row.owner)}</span><dl className="engineering-facts"><dt>Producer / consumer</dt><dd>{row.producer} → {row.consumer}</dd><dt>Request model</dt><dd>{row.request??'No body specified'}</dd><dt>Response model</dt><dd>{row.response??'No response model specified'}</dd><dt>Purpose</dt><dd>{label(row.purpose)}</dd></dl></>:null}
      {'database' in row?<><span className="cl-chip">{label(row.database)}</span><dl className="engineering-facts"><dt>Classification</dt><dd>{row.classification}</dd><dt>Field count</dt><dd>{row.fields}</dd><dt>Primary-key fields</dt><dd>{row.keyFields}</dd><dt>Referenced relations</dt><dd>{row.relationships}</dd><dt>SQL type distribution</dt><dd>{Object.entries(row.types).map(([t,n])=>t+' × '+n).join(' · ')}</dd></dl></>:null}
      {'states' in row?<><span className="cl-chip">{row.states.length} states · {row.transitions.length} transitions</span><dl className="engineering-facts"><dt>Initial</dt><dd>{row.initial}</dd><dt>Terminal</dt><dd>{row.terminal.join(', ')||'None declared'}</dd><dt>States</dt><dd>{row.states.join(' · ')}</dd></dl><details><summary>Transition index</summary><ul>{row.transitions.map((t,i)=><li key={i}><strong>{t.event}:</strong> {t.source.join(', ')} → {t.target}</li>)}</ul></details></>:null}
    </article>)}
    {matches.length>limit&&<button disabled={!ready} onClick={()=>setLimit(n=>n+20)}>Show more records</button>}
  </section>;
}
