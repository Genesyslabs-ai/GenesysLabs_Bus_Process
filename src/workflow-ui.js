'use strict';

// Presentation and review overlays. Default business records stay in blueprint-data.js.
const ACTORS=[['customer','European customer'],['austria','Genesys Austria'],['strategy','Jecko / AI strategy'],['india','Genesys India / Arshad'],['software','KeyValue / software partner'],['logistics','Logistics / broker']];
const WORKSTREAMS={commercial:['Commercial','#9bc99d'],governance:['Governance','#b5a0d4'],architecture:['Architecture','#8ebdd5'],decision:['Route selection','#e8bc72'],delivery:['Delivery','#73b6aa'],support:['Support & growth','#b6c886']};
const STAGE_SHORT={'01':'First contact','02':'Qualification','03':'NDA & checks','04':'Technical intro','05':'Route choice','06':'Assessment & design','07':'Proposal & contract','08':'Procurement & build','09':'Logistics','10':'Deploy & accept','11':'Support','12':'Renew or exit'};
// Required exceptions come from OPERATING_MODEL.md §C/D. Exact return topology is proposed.
const EXCEPTION_PATHS=[
  {from:'02',to:'hold',label:'No fit / nurture',source:'§C stage 02',status:'proposed'},
  {from:'02',to:'02',label:'Unclear needs · clarify',source:'§C qualification / unclear needs',status:'proposed'},
  {from:'03',to:'hold',label:'NDA not agreed',source:'§C stage 03',status:'proposed'},
  {from:'06',to:'hold',label:'Assessment fee declined',source:'§C/D assessment',status:'proposed'},
  {from:'07',to:'06',label:'Proposal rejected / revise scope',source:'§C stages 06–07',status:'proposed'},
  {from:'07',to:'hold',label:'Advance payment not received',source:'§C stage 07',status:'proposed'},
  {from:'07',to:'hold',label:'Customer cancellation · terms to review',source:'§C cancellation; close-out terms open',status:'proposed'},
  {from:'08',to:'08',label:'Component delay / substitution',source:'§C stage 08',status:'proposed'},
  {from:'09',to:'09',label:'Customs hold / transit damage',source:'§C stage 09',status:'proposed'},
  {from:'10',to:'08',label:'Acceptance fails · remediation',source:'§C stage 10; return target to review',status:'proposed'},
  {from:'11',to:'hold',label:'Warranty / RMA route to agree',source:'§C/D stage 11',status:'proposed'},
  {from:'11',to:'11',label:'Incident escalation · support review',source:'§C incident escalation / stage 11',status:'proposed'},
  {from:'12',to:'04',label:'Expansion · revisit discovery',source:'§C stage 12; return target to review',status:'proposed'},
  {from:'12',to:'hold',label:'Non-renewal / close',source:'§C stage 12',status:'proposed'}
];
let detailsMode='popup', inspectorOpen=false, subprocessView='flow', activeSubstep=0;
let journeyLens='lifecycle', showExceptions=true, expandedStages=new Set(), roleLens='workstream';
let contributionActor=null, contributionStage=null, graphLayout=null, graphNeedsFit=true;
let tracedStageId=null;
try{const prefs=JSON.parse(localStorage.getItem('genesyslabs-workspace-preferences')||'{}');if(['popup','pinned'].includes(prefs.detailsMode))detailsMode=prefs.detailsMode;if(['flow','list'].includes(prefs.subprocessView))subprocessView=prefs.subprocessView;}catch(error){}
function saveWorkspacePreferences(){try{localStorage.setItem('genesyslabs-workspace-preferences',JSON.stringify({detailsMode,subprocessView}));}catch(error){}}
function detailHost(){return detailsMode==='pinned'&&inspectorOpen?qs('#pinnedInspector'):qs('#detailDialog');}
function captureStepDraft(){const form=qs('#stepForm');if(!stepDraft||!form)return;const data=new FormData(form);for(const key of ['title','owner','detail'])stepDraft[key]=String(data.get(key)||'');}
function unsavedStageChanges(){captureForm();if(editDraft&&JSON.stringify(editDraft)!==JSON.stringify(getStage()))return true;if(stepDraft){const form=qs('#stepForm');if(form){const data=new FormData(form);const next={...stepDraft,title:String(data.get('title')||''),owner:String(data.get('owner')||''),detail:String(data.get('detail')||'')};return stepIndex===-1?Object.values(next).some(Boolean):JSON.stringify(next)!==JSON.stringify(getStage().steps[stepIndex]);}}return false;}
function setDetailsMode(mode){
  if(mode===detailsMode&&inspectorOpen)return;captureForm();
  const stepForm=qs('#stepForm');if(stepDraft&&stepForm){const d=new FormData(stepForm);for(const key of ['title','owner','detail'])stepDraft[key]=String(d.get(key)||'');}
  qs('#detailDialog').close();detailsMode=mode;inspectorOpen=true;saveWorkspacePreferences();graphNeedsFit=true;render();renderDrawer();if(mode==='popup')qs('#detailDialog').showModal();
}
function pinDetailsButton(){const pinned=detailsMode==='pinned';return `<button class="pin-toggle ${pinned?'active':''}" data-details-mode="${pinned?'popup':'pinned'}" aria-label="Pin stage details" aria-pressed="${pinned}" title="${pinned?'Unpin details and open as popup':'Pin details beside the map'}"><svg class="pin-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m16 3 5 5M17 4l-6 6-4 1 6 6 1-4 6-6M10 14l-7 7"/></svg></button>`;}
function detailsModeControls(){return `<div class="detail-mode" aria-label="Stage detail presentation">${pinDetailsButton()}</div>`;}
function workflowToolbar(){const exceptionsActive=inspectorOpen&&detailTab==='exceptions';return `<div class="workflow-toolbar"><div class="chips journey-modes" aria-label="Journey map mode"><button class="chip mode-button ${journeyLens!=='whole'?'active':''}" data-journey-lens="lifecycle" aria-pressed="${journeyLens!=='whole'}"><span aria-hidden="true">▦</span> Lifecycle</button><button class="chip mode-button ${journeyLens==='whole'?'active':''}" data-journey-lens="whole" aria-pressed="${journeyLens==='whole'}"><span aria-hidden="true">⊞</span> Whole process</button></div><div class="journey-context-tools"><button class="chip exception-tool ${exceptionsActive?'active':''}" data-journey-lens="branches" aria-pressed="${exceptionsActive}">Exceptions & rework</button>${detailsModeControls()}</div></div>`;}
function explorerControls(){return `<div class="explorer-controls" role="group" aria-label="Whole process tools"><span class="control-label">MAP TOOLS</span><button class="chip" data-graph-action="expand-all">Expand all</button><button class="chip" data-graph-action="collapse-all">Collapse all</button><button class="chip" data-graph-action="focus-stage">Focus stage</button><label class="graph-check"><input type="checkbox" id="showExceptions" ${showExceptions?'checked':''}> Exceptions</label></div>`;}
function workflowRoutebar(whole=false){return `<div class="workflow-routebar ${whole?'whole-process-tools':''}"><div class="route-filter-group"><span class="control-label">ROUTE</span>${routeChips()}</div>${whole?explorerControls():'<span class="edge-key"><i></i>Next stage <i class="conditional"></i>Conditional route</span>'}</div>`;}
function graphFooter(){return `<div class="graph-footer"><div class="zoom-tools"><button id="zoomOut" aria-label="Zoom out">−</button><span id="zoomVal">100%</span><button id="zoomIn" aria-label="Zoom in">+</button><button id="zoomFit">Fit map</button><button data-graph-action="actual-size">100%</button><button id="focusCanvas">${document.body.classList.contains('focus-mode')?'Restore header':'Focus map'}</button></div><span>Drag canvas to pan · scroll to zoom</span></div>`;}
function renderWorkflowJourney(){
  if(journeyLens==='whole')return renderProcessExplorer();
  graphLayout=lifecycleLayout();
  return `<section class="panel full workflow-panel"><div class="panel-head"><div><h2>Follow the opportunity.</h2><p>Connected stages, short descriptions and the decisions between them.</p></div>${sourceTag()}</div>${workflowToolbar()}${workflowRoutebar()}${renderCanvas(graphLayout)}<div class="canvas-note">Select a stage to inspect its work. <button class="text-btn" data-journey-lens="branches">Exceptions & rework</button> shows what can go wrong for that same stage, beside this map.</div>${graphFooter()}</section>`;
}
function lifecycleLayout(){
  const nodes=stages.map((s,i)=>({id:s.id,stage:s.id,x:22+(Math.floor(i/4)%2?3-i%4:i%4)*280,y:32+Math.floor(i/4)*158,w:240,h:132,kind:'stage'}));
  const edges=[];for(let i=0;i<11;i++){const from=stages[i].id,to=stages[i+1].id;edges.push({from,to,label:from==='07'?'Order + agreed payment gate':'',kind:'normal'});}
  edges.push({from:'02',to:'04',label:'NDA not needed',kind:'conditional',bend:'top'});
  edges.push({from:'08',to:'10',label:'Software only · no shipment',kind:'conditional',bend:'skip'});
  return {nodes,edges,w:1124,h:502};
}
function graphNode(node){
  const s=stageById(node.stage);
  const muted=routeIds().has(s.id)?'':'dimmed';
  if(node.kind==='step'){const step=s.steps[node.index];return `<button class="subprocess-node ${muted}" data-graph-step="${node.index}" data-process-stage="${s.id}" style="left:${node.x}px;top:${node.y}px;width:${node.w}px;height:${node.h}px" title="${esc(step.detail)}"><span>${s.id}.${node.index+1} · ${esc(step.owner)}</span><strong>${esc(step.title)}</strong><small>${esc(step.detail)}</small></button>`;}
  if(node.kind==='exception')return `<button class="exception-node ${muted}" data-stage="${s.id}" data-open-tab="governance" style="left:${node.x}px;top:${node.y}px;width:${node.w}px;height:${node.h}px"><span>PROPOSED ROUTE</span><strong>${esc(node.label)}</strong><small>${esc(node.target)}</small></button>`;
  const relevant=routeIds();
  return `<div class="graph-stage-wrap" style="left:${node.x}px;top:${node.y}px;width:${node.w}px;height:${node.h}px"><button class="stage-node workflow-node ${s.id===selectedId?'selected':''} ${relevant.has(s.id)?'':'dimmed'}" data-stage="${s.id}" data-workstream="${esc(s.group)}" title="${esc(s.title)} — ${esc(s.summary)}"><span class="node-meta"><span>STAGE ${s.id}</span>${tag(s.status,s.status==='open'?'Open':STATUSES[s.status])}</span><strong>${esc(s.title)}</strong><span class="node-summary">${esc(s.summary)}</span></button>${node.expandable?`<button class="expand-stage" data-expand-stage="${s.id}" aria-expanded="${expandedStages.has(s.id)}" aria-label="${expandedStages.has(s.id)?'Collapse':'Expand'} subprocesses for stage ${s.id}">${expandedStages.has(s.id)?'−':'+'} ${s.steps.length} steps</button>`:''}</div>`;
}
function edgeGeometry(edge,layout){
  const a=layout.nodes.find(n=>n.id===edge.from),b=layout.nodes.find(n=>n.id===edge.to);if(!a||!b)return null;
  if(edge.kind==='tree'||edge.bend==='tree'){const x=a.x+a.w,y=a.y+a.h/2,tx=b.x,ty=b.y+b.h/2;return {d:`M${x},${y} C${x+45},${y} ${tx-45},${ty} ${tx},${ty}`,x:(x+tx)/2,y:Math.min(y,ty)-9};}
  if(edge.bend==='return'){const x=a.x,y=a.y+a.h/2,tx=b.x+b.w,ty=b.y+b.h/2;return {d:`M${x},${y} C${x-40},${y} ${tx+40},${ty} ${tx},${ty}`,x:tx+20,y:ty-8};}
  if(edge.kind==='spine'){if(a.y===b.y){const x=a.x+a.w/2,y=a.y,tx=b.x+b.w/2,ty=b.y;return {d:`M${x},${y} C${x},${y-32} ${tx},${ty-32} ${tx},${ty}`,x:(x+tx)/2,y:y-12};}const x=a.x,y=a.y+a.h/2,tx=b.x,ty=b.y+b.h/2;return {d:`M${x},${y} C${x-22},${y} ${tx-22},${ty} ${tx},${ty}`,x:x-10,y:(y+ty)/2};}
  if(edge.bend==='top'){const x=a.x+a.w/2,y=a.y,tx=b.x+b.w/2,ty=b.y;return {d:`M${x},${y} C${x},${y-40} ${tx},${ty-40} ${tx},${ty}`,x:(x+tx)/2,y:y-18};}
  if(edge.bend==='bottom'){const x=a.x+a.w/2,y=a.y+a.h,tx=b.x+b.w/2,ty=b.y+b.h;return {d:`M${x},${y} C${x},${y+48} ${tx},${ty+48} ${tx},${ty}`,x:(x+tx)/2,y:y+30};}
  if(edge.bend==='skip'){const x=a.x+a.w,y=a.y+a.h/2,tx=b.x,ty=b.y+b.h/2;return {d:`M${x},${y} C${x+24},${y} ${tx-24},${ty} ${tx},${ty}`,x:(x+tx)/2,y:a.y+a.h+17};}
  if(a.y===b.y){const right=b.x>a.x,x=a.x+(right?a.w:0),tx=b.x+(right?0:b.w),y=a.y+a.h/2;return {d:`M${x},${y} L${tx},${y}`,x:(x+tx)/2,y:a.y-8};}
  if(a.x===b.x){const x=a.x+a.w/2,y=a.y+a.h,ty=b.y;return {d:`M${x},${y} L${x},${ty}`,x:x+14,y:(y+ty)/2};}
  const x=a.x+a.w/2,y=a.y+a.h,tx=b.x+b.w/2,ty=b.y;return {d:`M${x},${y} C${x},${y+28} ${tx},${ty-28} ${tx},${ty}`,x:(x+tx)/2,y:(y+ty)/2-8};
}
function renderCanvas(layout){
  return `<div id="flowViewport" class="flow-viewport workflow-viewport" tabindex="0" aria-label="Workflow canvas. Drag to pan, scroll to zoom; use Fit map for the full structure."><div id="flowSurface" class="flow-surface workflow-surface" style="width:${layout.w}px;height:${layout.h}px"><svg class="workflow-edges" width="${layout.w}" height="${layout.h}" aria-hidden="true"><defs><marker id="flowArrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0 0 L6 3.5 L0 7" fill="none" stroke="#91ad91" stroke-width="1.5"/></marker><marker id="conditionalArrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0 0 L6 3.5 L0 7" fill="none" stroke="#e8bc72" stroke-width="1.5"/></marker></defs>${layout.edges.map(edge=>{const p=edgeGeometry(edge,layout);if(!p)return '';return `<g class="graph-edge ${edge.kind||'normal'} ${layout.nodes.some(n=>(n.id===edge.from||n.id===edge.to)&&!routeIds().has(n.stage))?'dimmed':''}"><path d="${p.d}" marker-end="url(#${edge.kind==='conditional'?'conditionalArrow':'flowArrow'})"/>${edge.label?`<text x="${p.x}" y="${p.y}" text-anchor="middle">${esc(edge.label)}</text>`:''}</g>`;}).join('')}</svg>${layout.nodes.map(graphNode).join('')}</div></div>`;
}
function fitWorkflow(){
  const viewport=qs('#flowViewport');if(!viewport||!graphLayout){zoom=1;panX=0;panY=0;applyTransform();return;}
  const r=viewport.getBoundingClientRect();zoom=Math.max(.12,Math.min(1,(r.width-24)/graphLayout.w,(r.height-20)/graphLayout.h));panX=(r.width-graphLayout.w*zoom)/2;panY=(r.height-graphLayout.h*zoom)/2;applyTransform();
}
function queueGraphFit(){if(!graphNeedsFit||!['overview','process'].includes(activeView))return;graphNeedsFit=false;requestAnimationFrame(fitWorkflow);}
function focusGraphStage(id){const viewport=qs('#flowViewport'),nodes=graphLayout?.nodes.filter(n=>n.stage===id);if(!viewport||!nodes?.length)return;const x=Math.min(...nodes.map(n=>n.x))-14,y=Math.min(...nodes.map(n=>n.y))-20,w=Math.max(...nodes.map(n=>n.x+n.w))-x+14,h=Math.max(...nodes.map(n=>n.y+n.h))-y+20,r=viewport.getBoundingClientRect();zoom=Math.min(1,(r.width-24)/w,(r.height-24)/h);panX=(r.width-w*zoom)/2-x*zoom;panY=(r.height-h*zoom)/2-y*zoom;applyTransform();}
function openExceptionContext(){
  if(unsavedStageChanges()&&!confirm('Discard the changes you have not saved before inspecting exceptions?'))return;
  editDraft=null;stepDraft=null;detailTab='exceptions';inspectorOpen=true;detailsMode='pinned';
  qs('#detailDialog').close();saveWorkspacePreferences();
  // Preserve the expanded map if the user was already exploring subprocesses.
  if(journeyLens!=='whole')journeyLens='branches';
  navigate('overview');
}
function renderExceptionDetails(s){
  const exceptions=EXCEPTION_PATHS.filter(e=>e.from===s.id);
  return `<section class="exception-context" data-exception-context="${s.id}"><h3>Where can this stage fail or return?</h3><p class="form-hint">The map selection and this panel refer to stage ${s.id}. Events come from the working model; exact return and hold routes remain proposed.</p>${exceptions.length?exceptions.map(edge=>`<article class="exception-item" data-outcome="${edge.from==='12'&&edge.to==='04'?'growth':edge.to==='hold'?'hold':'rework'}"><span class="tag open">Proposed path</span><strong>${esc(edge.label)}</strong>${edge.to==='hold'?'<p class="exception-destination">Hold / exit / responsible route to agree</p>':`<button class="exception-destination" data-exception-target="${edge.to}" aria-label="Highlight proposed return stage ${edge.to}: ${esc(stageById(edge.to).title)}">${edge.to===s.id?'Resolve within this stage':`Proposed return to ${edge.to} &middot; ${esc(stageReferenceName(stageById(edge.to)))}`} <span aria-hidden="true">&#8599;</span></button>`}<small class="exception-source">Source: Operating model ${esc(edge.source)}</small></article>`).join(''):'<div class="exception-empty"><strong>No exception route mapped for this stage yet.</strong><p>This is a mapping gap, not proof that the stage cannot fail. Review its decision gates and open questions.</p><button class="btn" data-detail-tab="governance">Review decision gates</button></div>'}<details class="all-exceptions"><summary>Browse all ${EXCEPTION_PATHS.length} mapped exception situations</summary>${EXCEPTION_PATHS.map(e=>`<button data-stage="${e.from}" data-open-tab="exceptions">${e.from} &middot; ${esc(e.label)}</button>`).join('')}</details><p class="form-hint">Hover, focus or select a return destination to highlight it on the map. Business-route choices remain in Business paths.</p></section>`;
}
function highlightExceptionTarget(id){
  qsa('.workflow-node').forEach(node=>node.classList.toggle('rework-target',node.dataset.stage===id));
}
function renderProcessExplorer(){
  if(!expandedStages.size){graphLayout=lifecycleLayout();graphLayout.nodes.forEach(node=>{node.expandable=true;});}
  else{
    const nodes=[],edges=[],rowOffsets=[];let offset=0;
    for(let row=0;row<Math.ceil(stages.length/3);row++){rowOffsets.push(offset);const height=Math.max(180,...stages.slice(row*3,row*3+3).map(s=>expandedStages.has(s.id)?8+Math.ceil(s.steps.length/3)*130+(showExceptions&&EXCEPTION_PATHS.some(e=>e.from===s.id)?77:0):155));offset+=height+50;}
    for(let i=0;i<stages.length;i++){
      const s=stages[i],row=Math.floor(i/3),col=row%2?2-i%3:i%3,x=24+col*1120,y=52+rowOffsets[row];
      nodes.push({id:s.id,stage:s.id,x,y,w:240,h:132,kind:'stage',expandable:true});
      if(i)edges.push({from:stages[i-1].id,to:s.id,kind:'spine'});
      if(expandedStages.has(s.id)){
        const topology=subprocessTopology(s);let previous=null;
        s.steps.forEach((step,index)=>{const childRow=Math.floor(index/3),childCol=childRow%2?2-index%3:index%3,id=`${s.id}.${index}`;nodes.push({id,stage:s.id,index,x:x+306+childCol*215,y:y+8+childRow*130,w:190,h:110,kind:'step'});if(topology.choices)edges.push({from:s.id,to:id,kind:'tree'});else if(index===topology.optional)edges.push({from:s.id,to:id,kind:'conditional',bend:'tree',label:'When required · proposed'});else{edges.push({from:previous||s.id,to:id,kind:previous?'normal':'tree'});previous=id;}});
        if(showExceptions){const bottom=y+8+Math.ceil(s.steps.length/3)*130+12;EXCEPTION_PATHS.filter(e=>e.from===s.id).forEach((e,index)=>{const id=`exception-${s.id}-${index}`;nodes.push({id,stage:s.id,kind:'exception',x:x+306+index*255,y:bottom,w:235,h:65,label:e.label,target:e.to==='hold'?'Hold / exit / route to agree':e.to===s.id?'Rework in this stage':`Proposed return to ${e.to} · ${STAGE_SHORT[e.to]}`});edges.push({from:s.id,to:id,kind:'tree'});if(e.to!=='hold')edges.push({from:id,to:e.to,kind:'conditional',bend:'return'});});}
      }
    }
    graphLayout={nodes,edges,w:Math.max(...nodes.map(n=>n.x+n.w))+30,h:Math.max(...nodes.map(n=>n.y+n.h))+30};
  }
  return `<section class="panel full workflow-panel process-panel"><div class="panel-head"><div><h2>Explore stages and subprocesses together.</h2><p>The same Journey, expanded. Filter stage mappings, then focus or zoom into the work.</p></div>${sourceTag()}</div>${workflowToolbar()}${workflowRoutebar(true)}${renderCanvas(graphLayout)}<div class="canvas-note">${stages.length} stages · ${stages.reduce((n,s)=>n+s.steps.length,0)} subprocesses · ${expandedStages.size} stages expanded. Filters highlight mapped stages and their children; they do not prescribe every step. Fit shows structure; zoom to read.</div>${graphFooter()}</section>`;
}

