import assert from 'node:assert/strict';
import fs from 'node:fs';
const read=p=>JSON.parse(fs.readFileSync(new URL(p,import.meta.url),'utf8'));
const topics=read('../../src/data/technical/topics.json');
const diagrams=read('../../src/data/technical/diagrams.json');
const routes=read('../../src/data/technical/route-titles.json');
const nav=read('../../src/data/technical/navigation.json');
const trace=read('../../src/data/technical/traceability.json');
const catalog=read('../../src/data/catalog.json');
const sourceIds=new Set(catalog.sources.map(s=>s.id));
const diagramIds=new Set(diagrams.map(d=>d.id));
assert.equal(diagramIds.size,diagrams.length);
assert.equal(new Set(topics.map(t=>t.route)).size,topics.length);
const navSlugs=[];
const walk=items=>items.forEach(item=>item.items?walk(item.items):navSlugs.push(item.slug));
walk(nav);
for(const topic of topics){
  assert(routes[topic.route]&&topic.summary&&topic.status&&topic.sources.length&&topic.related.length,topic.route);
  assert(topic.sources.every(id=>sourceIds.has(id)),topic.route);
  assert(topic.related.every(r=>routes[r]),topic.route);
  assert(navSlugs.includes(topic.route),topic.route+' missing navigation');
  if(topic.diagram)assert(diagramIds.has(topic.diagram),topic.route);
  const doc=new URL('../../src/content/docs/'+topic.route+'.mdx',import.meta.url);
  const body=fs.readFileSync(doc,'utf8');
  assert(body.includes('## Boundary and evidence')&&body.includes('## Related technical reference'),topic.route);
  if(topic.group==='engineering/technologies')assert(body.includes('Official documentation'),topic.route);
}
for(const d of diagrams){
  if(d.type==='graph'){
    const nodes=new Set(d.nodes.map(n=>n.id));assert.equal(nodes.size,d.nodes.length,d.id);
    for(const n of d.nodes){assert(routes[n.route]&&n.x>0&&n.y>0&&n.x<d.width&&n.y<d.height,d.id+'/'+n.id);}
    for(const e of d.edges){assert(nodes.has(e.source)&&nodes.has(e.target)&&e.label&&e.kind,d.id);}
    if(d.id==='logical')assert(d.edges.every(e=>e.source!=='runtime'||e.target==='core'),'Runtime dependency must be broker mediated');
  }else{
    assert.equal(d.type,'sequence');assert(d.steps.length>=3);
    assert(d.steps.every(s=>d.participants.includes(s.from)&&d.participants.includes(s.to)&&s.label),d.id);
  }
}
assert.equal(new Set(trace.map(t=>t.type+':'+t.id)).size,trace.length);
for(const t of trace)assert(t.route.every(r=>routes[r])&&sourceIds.has(t.source),t.id);
console.log(`Technical inventory: ${topics.length} linked topics, ${diagrams.length} semantic diagrams, ${trace.length} trace entries.`);

const engineering=read('../../src/data/technical/engineering-registries.json');
for(const [kind,rows] of Object.entries(engineering)){
  assert(rows.length&&new Set(rows.map(r=>r.id)).size===rows.length,kind);
}
assert(engineering.operations.every(o=>!('path' in o)&&!('method' in o)&&o.owner&&o.producer&&o.consumer));
assert(engineering.records.every(r=>r.fields>0&&!('columns' in r)&&!('runtime_access' in r)));
assert(engineering.machines.every(m=>m.states.includes(m.initial)&&m.transitions.every(t=>t.source.every(s=>m.states.includes(s))&&m.states.includes(t.target))));
// Source registries remain design references, never discovered live routes.
console.log(`Engineering registry: ${engineering.operations.length} operation records, ${engineering.records.length} storage records, ${engineering.machines.length} state machines.`);
