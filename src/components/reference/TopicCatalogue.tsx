import { useState, useId, useEffect } from 'react';
import topics from '@/data/technical/topics.json';
import { siteLink } from '@/lib/catalog';

export default function TopicCatalogue({group}: {group:string}) {
  const [hydrated,setHydrated]=useState(false);
  useEffect(()=>setHydrated(true),[]);
  const [query,setQuery]=useState('');
  const id=useId();
  const all=topics.filter(t=>t.group===group);
  const selected=all.filter(t=>[t.title,t.summary,t.status].join(' ').toLowerCase().includes(query.trim().toLowerCase()));
  return <section className="cl-panel technical-catalogue" aria-label="Technical topics">
    <div className="not-content technical-search">
      <label htmlFor={id}>Filter topics</label>
      <input disabled={!hydrated} id={id} type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Find a concept or product" />
      <p role="status">{selected.length} of {all.length} topics</p>
    </div>
    <div className="technical-topic-grid not-content">
      {selected.map(t=><a className="technical-topic" key={t.route} href={siteLink(t.route+'/')}>
        <strong>{t.title}</strong><span>{t.summary}</span><small>{t.status}</small>
      </a>)}
    </div>
    {selected.length===0&&<p>No topics match this filter.</p>}
  </section>;
}
