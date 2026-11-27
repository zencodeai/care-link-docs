import {useId,useRef,useState,useEffect} from 'react';
import type {KeyboardEvent,PointerEvent} from 'react';
import rawDiagrams from '@/data/technical/diagrams.json';
import topics from '@/data/technical/topics.json';
import titles from '@/data/technical/route-titles.json';
import {siteLink} from '@/lib/catalog';

type Node={id:string;label:string;x:number;y:number;kind:string;route:string};
type Edge={source:string;target:string;label:string;kind:string;waypoints?:[number,number][];labelPoint?:[number,number]};
type Group={label:string;x:number;y:number;width:number;height:number;kind:string};
type Graph={id:string;title:string;description:string;type:'graph';width:number;height:number;nodes:Node[];edges:Edge[];groups:Group[]};
type Step={from:string;to:string;label:string};
type Sequence={id:string;title:string;description:string;type:'sequence';participants:string[];steps:Step[]};
type Diagram=Graph|Sequence;
const diagrams=rawDiagrams as Diagram[];
const theme:Record<string,{fill:string;stroke:string;text:string}> = {
  human:{fill:'#e4f4ec',stroke:'#2f7660',text:'#174e40'},
  control:{fill:'#dcecfb',stroke:'#356da2',text:'#173c62'},
  data:{fill:'#f4ecdb',stroke:'#96742e',text:'#58430e'},
  ai:{fill:'#eee8f9',stroke:'#765ba9',text:'#3c286d'},
  simulation:{fill:'#fce9e3',stroke:'#b35c43',text:'#673220'},
  fallback:{fill:'#e2f2f0',stroke:'#287e7c',text:'#175555'},
  technology:{fill:'#e2f2f0',stroke:'#287e7c',text:'#175555'},
  service:{fill:'#edf3f7',stroke:'#52758b',text:'#284453'},
};
const edgePalette:Record<string,string>={authority:'#3a6595',data:'#8a6b2c',ai:'#7757a6',continuity:'#2e807b',service:'#596e7b'};
const routeTitle=(route:string)=>(titles as Record<string,string>)[route] ?? route;
const wrap=(label:string,max=22)=>{
  const lines:string[]=[];let line='';
  for(const word of label.split(' ')){ if(line && line.length+word.length+1>max){lines.push(line);line=word;}else line+=(line?' ':'')+word; }
  if(line)lines.push(line);return lines;
};
const NW=198,NH=74;
function boundary(a:Node,b:Node){
  const dx=b.x-a.x,dy=b.y-a.y;
  const t=Math.min((NW/2+4)/Math.max(Math.abs(dx),.001),(NH/2+4)/Math.max(Math.abs(dy),.001));
  return {x:a.x+dx*t,y:a.y+dy*t};
}
function textLines(label:string,x:number,y:number,max=22,size=17,color='#223d48'){
  const lines=wrap(label,max);
  return <text x={x} y={y-(lines.length-1)*size*.57} textAnchor="middle" dominantBaseline="middle" fontSize={size} fontWeight={650} fill={color}>{lines.map((l,i)=><tspan key={i} x={x} dy={i===0?0:size*1.14}>{l}</tspan>)}</text>;
}
function GraphGraphic({diagram,selected,choose,highlight,overlay,scale,ready}: {diagram:Graph;selected:string;choose:(id:string)=>void;highlight:string;overlay:boolean;scale:number;ready:boolean}){
  const uid=useId().replace(/[^a-zA-Z0-9-]/g,'');
  const nodes=new Map(diagram.nodes.map(n=>[n.id,n]));
  const key=(e:KeyboardEvent<SVGGElement>,id:string)=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();choose(id);}};
  return <svg xmlns="http://www.w3.org/2000/svg" viewBox={`0 0 ${diagram.width} ${diagram.height}`} role="group" aria-label={diagram.title+" diagram"} width={Math.round(diagram.width*scale)} height={Math.round(diagram.height*scale)} className="technical-diagram-svg" fontFamily="system-ui, sans-serif">
    <title>{diagram.title}</title><desc>{diagram.description}</desc>
    <defs>{Object.entries(edgePalette).map(([kind,color])=><marker key={kind} id={uid+'-'+kind} markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto" markerUnits="userSpaceOnUse"><path d="M0 0 L9 4.5 L0 9 Z" fill={color}/></marker>)}</defs>
    <rect width={diagram.width} height={diagram.height} fill="#fbfdfe" rx="12"/>
    {diagram.groups.map(g=><g key={g.label}><rect x={g.x} y={g.y} width={g.width} height={g.height} rx="16" fill={overlay?(theme[g.kind]?.fill??'#eff4f7'):'#f3f7f9'} stroke={overlay?(theme[g.kind]?.stroke??'#9cb0bc'):'#c6d4da'} strokeDasharray="7 5" strokeWidth="1.5"/><text x={g.x+14} y={g.y+21} fontSize="14" fontWeight={650} fill="#48616f">{g.label}</text></g>)}
    {diagram.edges.map((edge,i)=>{
      const a=nodes.get(edge.source)!, b=nodes.get(edge.target)!;
      const vias=edge.waypoints??[];
      const first=vias[0],last=vias[vias.length-1];
      const p=boundary(a,first?{...b,x:first[0],y:first[1]}:b),q=boundary(b,last?{...a,x:last[0],y:last[1]}:a);
      const x=edge.labelPoint?.[0]??(p.x+q.x)/2,y=edge.labelPoint?.[1]??(p.y+q.y)/2;
      const linePath=`M ${p.x} ${p.y} ${vias.map(v=>`L ${v[0]} ${v[1]}`).join(' ')} L ${q.x} ${q.y}`;
      const lineColor=edgePalette[edge.kind]??edgePalette.service;
      const active=highlight==='all'||edge.kind===highlight;
      const labelLines=wrap(edge.label,22);
      const labelW=Math.max(...labelLines.map(t=>t.length))*7.1+14;
      return <g key={i} opacity={active?1:.16} data-edge-kind={edge.kind}>
        <path d={linePath} stroke={lineColor} strokeWidth={active&&highlight!=='all'?3.8:2.2} fill="none" markerEnd={`url(#${uid}-${edge.kind in edgePalette?edge.kind:'service'})`}/>
        <rect x={x-labelW/2} y={y-labelLines.length*7-5} width={labelW} height={labelLines.length*14+10} rx="5" fill="#ffffff" stroke="#d9e4e8" strokeWidth=".6" />
        <text x={x} y={y-(labelLines.length-1)*7} textAnchor="middle" dominantBaseline="middle" fontSize="13" fontWeight="550" fill="#344f5d">{labelLines.map((l,j)=><tspan key={j} x={x} dy={j===0?0:14}>{l}</tspan>)}</text>
      </g>;
    })}
    {diagram.nodes.map(n=>{
      const c=theme[n.kind]??theme.service;
      return <g key={n.id} tabIndex={ready?0:-1} role="button" aria-label={n.label} aria-pressed={n.id===selected} aria-disabled={!ready} className="technical-diagram-node" onClick={()=>{if(ready)choose(n.id)}} onKeyDown={e=>{if(ready)key(e,n.id)}}>
        <rect x={n.x-NW/2} y={n.y-NH/2} width={NW} height={NH} rx="10" fill={overlay?c.fill:'#edf4f6'} stroke={n.id===selected?'#087c83':c.stroke} strokeWidth={n.id===selected?4:1.8}/>
        {textLines(n.label,n.x,n.y-5,22,17,c.text)}
        <text x={n.x} y={n.y+25} textAnchor="middle" fontSize="11" fontWeight={700} fill={c.text}>{n.kind.toUpperCase()}</text>
      </g>;
    })}
  </svg>;
}
function SequenceGraphic({diagram,scale,step}: {diagram:Sequence;scale:number;step:number}){
  const uid=useId().replace(/[^a-zA-Z0-9-]/g,'');
  const margin=112,lane=212, width=margin*2+Math.max(1,diagram.participants.length-1)*lane, height=150+diagram.steps.length*82;
  const pos=new Map(diagram.participants.map((p,i)=>[p,margin+i*lane]));
  return <svg xmlns="http://www.w3.org/2000/svg" viewBox={`0 0 ${width} ${height}`} role="img" aria-label={diagram.title+' sequence diagram'} width={Math.round(width*scale)} height={Math.round(height*scale)} className="technical-diagram-svg" fontFamily="system-ui, sans-serif">
    <title>{diagram.title}</title><desc>{diagram.steps.map(s=>s.from+' to '+s.to+': '+s.label).join('; ')}</desc>
    <rect width={width} height={height} rx="12" fill="#fbfdfe"/>
    <defs><marker id={uid+'arrow'} markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto" markerUnits="userSpaceOnUse"><path fill="#356da2" d="M0 0 L10 5 L0 10Z"/></marker></defs>
    {diagram.participants.map(p=><g key={p}><rect x={pos.get(p)!-94} y="17" width="188" height="64" rx="10" fill="#deedf2" stroke="#52758b" strokeWidth="1.5"/>{textLines(p,pos.get(p)!,49,20,16)}<path d={`M${pos.get(p)} 81 V${height-20}`} stroke="#93a8b5" strokeDasharray="6 6" strokeWidth="1.5"/></g>)}
    {diagram.steps.map((s,i)=>{
      const x1=pos.get(s.from)!, x2=pos.get(s.to)!, y=132+82*i, active=step<0||step===i;
      const path=x1===x2?`M${x1} ${y} h72 v24 h-72`:`M${x1} ${y} H${x2}`;
      const lines=wrap(s.label,Math.max(22,Math.floor(Math.abs(x2-x1)/7)));
      const labelX=x1===x2?x1+72:(x1+x2)/2;
      return <g key={i} opacity={active?1:.18} data-step={i}><circle cx="25" cy={y} r="14" fill="#dcecfb" stroke="#52758b"/><text x="25" y={y+4} fontSize="13" textAnchor="middle" fill="#173c62" fontWeight="700">{i+1}</text><path d={path} stroke="#356da2" strokeWidth={step===i?3.8:2.2} markerEnd={`url(#${uid}arrow)`} fill="none"/><text x={labelX} y={y-10-(lines.length-1)*15} textAnchor="middle" fontSize="14" fontWeight="550" fill="#223d48">{lines.map((l,j)=><tspan key={j} x={labelX} dy={j===0?0:15}>{l}</tspan>)}</text></g>;
    })}
  </svg>;
}
type Props={diagramId:string;choices?:string[]};
export default function DiagramViewer({diagramId,choices=[]}:Props){
  const [current,setCurrent]=useState(diagramId);
  const diagram=diagrams.find(d=>d.id===current);
  if(!diagram)return <p>Diagram unavailable.</p>;
  return <DiagramExperience key={current} diagram={diagram} choices={choices} current={current} setCurrent={setCurrent}/>;
}
function DiagramExperience({diagram,choices,current,setCurrent}:{diagram:Diagram;choices:string[];current:string;setCurrent:(id:string)=>void}){
  const [ready,setReady]=useState(false);
  useEffect(()=>setReady(true),[]);
  const [selected,setSelected]=useState(diagram.type==='graph'?diagram.nodes[0].id:'');
  const [zoom,setZoom]=useState(.86);
  const [highlight,setHighlight]=useState('all');
  const [step,setStep]=useState(-1);
  const [overlay,setOverlay]=useState(true);
  const [expanded,setExpanded]=useState(false);
  const mainRef=useRef<HTMLDivElement>(null);
  const dialogRef=useRef<HTMLDialogElement>(null);
  const expandRef=useRef<HTMLButtonElement>(null);
  const drag=useRef<{x:number;y:number;left:number;top:number;pointer:number}|null>(null);
  const id=useId();
  const node=diagram.type==='graph'?diagram.nodes.find(n=>n.id===selected):undefined;
  const topic=topics.find(t=>t.route===node?.route);
  const graphKinds=diagram.type==='graph'?[...new Set(diagram.edges.map(e=>e.kind))]:[];
  const choose=(nodeId:string)=>setSelected(nodeId);
  const reset=()=>{setZoom(.86);setHighlight('all');setStep(-1);const el=expanded?dialogRef.current?.querySelector('.technical-diagram-scroll'):mainRef.current;el?.scrollTo(0,0);};
  useEffect(()=>{if(expanded)dialogRef.current?.showModal();else if(dialogRef.current?.open)dialogRef.current.close();},[expanded]);
  const close=()=>{setExpanded(false);expandRef.current?.focus();};
  const fit=()=>{
    const canvas=expanded?dialogRef.current?.querySelector('.technical-diagram-scroll'):mainRef.current;
    const svg=canvas?.querySelector('svg');
    if(!canvas||!svg)return;
    const viewBox=svg.viewBox.baseVal;
    const height=expanded?window.innerHeight*.60:Math.min(window.innerHeight*.60,512);
    setZoom(Math.max(.3,Math.min(1.76,(canvas.clientWidth-12)/viewBox.width,(height-12)/viewBox.height)));
    canvas.scrollTo(0,0);
  };
  const download=(scope:HTMLElement|null)=>{
    const svg=scope?.querySelector('svg');
    if(!svg)return;
    const copy=svg.cloneNode(true) as SVGElement;copy.setAttribute('xmlns','http://www.w3.org/2000/svg');
    copy.removeAttribute('class');
    // Export a standalone static visual, excluding interactive ARIA states.
    copy.querySelectorAll('[tabindex]').forEach(el=>{el.removeAttribute('tabindex');el.removeAttribute('role');el.removeAttribute('aria-pressed');el.removeAttribute('aria-disabled');});
    const url=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(copy)],{type:'image/svg+xml'}));
    const a=document.createElement('a');a.href=url;a.download=diagram.id+'.svg';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  };
  const onDown=(e:PointerEvent<HTMLDivElement>)=>{
    if(e.pointerType!=='mouse'||e.button!==0||(e.target as Element).closest('[role=button]'))return;
    drag.current={x:e.clientX,y:e.clientY,left:e.currentTarget.scrollLeft,top:e.currentTarget.scrollTop,pointer:e.pointerId};e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onMove=(e:PointerEvent<HTMLDivElement>)=>{if(drag.current?.pointer===e.pointerId){const start=drag.current;e.currentTarget.scrollLeft=start.left+start.x-e.clientX;e.currentTarget.scrollTop=start.top+start.y-e.clientY;}};
  const onEnd=()=>{drag.current=null};
  const view=(isExpanded:boolean)=>{
    const suffix=isExpanded?'expanded':'inline';
    return <>
      <div className="technical-diagram-toolbar">
        <div className="technical-diagram-zoom" aria-label="Diagram zoom"><button type="button" aria-label="Zoom out" disabled={!ready||zoom<=.3} onClick={()=>setZoom(z=>Math.max(.3,z-.18))}>−</button><span aria-live="polite">{Math.round(zoom*100)}%</span><button type="button" aria-label="Zoom in" disabled={!ready||zoom>=1.76} onClick={()=>setZoom(z=>Math.min(1.76,z+.18))}>+</button><button type="button" disabled={!ready} onClick={reset}>Reset view</button><button type="button" disabled={!ready} onClick={fit}>Fit diagram</button></div>
        <button type="button" disabled={!ready} onClick={()=>download(isExpanded?dialogRef.current:mainRef.current)}>Download SVG</button>
        {isExpanded?<button type="button" onClick={close}>Close expanded view</button>:<button ref={expandRef} type="button" disabled={!ready} onClick={()=>setExpanded(true)}>Expand diagram</button>}
      </div>
      <div className="technical-diagram-toolbar secondary">
        {diagram.type==='graph'?<><label htmlFor={id+suffix+'filter'}>Highlight relationship</label><select disabled={!ready} id={id+suffix+'filter'} value={highlight} onChange={e=>setHighlight(e.target.value)}><option value="all">All relationships</option>{graphKinds.map(k=><option key={k} value={k}>{k==='ai'?'AI mediation':k==='data'?'Data ownership':k==='authority'?'Security & governance':k==='continuity'?'Continuity':'Service interactions'}</option>)}</select><label className="diagram-toggle"><input type="checkbox" disabled={!ready} checked={overlay} onChange={e=>setOverlay(e.target.checked)}/> Trust and responsibility colors</label></>:<><label htmlFor={id+suffix+'step'}>Highlight step</label><select disabled={!ready} id={id+suffix+'step'} value={step} onChange={e=>setStep(Number(e.target.value))}><option value={-1}>Full sequence</option>{diagram.steps.map((s,i)=><option key={i} value={i}>{i+1}. {s.label}</option>)}</select></>}
      </div>
      <p className="technical-diagram-hint">Scroll or drag the canvas to pan. Use zoom for more detail. {diagram.type==='graph'?'Select a node to inspect its responsibility.':'Select a step to focus the sequence.'}</p>
      <div className="technical-diagram-scroll" ref={isExpanded?undefined:mainRef} tabIndex={0} aria-label="Scrollable diagram canvas" onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onEnd} onPointerCancel={onEnd}>
        {diagram.type==='graph'?<GraphGraphic diagram={diagram} selected={selected} choose={choose} highlight={highlight} overlay={overlay} scale={zoom} ready={ready}/>:<SequenceGraphic diagram={diagram} scale={zoom} step={step}/>}
      </div>
      {diagram.type==='graph'&&<div className="technical-legend" aria-label="Diagram legend">{[...new Set(diagram.nodes.map(n=>n.kind))].map(k=><span key={k}><i style={{background:theme[k]?.fill,borderColor:theme[k]?.stroke}}/>{k==='control'?'Control':k==='ai'?'AI':k==='human'?'Human':k==='fallback'?'Continuity':k==='simulation'?'Simulated':k==='data'?'Data':k==='technology'?'Technology':'Service'}</span>)}</div>}
      {node&&<article className="technical-diagram-detail" aria-live="polite"><span className="cl-chip">Selected component · {node.kind}</span><h3>{node.label}</h3><p>{topic?.summary??'Explore the linked technical reference for this responsibility.'}</p><a href={siteLink(node.route+'/')}>Open {routeTitle(node.route)}</a></article>}
    </>;
  };
  return <section className="technical-diagram not-content" aria-label="Interactive diagram">
    <header className="technical-diagram-heading"><span className="cl-chip">{diagram.type==='sequence'?'Sequence view':'Architecture view'}</span><h3>{diagram.title}</h3><p>{diagram.description}</p></header>
    {choices.length>1&&<div className="technical-diagram-toolbar"><label htmlFor={id+'views'}>Architecture view</label><select disabled={!ready} id={id+'views'} value={current} onChange={e=>setCurrent(e.target.value)}>{choices.map(k=><option key={k} value={k}>{diagrams.find(d=>d.id===k)?.title??k}</option>)}</select></div>}
    {view(false)}
    <dialog ref={dialogRef} className="technical-diagram-dialog" aria-label="Expanded diagram" onCancel={e=>{e.preventDefault();close();}} onClose={()=>setExpanded(false)}>
      {expanded&&<div><h2>{diagram.title}</h2>{view(true)}</div>}
    </dialog>
    <details className="technical-diagram-text"><summary>Text alternative and relationships</summary>
      {diagram.type==='graph'?<><h4>Nodes and responsibilities</h4><ul>{diagram.nodes.map(n=><li key={n.id}><a href={siteLink(n.route+'/')}>{n.label}</a> — {n.kind}</li>)}</ul><h4>Directed relationships</h4><ul>{diagram.edges.map((e,i)=><li key={i}>{diagram.nodes.find(n=>n.id===e.source)?.label} → {diagram.nodes.find(n=>n.id===e.target)?.label}: {e.label}</li>)}</ul></>:<ol>{diagram.steps.map((s,i)=><li key={i}>{s.from} → {s.to}: {s.label}</li>)}</ol>}
    </details>
  </section>;
}