function stageReferenceName(stage){return stage.title===D.stages.find(s=>s.id===stage.id)?.title?STAGE_SHORT[stage.id]:stage.title;}
function routeStageReference(id){const s=stageById(id);return `<span class="route-stage-ref" style="--stage-color:${WORKSTREAMS[s.group]?.[1]||'#9bc99d'}"><span>${s.id}</span><small>${esc(stageReferenceName(s))}</small></span>`;}
function renderRouteStageStrip(){return `<div class="route-stage-strip" role="group" aria-label="Trace route milestones to lifecycle stages">${stages.map(s=>`<button class="route-stage-key" data-trace-stage="${s.id}" data-related-stage="${s.id}" aria-pressed="${tracedStageId===s.id}" style="--stage-color:${WORKSTREAMS[s.group]?.[1]||'#9bc99d'}" title="Trace ${s.id} · ${esc(s.title)}"><span>${s.id}</span><strong>${esc(stageReferenceName(s))}</strong></button>`).join('')}</div>`;}
function updateRouteTrace(id=tracedStageId){
  const panel=qs('.business-paths-panel');if(!panel)return;
  panel.classList.toggle('is-tracing',Boolean(id));
  qsa('[data-related-stage]',panel).forEach(item=>item.classList.toggle('is-related',item.dataset.relatedStage===id));
  qsa('[data-trace-stage]',panel).forEach(item=>item.setAttribute('aria-pressed',String(item.dataset.traceStage===tracedStageId)));
  const hint=qs('#routeTraceHint');
  if(id){const count=qsa(`.route-step[data-related-stage="${id}"]`,panel).length;hint.textContent=`${id} · ${stageById(id).title} — ${count?`${count} route milestone${count===1?'':'s'} mapped here`:'no route milestone explicitly mapped here'}. Same lifecycle record, route-specific wording.`;}
  else hint.textContent='Each milestone names its lifecycle stage. Hover or focus to trace links; select a stage above to keep the highlight.';
}

