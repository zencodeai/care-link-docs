import assert from 'node:assert/strict';
import fs from 'node:fs';
const c=JSON.parse(fs.readFileSync(new URL('../../src/data/catalog.json',import.meta.url)));
const m=JSON.parse(fs.readFileSync(new URL('../evidence/source-manifest.json',import.meta.url)));
assert.deepEqual(c.baseline,m.baseline);
for(const collection of ['sources','roles','features','workflows','components','scenarios']){
  const ids=c[collection].map(x=>x.id);
  assert.equal(new Set(ids).size,ids.length,collection+' duplicate IDs');
  assert(ids.every(id=>/^[\w-]+$/.test(id)));
}
const index=k=>new Set(c[k].map(x=>x.id));
const check=(values,k)=>assert(values.every(id=>index(k).has(id)), 'Unresolved '+k+': '+values);
for(const f of c.features){check(f.roles,'roles');check(f.sources,'sources');check([f.workflow],'workflows');assert(f.design&&f.realization&&f.evidence);}
for(const w of c.workflows){check(w.roles,'roles');check(w.sources,'sources');assert(w.steps.length&&w.steps.every(s=>s.actor&&s.action&&s.expected));}
for(const a of c.components){check(a.connections,'components');check(a.sources,'sources');}
for(const s of c.scenarios){check([s.feature],'features');check(s.sources,'sources');assert(s.candidate&&s.prerequisites&&s.cleanup&&s.revision);assert(s.steps.length&&s.steps.every(s=>s.id&&s.action&&s.expected));assert.equal(new Set(s.steps.map(s=>s.id)).size,s.steps.length);}
for(const s of c.sources){assert(!('path' in s));assert(m.sources.some(x=>x.id===s.id&&x.path));}
console.log('Content records, scope and references verified.');
