import { useState, useId, useEffect } from 'react';
import trace from '@/data/technical/traceability.json';
import titles from '@/data/technical/route-titles.json';
import { siteLink } from '@/lib/catalog';
const routeTitle=(route:string)=>(titles as Record<string,string>)[route] ?? route;
export default function TraceExplorer() {
  const [kind,setKind]=useState('Source requirement');
  const [hydrated,setHydrated]=useState(false);
  useEffect(()=>setHydrated(true),[]);
  const [query,setQuery]=useState('');
  const [limit,setLimit]=useState(30);
  const ids=useId();
  const records=trace.filter(r=>(kind==='All'||r.type===kind)&&[r.id,r.title,r.disposition].join(' ').toLowerCase().includes(query.toLowerCase().trim()));
  return <section className="cl-panel" aria-label="Traceability explorer">
    <div className="cl-controls not-content"><div><label htmlFor={ids+'kind'}>Record type</label><select disabled={!hydrated} id={ids+'kind'} value={kind} onChange={e=>{setKind(e.target.value);setLimit(30);}}>{['All',...new Set(trace.map(r=>r.type))].map(k=><option key={k}>{k}</option>)}</select></div>
    <div><label htmlFor={ids+'query'}>Search ID or title</label><input disabled={!hydrated} id={ids+'query'} type="search" value={query} onChange={e=>{setQuery(e.target.value);setLimit(30);}} /></div></div>
    <p role="status">{records.length} matching records · showing {Math.min(records.length,limit)}</p>
    {records.slice(0,limit).map(r=><article className="cl-record" key={r.type+r.id}><span className="cl-chip">{r.id} · {r.type}</span><h3>{r.title}</h3><p>{r.disposition}</p><p>{r.route.map((route,i)=><span key={route}>{i>0?' · ':''}<a href={siteLink(route+'/')}>{routeTitle(route)}</a></span>)} · <a href={siteLink('references/#source-'+r.source.toLowerCase())}>Source {r.source}</a></p></article>)}
    {records.length>limit&&<button onClick={()=>setLimit(l=>l+30)}>Show more records</button>}
  </section>;
}