function subprocessTopology(s){const marked=s.steps.findIndex(step=>step.flowKind==='conditional');return {choices:s.id==='05',optional:marked>=0?marked:s.id==='11'?s.steps.findIndex(step=>/warranty|\brma\b/i.test(step.title)):s.id==='09'?s.steps.findIndex(step=>/escalat.*exception/i.test(step.title)):-1};}
function subprocessCard(s,i,choice=false){const item=s.steps[i],routeTone=choice?D.stages.find(stage=>stage.id==='05').steps.findIndex(step=>step.title===item.title):-1;return `<button class="subprocess-card ${activeSubstep===i?'active':''}" data-substep-select="${i}" ${routeTone>=0?`data-route-tone="${routeTone}"`:""}><span>${choice?'OPTION':'STEP'} ${String(i+1).padStart(2,'0')}</span><strong>${esc(item.title)}</strong><small>${esc(item.owner)}</small></button>`;}
function sequenceFlow(s,indices){return indices.map((index,position)=>{
  const row=Math.floor(position/2),column=row%2?(position%2?1:2):(position%2?2:1),direction=position%2?'down':row%2?'back':'across';
  return `<div class="sequence-cell" style="grid-column:${column};grid-row:${row+1}">${subprocessCard(s,index)}${position<indices.length-1?`<span class="sequence-arrow ${direction}" aria-hidden="true">${direction==='down'?'&#8595;':direction==='back'?'&#8592;':'&#8594;'}</span>`:''}</div>`;
}).join('');}
function renderSubprocesses(){
  const s=getStage();activeSubstep=Math.max(0,Math.min(activeSubstep,s.steps.length-1));
  if(stepDraft)return `<h3>${stepIndex===-1?'Add a subprocess':'Edit subprocess'}</h3><form id="stepForm">${field('title','Step title',stepDraft.title,0,true)}${field('owner','Owner / participants',stepDraft.owner)}${field('detail','Detailed activity',stepDraft.detail,5)}${stepIndex!==-1?'<button class="text-btn" type="button" data-action="delete-step" style="color:var(--red)">Remove this subprocess</button>':''}</form>`;
  const controls=`<div class="subprocess-view-bar"><div class="chips"><button class="chip ${subprocessView==='flow'?'active':''}" data-subprocess-view="flow">Flow</button><button class="chip ${subprocessView==='list'?'active':''}" data-subprocess-view="list">List</button></div><button class="btn" data-action="add-step">Add subprocess</button></div>`;
  const questions=`<details class="step-questions"><summary>Stage decisions & open questions (${s.questions.length})</summary>${s.questions.map(q=>`<div class="open-question">${esc(q)}</div>`).join('')}${list(s.gates)}</details>`;
  const topology=subprocessTopology(s);
  if(subprocessView==='list')return `${controls}<p class="form-hint">${topology.choices?'These are alternative or combinable route choices, not sequential activities.':'Recorded subprocesses. Conditional activities are marked; a list does not imply every gate succeeds.'}</p>${s.steps.map((step,i)=>`<div class="substep"><span class="substep-number">${String(i+1).padStart(2,'0')}</span><div><h4>${esc(step.title)}</h4>${i===topology.optional?tag('proposed','When required'):''}<p>${esc(step.detail)}</p><small>${esc(step.owner)}</small></div><button class="text-btn" data-edit-step="${i}" aria-label="Edit subprocess ${i+1}">Edit</button></div>`).join('')}${questions}`;
  const step=s.steps[activeSubstep],indices=s.steps.map((_,i)=>i),main=indices.filter(i=>i!==topology.optional);
  const diagram=topology.choices?`<div class="choice-root">Choose one or more business paths</div><div class="subprocess-flow choice-flow">${indices.map(i=>subprocessCard(s,i,true)).join('')}</div>`:`<div class="subprocess-flow" aria-label="Subprocess sequence; follow the numbered cards across each row">${sequenceFlow(s,main)}</div>${topology.optional>=0?`<div class="conditional-subprocess"><span>${s.id==='11'?'If a warranty / RMA case requires it':'If a logistics exception occurs'} · proposed connection</span>${subprocessCard(s,topology.optional)}</div>`:''}`;
  return `${controls}<p class="form-hint">${topology.choices?'The recorded route options branch here; they do not happen in sequence. Select an option to read or edit it.':'Select a card to read or edit it. Routine sequence and conditional handling are separate; detailed routing remains a workshop model.'}</p>${diagram}<section class="selected-subprocess"><div class="eyebrow">${topology.choices?'OPTION':'SUBPROCESS'} ${activeSubstep+1} / ${s.steps.length}</div><h3>${esc(step.title)}</h3><p>${esc(step.detail)}</p><div class="detail-chip">${esc(step.owner)}</div><button class="btn" data-edit-step="${activeSubstep}">Edit subprocess</button></section>${questions}`;
}

