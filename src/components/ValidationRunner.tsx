import { useEffect, useState } from 'react';
import { baseline, scenarios, siteLink } from '../lib/catalog';
import { emptyState, readState, reportFor, statuses, storageKey, type State, type Status } from '../lib/validation.mjs';

const title: Record<Status,string> = {'not-tested':'Not tested',pass:'Pass',fail:'Fail',blocked:'Blocked'};
export default function ValidationRunner() {
  const [scenarioId,setScenarioId] = useState(scenarios[0].id);
  const scenario = scenarios.find(s=>s.id===scenarioId) ?? scenarios[0];
  const [candidateType,setCandidateType] = useState('provided-fixture');
  const [candidateRef,setCandidateRef] = useState('unidentified');
  const [draftRef,setDraftRef] = useState('');
  const candidate = candidateType + ':' + candidateRef;
  const [state,setState] = useState<State>(()=>emptyState(scenario,candidate));
  const [message,setMessage] = useState('');
  const [ready,setReady] = useState(false);
  useEffect(()=>{
    try { setState(readState(localStorage.getItem(storageKey(scenario,candidate)),scenario,candidate));setMessage(''); }
    catch { setState(emptyState(scenario,candidate));setMessage('Saved progress is unavailable or invalid. You can still record and export observations.'); }
    setReady(true);
  },[scenario,candidate]);
  const persist = (next:State) => {
    setState(next);
    try { localStorage.setItem(storageKey(scenario,candidate),JSON.stringify(next)); }
    catch { setMessage('Local storage is unavailable; export before leaving the page.'); }
  };
  const update = (id:string,status:Status) => persist({...state,updated:new Date().toISOString(),results:{...state.results,[id]:status}});
  const exportReport = () => {
    const blob = new Blob([JSON.stringify(reportFor(state,scenario,baseline),null,2)],{type:'application/json'});
    const href = URL.createObjectURL(blob); const a=document.createElement('a');a.href=href;a.download='care-link-'+scenario.id+'-validation.json';a.click();setTimeout(()=>URL.revokeObjectURL(href),1000);
  };
  const reviewed = scenario.steps.filter(s=>state.results[s.id]!=='not-tested').length;
  return <section className="cl-panel" aria-label="Manual validation runner">
    <label htmlFor="scenario">Choose a scenario</label><select id="scenario" value={scenarioId} onChange={e=>{setReady(false);setScenarioId(e.target.value);}}>{scenarios.map(s=><option key={s.id} value={s.id}>{s.title}</option>)}</select>
    <label htmlFor="candidate">Candidate type</label><select id="candidate" value={candidateType} onChange={e=>{setReady(false);setCandidateType(e.target.value);}}><option value="provided-fixture">Provided synthetic fixture</option><option value="developer-preview">Developer preview</option><option value="not-available">Not available / blocked</option></select>
    <label htmlFor="candidate-ref">Candidate build reference (optional)</label><div className="cl-actions"><input id="candidate-ref" value={draftRef} onChange={e=>setDraftRef(e.target.value)} placeholder="Commit SHA or fixture label" maxLength={40} /><button onClick={()=>{ const value=draftRef.trim();if(!value || /^(?:[a-fA-F0-9]{7,40}|fixture-[a-zA-Z0-9-]{1,30})$/.test(value)){if((value||'unidentified')!==candidateRef){setReady(false);setCandidateRef(value||'unidentified');}}else{setMessage('Use a commit SHA or fixture- label, not an account or case identifier.');}}}>Set reference</button></div><p className="cl-cite">Active reference: {candidateRef}. Do not enter account or case identifiers.</p>
    <h3>{scenario.title}</h3><p><strong>Applicable candidate:</strong> {scenario.candidate}</p><p><strong>Prerequisites:</strong> {scenario.prerequisites}</p><p className="cl-cite">Evidence: <a href={siteLink('references/#source-ledger')}>{scenario.sources.join(' · ')}</a> · Scenario revision {scenario.revision}</p>
    <p role="status">{ready ? reviewed : 0} of {scenario.steps.length} steps marked</p><progress className="cl-progress" value={ready?reviewed:0} max={scenario.steps.length} aria-label="Marked steps" />
    {scenario.steps.map((s,i)=><fieldset className="cl-step" key={s.id}><legend>Step {i+1}</legend><p>{s.action}</p><p><strong>Expected:</strong> {s.expected}</p><div className="cl-radios">{statuses.map(status=><label key={status}><input type="radio" disabled={!ready} name={scenario.id+'-'+s.id} checked={(ready?state.results[s.id]:'not-tested')===status} onChange={()=>update(s.id,status)} />{title[status]}</label>)}</div></fieldset>)}
    <p><strong>Cleanup:</strong> {scenario.cleanup}</p>
    {message && <p className="cl-note" role="status">{message}</p>}
    <div className="cl-actions"><button disabled={!ready} onClick={exportReport}>Download JSON report</button><button disabled={!ready} onClick={()=>persist(emptyState(scenario,candidate))}>Reset this scenario</button></div>
    <p className="cl-cite">Progress stays on this browser. Reports are manual observations, not automated evidence. No results are uploaded.</p>
  </section>;
}
