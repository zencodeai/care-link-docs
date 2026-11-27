export const statuses = ['not-tested', 'pass', 'fail', 'blocked'];
export const version = '0.1.0';
export const storageKey = (scenario, candidate) => 'care-link-docs:validation:v1:'+version+':'+scenario.id+':'+scenario.revision+':'+encodeURIComponent(candidate);
export function emptyState(scenario, candidate) {
  return { candidate, started: new Date().toISOString(), updated: new Date().toISOString(), results: Object.fromEntries(scenario.steps.map(s=>[s.id,'not-tested'])) };
}
export function readState(raw, scenario, candidate) {
  if (!raw) return emptyState(scenario,candidate);
  const state = JSON.parse(raw);
  if (state?.candidate !== candidate || typeof state.started !== 'string' || typeof state.updated !== 'string' || !state.results || Object.keys(state.results).length !== scenario.steps.length ||
    !scenario.steps.every(s=>statuses.includes(state.results[s.id]))) throw new Error('Invalid saved scenario');
  return state;
}
export function reportFor(state, scenario, baseline) {
  const steps = scenario.steps.map(s=>({...s,status:state.results[s.id]}));
  return {schemaVersion:1,docsVersion:version,sourceRevisions:baseline,scenarioId:scenario.id,scenarioRevision:scenario.revision,candidate:state.candidate,started:state.started,updated:state.updated,steps,totals:Object.fromEntries(statuses.map(status=>[status,steps.filter(s=>s.status===status).length])),note:'Manual observations, not automated evidence or approval.'};
}