function contributionFor(stage,actor){return stage.roleContributions?.[actor]||{activity:'',notes:'',reviewState:'unreviewed'};}
function contributionDirty(){const form=qs('#contributionForm');if(!form||!contributionStage)return false;const before=contributionFor(stageById(contributionStage),contributionActor),data=new FormData(form);return ['activity','notes','reviewState'].some(key=>String(data.get(key)||'')!==before[key]);}
function closeContribution(){if(contributionDirty()&&!confirm('Discard the participation note changes you have not saved?'))return false;qs('#contributionDialog').close();return true;}
function renderResponsibilityMap(){
  return `<section class="panel full"><div class="panel-head"><div><h2>Who contributes at each handoff?</h2><p>Stage headers open the process. Cells open that actor's tasks and working notes. An empty cell means unmapped, not absent.</p></div>${tag('proposed','Illustrative participation')}</div><div class="responsibility-tools"><div class="chips"><button class="chip ${roleLens==='workstream'?'active':''}" data-role-lens="workstream">By workstream</button><button class="chip ${roleLens==='review'?'active':''}" data-role-lens="review">Note review status</button></div><span>Click any cell to add context</span></div><div class="body matrix-body"><div class="matrix-scroll"><div class="responsibility-map"><div class="map-axis map-corner">PARTICIPANTS / STAGE</div>${stages.map(s=>`<button class="map-axis named-stage" data-stage="${s.id}" style="--workstream:${WORKSTREAMS[s.group]?.[1]||'#9bc99d'}" title="${esc(s.title)}"><span>${s.id}</span><strong>${esc(STAGE_SHORT[s.id])}</strong></button>`).join('')}${D.roles.map(([actor,items],actorIndex)=>{const key=ACTORS[actorIndex][0];return `<div class="actor-name">${esc(actor)}<small>${items.length} source touchpoints</small></div>${stages.map(s=>{const tasks=items.filter(item=>item[1]===s.id),note=contributionFor(s,key), hasCustom=Boolean(note.activity.trim()),hasNote=Boolean(note.notes.trim()||hasCustom||note.reviewState!=='unreviewed'),color=roleLens==='workstream'?(WORKSTREAMS[s.group]?.[1]||'#9bc99d'):({unreviewed:'#6b7b70',needs_review:'#e8bc72',reviewed:'#acd76f'}[note.reviewState]);return `<button class="participation ${tasks.length||hasCustom?'present':'unmapped'} ${hasNote?'annotated':''}" data-role="${key}" data-role-stage="${s.id}" style="--cell-color:${color}" title="${esc(actor)}: ${esc(tasks.length?tasks.map(t=>t[0]).join('; '):'No source touchpoint mapped')}" aria-label="${esc(actor)}, ${esc(s.title)}: ${tasks.length?'view tasks and notes':'add working contribution'}"><span>${hasCustom&&!tasks.length?'+':''}</span>${hasNote?'<i class="note-mark" aria-label="Working note recorded"></i>':''}</button>`;}).join('')}`;}).join('')}</div></div></div><div class="workstream-legend">${roleLens==='workstream'?Object.values(WORKSTREAMS).map(([name,color])=>`<span><i style="background:${color}"></i>${name}</span>`).join(''):'<span><i style="background:#6b7b70"></i>Unreviewed / no note</span><span><i style="background:#e8bc72"></i>Needs review</span><span><i style="background:#acd76f"></i>Reviewed note</span>'}<span class="note-key">Corner = note · + = added activity</span></div><div class="takeaway"><strong>Color comes from existing workstream groups or your note review state.</strong> Neither assigns contractual accountability or an approved RACI.</div></section>`;
}
function openContribution(actor,id){
  if(unsavedStageChanges()&&!confirm('Discard the changes you have not saved before opening a participation note?'))return;
  editDraft=null;stepDraft=null;detailTab='overview';if(detailsMode==='pinned'&&inspectorOpen)renderDrawer();
  contributionActor=actor;contributionStage=id;const s=stageById(id),index=ACTORS.findIndex(a=>a[0]===actor),note=contributionFor(s,actor),tasks=D.roles[index][1].filter(item=>item[1]===id);const dialog=qs('#contributionDialog');
  dialog.innerHTML=`<div class="drawer-head"><div><div class="eyebrow">PARTICIPATION NOTE · STAGE ${s.id}</div><h2 id="contributionTitle">${esc(ACTORS[index][1])}</h2><p class="drawer-owner">${esc(s.title)}</p></div><button class="icon-btn" data-contribution-close aria-label="Close participation note">×</button></div><div class="help-body"><h3>Source touchpoints</h3>${tasks.length?list(tasks.map(task=>task[0])):'<p>No activity is mapped in the original matrix. This is a mapping gap, not evidence that the actor is uninvolved.</p>'}<form id="contributionForm">${field('activity','Additional task / handoff (working note)',note.activity,3)}${field('notes','Comments / questions for this actor and stage',note.notes,4)}<label class="field"><span>Review state of this note</span><select name="reviewState">${[['unreviewed','Unreviewed'],['needs_review','Needs review'],['reviewed','Reviewed note']].map(([value,label])=>`<option value="${value}" ${note.reviewState===value?'selected':''}>${label}</option>`).join('')}</select></label><p class="form-hint">Browser-local workshop annotation, included in JSON export. Reviewed note does not mean the process or contract is approved.</p><div class="help-actions"><button class="btn primary" type="submit">Save note</button><button class="btn" type="button" data-contribution-close>Cancel</button><button class="btn ghost" type="button" data-contribution-stage="${s.id}">Open stage</button></div></form></div>`;
  dialog.oncancel=event=>{if(contributionDirty()&&!confirm('Discard the participation note changes you have not saved?'))event.preventDefault();};
  dialog.showModal();
}
function validateContributions(value){if(value===undefined)return;if(!value||typeof value!=='object'||Array.isArray(value))throw Error('Role contributions must be an actor-keyed object.');for(const [actor,note] of Object.entries(value)){if(!ACTORS.some(a=>a[0]===actor)||!note||typeof note.activity!=='string'||typeof note.notes!=='string'||!['unreviewed','needs_review','reviewed'].includes(note.reviewState))throw Error('A role contribution needs a known actor, text activity/notes and a valid note review state.');}}

document.addEventListener('click',event=>{
  const t=event.target.closest('button,a');if(!t)return;
  if(t.dataset.detailsMode){setDetailsMode(t.dataset.detailsMode);event.stopImmediatePropagation();return;}
  if(t.dataset.journeyLens){if(t.dataset.journeyLens==='branches')openExceptionContext();else{journeyLens=t.dataset.journeyLens;navigate('overview');}event.stopImmediatePropagation();return;}
  if(t.dataset.exceptionTarget){highlightExceptionTarget(t.dataset.exceptionTarget);event.stopImmediatePropagation();return;}
  if(t.dataset.traceStage){tracedStageId=tracedStageId===t.dataset.traceStage?null:t.dataset.traceStage;updateRouteTrace();event.stopImmediatePropagation();return;}
  if(t.dataset.expandStage){const id=t.dataset.expandStage;const expanding=!expandedStages.has(id);expanding?expandedStages.add(id):expandedStages.delete(id);graphNeedsFit=!expanding;render();if(expanding)requestAnimationFrame(()=>focusGraphStage(id));event.stopImmediatePropagation();return;}
  if(t.dataset.graphStep!==undefined){openStage(t.dataset.processStage,'steps',Number(t.dataset.graphStep));event.stopImmediatePropagation();return;}
  if(t.dataset.graphAction){if(t.dataset.graphAction==='expand-all')expandedStages=new Set(stages.map(s=>s.id));if(t.dataset.graphAction==='collapse-all')expandedStages.clear();if(t.dataset.graphAction==='actual-size'){zoom=1;panX=18;panY=18;applyTransform();}else if(t.dataset.graphAction==='focus-stage')focusGraphStage(selectedId);else{graphNeedsFit=true;render();}event.stopImmediatePropagation();return;}
  if(t.dataset.subprocessView){subprocessView=t.dataset.subprocessView;saveWorkspacePreferences();renderDrawer();event.stopImmediatePropagation();return;}
  if(t.dataset.substepSelect!==undefined){activeSubstep=Number(t.dataset.substepSelect);renderDrawer();event.stopImmediatePropagation();return;}
  if(t.dataset.roleLens){roleLens=t.dataset.roleLens;render();event.stopImmediatePropagation();return;}
  if(t.dataset.role){openContribution(t.dataset.role,t.dataset.roleStage);event.stopImmediatePropagation();return;}
  if(t.hasAttribute('data-contribution-close')){closeContribution();event.stopImmediatePropagation();return;}
  if(t.dataset.contributionStage){if(closeContribution())openStage(t.dataset.contributionStage);event.stopImmediatePropagation();return;}
});
document.addEventListener('pointerover',event=>{const destination=event.target.closest('[data-exception-target]');if(destination)highlightExceptionTarget(destination.dataset.exceptionTarget);const target=event.target.closest('[data-related-stage]');if(target)updateRouteTrace(target.dataset.relatedStage);});
document.addEventListener('pointerout',event=>{const target=event.target.closest('[data-related-stage]');if(target&&!target.contains(event.relatedTarget)){const next=event.relatedTarget?.closest?.('[data-related-stage]');const focused=document.activeElement?.closest?.('[data-related-stage]');updateRouteTrace(next?.dataset.relatedStage||focused?.dataset.relatedStage||tracedStageId);}});
document.addEventListener('focusin',event=>{const destination=event.target.closest('[data-exception-target]');if(destination)highlightExceptionTarget(destination.dataset.exceptionTarget);const target=event.target.closest('[data-related-stage]');if(target)updateRouteTrace(target.dataset.relatedStage);});
document.addEventListener('focusout',event=>{if(event.target.closest('[data-related-stage]'))updateRouteTrace(event.relatedTarget?.closest?.('[data-related-stage]')?.dataset.relatedStage||tracedStageId);});
document.addEventListener('change',event=>{if(event.target.id==='showExceptions'){showExceptions=event.target.checked;graphNeedsFit=true;render();}});
document.addEventListener('submit',event=>{if(event.target.id!=='contributionForm')return;event.preventDefault();const data=new FormData(event.target),updated=clone(stageById(contributionStage));updated.roleContributions??={};updated.roleContributions[contributionActor]={activity:String(data.get('activity')||'').trim(),notes:String(data.get('notes')||'').trim(),reviewState:String(data.get('reviewState'))};const next=stages.map(s=>s.id===updated.id?updated:s);validateStages(next);stages=next;const saved=persist();qs('#contributionDialog').close();render();if(saved)toast('Participation note saved in this browser and included in JSON export.');});
window.addEventListener('resize',()=>{if(['overview','process'].includes(activeView))fitWorkflow();});
