'use strict';

const D = {stages:DEFAULT_STAGES, paths:PATHS, roles:ROLE_ROWS};
const APP_STORAGE_KEY = 'genesyslabs-operating-blueprint-v04';
const qs = (selector, root=document) => root.querySelector(selector);
const qsa = (selector, root=document) => [...root.querySelectorAll(selector)];
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clone = value => structuredClone(value);
const STATUSES = {confirmed:'Confirmed', proposed:'Proposed', open:'Open decision', needs_review:'Needs review'};
const VIEWS = {
  overview:{name:'Journey', kicker:'CUSTOMER TO OPERATIONS', title:'See the whole journey.', sub:'Twelve stages. One connected relationship, from first contact to renewal.', icon:'M3 5h6v5H3z M15 5h6v5h-6z M9 15h6v5H9z M6 10v2h12v-2 M12 12v3'},
  branches:{name:'Business paths', kicker:'ONE OPPORTUNITY, DIFFERENT ROUTES', title:'Choose the right path.', sub:'Infrastructure, software, consulting or a coordinated combination.', icon:'M5 4v16 M5 7h8a5 5 0 0 1 5 5v8 M13 4h7v6 M2 4h6 M15 20h6'},
  roles:{name:'People & handoffs', kicker:'AUSTRIA · INDIA · PARTNERS', title:'Make responsibilities visible.', sub:'Who participates, where they contribute, and what gets handed over.', icon:'M2 6h20 M2 12h20 M2 18h20 M6 3v6 M15 9v6 M10 15v6'},
  money:{name:'Contracts & money', kicker:'COMMERCIAL DESIGN', title:'Keep the flows distinct.', sub:'Contracts, invoices and payment recipients are separate decisions.', icon:'M3 5h18v14H3z M3 9h18 M7 14h4 M15 14h2'},
  logistics:{name:'Delivery & support', kicker:'PHYSICAL FULFILMENT', title:'Follow the delivery.', sub:'Two shipment choices, with explicit handoffs and a return path.', icon:'M2 5h12v12H2z M14 9h4l4 4v4h-8 M5 17v3h3v-3 M16 17v3h3v-3'},
  decisions:{name:'Open decisions', kicker:'QUESTIONS FOR THE WORKSHOP', title:'Know what needs agreement.', sub:'Existing questions, their process context, and the people involved.', icon:'M12 3 22 21H2z M12 9v5 M12 17v1'}
};
function locationState(){const hash=location.hash.slice(1);if(hash==='process'||hash==='overview/whole')return {view:'overview',lens:'whole'};if(hash==='overview/branches')return {view:'overview',lens:'branches'};return {view:Object.hasOwn(VIEWS,hash)?hash:'overview',lens:'lifecycle'};}
const initialLocation=locationState();
let activeView=initialLocation.view;
journeyLens=initialLocation.lens;
let selectedId='05', routeFilter='all', contractMode='hardware', softwareMode='referral', shippingMode='staging';
let questionStage='all', questionStatus='all', questionPage=0;
let detailTab='overview', editPane='basics', editDraft=null, stepDraft=null, stepIndex=null;
if(journeyLens==='branches'){detailsMode='pinned';inspectorOpen=true;detailTab='exceptions';}
let zoom=1, panX=0, panY=0, dragStart=null, toastTimer;
let loadedLegacy=false, storageUnavailable=false;
let stages = loadStages();

function validateStages(input) {
  if (!Array.isArray(input) || input.length!==D.stages.length) throw Error('A blueprint must contain the twelve lifecycle stages.');
  const expected=new Set(D.stages.map(s=>s.id)), found=new Set();
  for (const stage of input) {
    if (!stage || typeof stage!=='object' || !expected.has(stage.id) || found.has(stage.id)) throw Error('Stage IDs must be unique and match 01–12.');
    found.add(stage.id);
    for (const key of ['title','owner','summary','finance','logistics']) if (typeof stage[key]!=='string') throw Error(`Stage ${stage.id}: ${key} must be text.`);
    if (!stage.title.trim() || !Object.hasOwn(STATUSES,stage.status)) throw Error(`Stage ${stage.id}: title or status is invalid.`);
    if (stage.notes!==undefined && typeof stage.notes!=='string') throw Error(`Stage ${stage.id}: notes must be text.`);
    for (const key of ['outputs','docs','gates','questions']) if (!Array.isArray(stage[key]) || !stage[key].every(v=>typeof v==='string')) throw Error(`Stage ${stage.id}: ${key} must be a list of text.`);
    if (!Array.isArray(stage.steps) || !stage.steps.length || stage.steps.length>200 || !stage.steps.every(s=>s && typeof s.title==='string' && s.title.trim() && typeof s.owner==='string' && typeof s.detail==='string')) throw Error(`Stage ${stage.id}: subprocesses need a title, owner and detail, with at least one step.`);
    if(stage.steps.some(step=>step.flowKind!==undefined&&!['sequence','choice','conditional'].includes(step.flowKind)))throw Error(`Stage ${stage.id}: invalid subprocess flow kind.`);
    validateContributions(stage.roleContributions);
    if (stage.customFields!==undefined) {
      if (!Array.isArray(stage.customFields) || stage.customFields.length>50) throw Error('Custom fields must be a list of at most 50 fields.');
      const labels=new Set(), ids=new Set();
      for (const field of stage.customFields) {
        if (!field || typeof field.id!=='string' || typeof field.label!=='string' || !field.label.trim() || typeof field.value!=='string' || labels.has(field.label.trim().toLowerCase()) || ids.has(field.id)) throw Error('Custom fields need unique IDs and labels, and text values.');
        labels.add(field.label.trim().toLowerCase()); ids.add(field.id);
      }
    }
  }
  return clone(input);
}
function loadStages() {
  for (const key of [APP_STORAGE_KEY, STORAGE_KEY]) {
    try {const raw=localStorage.getItem(key); if(raw){const result=validateStages(JSON.parse(raw)); loadedLegacy=key===STORAGE_KEY;return result;}}
    catch(error) {storageUnavailable=true;}
  }
  return clone(D.stages);
}
function persist() {
  try {localStorage.setItem(APP_STORAGE_KEY,JSON.stringify(stages)); storageUnavailable=false; qs('#saveStatus').textContent='Saved in this browser';qs('#saveStatus').classList.remove('unsaved');return true;}
  catch(error) {storageUnavailable=true;qs('#saveStatus').textContent='Not saved · export a backup';qs('#saveStatus').classList.add('unsaved');toast('Browser storage is unavailable. Your changes remain in this session; export a backup.');return false;}
}
function toast(message){qs('#toast').textContent=message;qs('#toast').hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>{qs('#toast').hidden=true;},5000);}
const stageById=id=>stages.find(s=>s.id===id);
const getStage=()=>stageById(selectedId);
const tag=(status,label)=>`<span class="tag ${Object.hasOwn(STATUSES,status)?status:'proposed'}">${esc(label || STATUSES[status] || 'Proposed')}</span>`;
const list=items=>items.length?`<ul class="detail-list">${items.map(item=>`<li>${esc(item)}</li>`).join('')}</ul>`:'<p>No items recorded.</p>';
const sourceTag=()=>tag('proposed','Working model');
function routeChips(includeAll=true){return `<div class="chips route-filters">${includeAll?`<button class="chip ${routeFilter==='all'?'active':''}" data-route="all" aria-pressed="${routeFilter==='all'}">All routes</button>`:''}${D.paths.map((path,i)=>`<button class="chip ${routeFilter===String(i)?'active':''}" data-route="${i}" aria-pressed="${routeFilter===String(i)}">${esc(['Infrastructure','Software','Consulting','Combined'][i])}</button>`).join('')}</div>`;}
function routeIds(){if(routeFilter==='all')return new Set(stages.map(s=>s.id));return new Set(['01','02','03','04','05',...D.paths[Number(routeFilter)].steps.map(step=>step[1])]);}

function renderNav(){qs('#nav').innerHTML=Object.entries(VIEWS).map(([id,view])=>`<a class="nav-link ${id===activeView?'active':''}" href="#${id}" ${id===activeView?'aria-current="page"':''}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${view.icon}"/></svg><span>${view.name}</span>${id==='decisions'?`<span class="nav-count">${stages.reduce((n,s)=>n+s.questions.length,0)}</span>`:''}</a>`).join('');}
function renderMetrics(){
  const count=stages.reduce((n,s)=>n+s.questions.length,0);
  qs('#metrics').innerHTML=`<div class="metric"><div><div class="metric-label">Lifecycle stages</div><div class="metric-value">${stages.length}</div><div class="metric-note">First contact to renewal</div></div><div class="spark" title="One marker per lifecycle stage" aria-hidden="true">${stages.map(()=>'<i style="height:16px;width:3px"></i>').join('')}</div></div><div class="metric"><div><div class="metric-label">Business routes</div><div class="metric-value">${D.paths.length}</div><div class="metric-note">One or more per opportunity</div></div><span class="metric-symbol" aria-hidden="true">A–D</span></div><div class="metric"><div><div class="metric-label">Shipment choices</div><div class="metric-value">2</div><div class="metric-note">Austria staging or direct</div></div><span class="metric-symbol" aria-hidden="true">AT / IN</span></div><button class="metric metric-warning" data-action="decisions"><div><div class="metric-label">Open questions</div><div class="metric-value">${count}</div><div class="metric-note">Recorded in the current draft</div></div><span class="metric-symbol" aria-hidden="true">?</span></button>`;
}
function render(){
  if(editDraft)captureForm();
  if(stepDraft)captureStepDraft();
  renderNav();renderMetrics();document.body.dataset.view=activeView;
  const view=VIEWS[activeView];qs('#viewTitle').textContent=view.title;qs('#viewKicker').textContent=view.kicker;qs('#viewSub').textContent=view.sub;
  const pinned=detailsMode==='pinned'&&inspectorOpen;
  qs('#viewHost').classList.toggle('with-pinned',pinned);
  qs('#viewHost').innerHTML=({overview:renderJourney,branches:renderBranches,roles:renderRoles,money:renderMoney,logistics:renderLogistics,decisions:renderDecisions}[activeView])()+(pinned?'<aside id="pinnedInspector" class="pinned-inspector" aria-label="Pinned stage detail"></aside>':'');
  if(pinned)renderDrawer();applyTransform();queueGraphFit();updateRouteTrace();
}
function navigate(view){
  if(view==='process'){view='overview';journeyLens='whole';}
  if(!Object.hasOwn(VIEWS,view))return;
  activeView=view;graphNeedsFit=true;
  const hash=view==='overview'&&journeyLens!=='lifecycle'?`overview/${journeyLens}`:view;
  if(location.hash!==`#${hash}`)history.pushState(null,'',`#${hash}`);
  render();
}
function renderJourney(){return renderWorkflowJourney();}

function renderBranches(){return `<section class="panel full business-paths-panel"><div class="panel-head"><div><h2>Which path fits the opportunity?</h2><p>Route-specific milestones, mapped to the same twelve lifecycle stages.</p></div>${sourceTag()}</div>${routeChips()}${renderRouteStageStrip()}<p class="route-trace-hint" id="routeTraceHint"></p><div class="body route-rows">${D.paths.map((p,i)=>`<div data-route-index="${i}" class="route-row ${routeFilter===String(i)?'route-focused':routeFilter!=='all'?'route-muted':''}"><div class="route-label"><span class="route-marker">ROUTE ${'ABCD'[i]}</span><b>${esc(p.label.split(' / ')[1])}</b><small>${esc(p.caption)}</small></div><div class="route-steps">${p.steps.map(([title,id,detail])=>`<button class="route-step" data-stage="${id}" data-related-stage="${id}" title="${esc(title)}: ${esc(detail)}. Opens lifecycle stage ${id} · ${esc(stageById(id).title)}" aria-label="${esc(title)}. Stage ${id}: ${esc(stageById(id).title)}. Open stage details.">${routeStageReference(id)}<b>${esc(title)}</b><small class="route-milestone-detail">${esc(detail)}</small></button>`).join('')}</div></div>`).join('')}</div><div class="takeaway"><strong>Different route labels, shared lifecycle records.</strong> These are the existing milestone mappings, not additional stages or an exhaustive execution plan.</div></section>`;}
function renderRoles(){return renderResponsibilityMap();}
const COMMERCIAL={
  hardware:{title:'Hardware order',nodes:[['CUSTOMER','EU customer','Orders the solution','Austria-facing proposal and PO','07'],['AUSTRIA','Genesys Austria','Contracts & invoices','Default customer-facing entity','07'],['INDIA','India delivery entity','Supplies & builds','Separate supply terms to agree','08']],money:['Customer milestones','Austria invoice / collection','India supply settlement'],note:'A customer contract with Austria does not automatically authorize advance payments to India.',checks:['Advance-payment recipient','Inter-entity supply terms','Acceptance and warranty obligations']},
  consulting:{title:'Consulting engagement',nodes:[['CUSTOMER','EU customer','Agrees assessment scope','Fee and deliverable before billable work','06'],['AUSTRIA','Genesys Austria','Signs & invoices','Proposed consulting model','07'],['EXPERTISE','Technical team','Delivers the analysis','Allocation to be agreed','06']],money:['Agreed consulting fee','Invoice and receipt','Potential qualifying purchase credit'],note:'A later purchase credit is an open commercial option, not an automatic refund.',checks:['Assessment fee and scope','Purchase-credit conditions','Invoicing and allocation']},
  referral:{title:'Software · referral alternative',nodes:[['CUSTOMER','EU customer','Buys partner software','Software-only engagement','05'],['KEYVALUE','KeyValue Systems','Contracts directly','Prospective model, not finalized','07'],['GENESYSLABS','GenesysLabs.ai','Introduces the opportunity','Referral terms to agree','05']],money:['Customer pays contracted provider','KeyValue commercial agreement','Agreed referral fee to Genesys'],note:'Referral, prime/reseller and joint delivery are alternative structures; none is a finalized KeyValue policy.',checks:['Referral agreement and attribution','Customer and support ownership','IP, licensing and acceptance']},
  reseller:{title:'Software · prime / reseller alternative',nodes:[['CUSTOMER','EU customer','Contracts for the solution','Scope and acceptance agreed','07'],['AUSTRIA','Genesys Austria','Contracts & invoices','Proposed prime / reseller role','07'],['KEYVALUE','Software partner','Delivers defined scope','Subcontract and support terms','08']],money:['Customer milestones','Austria-facing invoice','Partner subcontract settlement'],note:'This alternative needs explicit partner terms, liability allocation and software acceptance responsibilities.',checks:['Prime/subcontract responsibilities','Software IP and support','Partner commercial terms']},
  joint:{title:'Software · joint solution alternative',nodes:[['CUSTOMER','EU customer','Agrees integrated scope','Single or staged acceptance','07'],['GENESYSLABS','GenesysLabs.ai','Coordinates infrastructure','Lead contract role to agree','08'],['KEYVALUE','Software partner','Delivers application scope','Joint integration responsibilities','10']],money:['Deal-specific customer terms','Explicit responsibility split','Agreed partner settlement'],note:'Joint delivery does not establish a default contract, payment split or warranty owner.',checks:['Lead contractor and interfaces','Integrated acceptance / UAT','Support escalation and renewal']}
};
function flowCards(nodes){return `<div class="flow-nodes" style="--nodes:${nodes.length}">${nodes.map(([,title,subject,detail,id])=>`<button class="flow-card" data-stage="${id}"><strong class="flow-title">${esc(title)}</strong><span class="flow-subject">${esc(subject)}</span><span class="flow-detail">${esc(detail)}</span>${tag('open','Terms to agree')}</button>`).join('')}</div>`;}
function renderMoney(){
  const key=contractMode==='software'?softwareMode:contractMode,m=COMMERCIAL[key];
  return `<section class="panel full"><div class="panel-head"><div><h2>Who agrees, invoices and receives payment?</h2><p>${esc(m.title)} · customer interaction is separate from contractual and money movement.</p></div>${tag('open','Commercial review')}</div>
    <div class="mode-bar"><div class="chips">${[['hardware','Hardware'],['consulting','Consulting'],['software','Software / KeyValue']].map(([key,label])=>`<button class="chip ${key===contractMode?'active':''}" data-contract="${key}" aria-pressed="${key===contractMode}">${label}</button>`).join('')}</div>
    ${contractMode==='software'?`<div class="chips">${[['referral','Referral'],['reseller','Prime / reseller'],['joint','Joint solution']].map(([key,label])=>`<button class="chip ${key===softwareMode?'active':''}" data-software="${key}" aria-pressed="${key===softwareMode}">${label}</button>`).join('')}</div>`:''}</div>
    <div class="body flow-track"><div class="track-caption">CONTRACT & DELIVERY RELATIONSHIPS</div>${flowCards(m.nodes)}
    <div class="money-mini">${m.money.map((label,i)=>`${i?'<span aria-hidden="true">·</span>':''}<div>${esc(label)}</div>`).join('')}</div>
    <div class="checkpoints">${m.checks.map(text=>`<button class="checkpoint" data-stage="07" data-open-tab="governance"><small>OPEN CHECKPOINT</small><b>${esc(text)}</b></button>`).join('')}</div></div>
    <div class="takeaway"><strong>Contracts and cash are separate.</strong> ${esc(m.note)}</div></section>`;
}
const SHIPPING={
  staging:{title:'India to Austria staging, then customer',nodes:[['SUPPLY','India suppliers','Components / OEMs','Procurement and assembly','08'],['BUILD','India operations','Integration & QA','Pack, insure and export','08'],['STAGING','Austria staging','Receive & inspect','Customs, storage and handling','09'],['CUSTOMER','EU customer','Install & accept','Local delivery and handover','10']],note:'Staging is an available workflow choice; receiving capability and deal-specific terms still need validation.',checks:['Importer of record and VAT','Staging, insurance and transit risk','Installation and customer acceptance']},
  direct:{title:'India directly to the customer site',nodes:[['SUPPLY','India suppliers','Components / OEMs','Procurement and assembly','08'],['BUILD','India operations','Integration & QA','Prepare direct shipment','08'],['TRANSIT','Freight & customs','International transport','Broker and local clearance','09'],['CUSTOMER','EU customer site','Direct site delivery','Handling, installation, acceptance','10']],note:'Direct shipping does not determine who imports, invoices or carries warranty responsibility.',checks:['Delivery terms and Incoterms','Importer and customs clearance','Site handling and acceptance']},
  returns:{title:'Incident to repair, replacement and resolution',nodes:[['CUSTOMER','EU customer','Reports incident','Ticket and fault evidence','11'],['SUPPORT','Genesys support','Triage & RMA','Warranty or chargeable repair','11'],['RETURN','Approved return route','Repair or replace','Supplier, carrier or spare stock','11'],['RESOLVE','EU customer','Re-test & close','Confirm service resolution','11']],note:'Reverse logistics has separate responsibilities and costs; the original delivery route does not settle them.',checks:['Warranty and reverse freight','Spare parts and replacement stock','Turnaround and escalation']}
};
function renderLogistics(){const m=SHIPPING[shippingMode];return `<section class="panel full"><div class="panel-head"><div><h2>How does the system reach the customer?</h2><p>${esc(m.title)}</p></div>${tag('open','Logistics review')}</div><div class="chips">${[['staging','Austria staging'],['direct','Direct to customer'],['returns','Returns & RMA']].map(([key,label])=>`<button class="chip ${shippingMode===key?'active':''}" data-shipping="${key}" aria-pressed="${shippingMode===key}">${label}</button>`).join('')}</div><div class="body flow-track"><div class="track-caption">${shippingMode==='returns'?'AFTERSALES PHYSICAL FLOW':'PHYSICAL MOVEMENT · CONTRACT TERMS REMAIN SEPARATE'}</div>${flowCards(m.nodes)}<p class="flow-caption">${esc(m.note)}</p><div class="checkpoints">${m.checks.map(text=>`<button class="checkpoint" data-stage="${shippingMode==='returns'?'11':'09'}" data-open-tab="governance"><small>OPEN CHECKPOINT</small><b>${esc(text)}</b></button>`).join('')}</div></div><div class="takeaway"><strong>Both hardware routes are in scope.</strong> Software-only work does not require physical shipment; contracted support determines the return process.</div></section>`;}
function renderDecisions(){
  const query=qs('#search').value.trim().toLowerCase();
  const questions=stages.filter(s=>(questionStage==='all'||s.id===questionStage)&&(questionStatus==='all'||s.status===questionStatus)).flatMap(s=>s.questions.map((question,index)=>({stage:s,question,index}))).filter(item=>!query||`${item.question} ${item.stage.title} ${item.stage.owner}`.toLowerCase().includes(query));
  const pages=Math.max(1,Math.ceil(questions.length/5));questionPage=Math.max(0,Math.min(questionPage,pages-1));
  const visible=questions.slice(questionPage*5,questionPage*5+5);
  return `<section class="panel full"><div class="panel-head"><div><h2>What do we need to agree next?</h2><p>Questions recorded in the model. Stage owners provide context, not assigned legal approval.</p></div>${tag('open',`${questions.length} questions`)}</div><div class="queue-controls"><select class="compact-select" id="questionStage" aria-label="Filter questions by stage"><option value="all">All stages</option>${stages.map(s=>`<option value="${s.id}" ${questionStage===s.id?'selected':''}>${s.id} · ${esc(s.title)}</option>`).join('')}</select><select class="compact-select" id="questionStatus" aria-label="Filter by stage status"><option value="all">All stage statuses</option>${Object.entries(STATUSES).map(([key,label])=>`<option value="${key}" ${questionStatus===key?'selected':''}>${label}</option>`).join('')}</select><button class="chip" data-action="clear-questions">Clear filters</button></div><div class="body queue">${visible.map(({stage:s,question})=>`<button class="queue-item" data-stage="${s.id}" data-open-tab="governance"><span class="question-number">${s.id}</span><span><span class="question-text">${esc(question)}</span><span class="question-owner" style="display:block">${esc(s.owner)}</span></span><span class="question-source">${esc(s.title)}<br>${tag('open','Open question')}</span></button>`).join('')||'<div class="empty-state"><div><strong>No matching questions.</strong>Try another stage or search term.</div></div>'}</div><div class="queue-footer"><p>${questions.length?`Showing ${questionPage*5+1}–${Math.min(questionPage*5+5,questions.length)} of ${questions.length}`:'No questions in this selection'}</p><div class="pagination"><button class="btn" data-page="${questionPage-1}" ${questionPage===0?'disabled':''}>Previous</button><button class="btn" data-page="${questionPage+1}" ${questionPage===pages-1?'disabled':''}>Next</button></div></div><div class="takeaway"><strong>Visibility is the first step to agreement.</strong> Edit the source stage after a decision is confirmed; this queue does not approve policy.</div></section>`;
}

function openStage(id,tab='overview',substep=0){
  if(!stageById(id))return;
  if(unsavedStageChanges()&&!confirm('Discard the changes you have not saved?'))return;
  selectedId=id;activeSubstep=substep;detailTab=tab;editDraft=null;stepDraft=null;stepIndex=null;inspectorOpen=true;
  render();
  if(detailsMode==='popup'){renderDrawer();if(!qs('#detailDialog').open)qs('#detailDialog').showModal();}
}
function closeDrawer(){
  if(unsavedStageChanges()&&!confirm('Discard the changes you have not saved?'))return;
  editDraft=null;stepDraft=null;inspectorOpen=false;qs('#detailDialog').close();qs('#detailDialog').innerHTML='';graphNeedsFit=true;render();
}
function field(name,label,value,rows=0,required=false){return `<label class="field"><span>${esc(label)}</span>${rows?`<textarea name="${name}" rows="${rows}" ${required?'required':''}>${esc(value)}</textarea>`:`<input name="${name}" value="${esc(value)}" ${required?'required':''}>`}</label>`;}
function renderDrawer(){
  const s=getStage();
  const tabs=[['overview','Overview'],['steps','Subprocesses'],['governance','Documents & gates'],['exceptions','Exceptions'],['edit','Edit stage']];
  const host=detailHost();if(!host)return;if(host.id==='pinnedInspector')qs('#detailDialog').innerHTML='';
  qsa('[data-journey-lens=branches]').forEach(button=>{const active=inspectorOpen&&detailTab==='exceptions';button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active));});
  host.innerHTML=`<div class="drawer-shell" data-workstream="${esc(s.group)}"><header class="drawer-head"><div><div class="eyebrow">LIFECYCLE STAGE ${s.id}</div><h2 id="drawerTitle">${esc(s.title)}</h2><div class="drawer-owner">${esc(s.owner)}</div>${tag(s.status)}</div><div class="drawer-head-tools">${pinDetailsButton()}<button class="icon-btn" data-action="close-drawer" aria-label="Close stage details">×</button></div></header><nav class="drawer-tabs" aria-label="Stage detail tabs">${tabs.map(([key,label])=>`<button data-detail-tab="${key}" class="${detailTab===key?'active':''}" aria-pressed="${detailTab===key}">${label}</button>`).join('')}</nav><div class="drawer-body">${detailTab==='edit'?renderEditor():detailTab==='steps'?renderSteps():detailTab==='governance'?renderGovernance(s):detailTab==='exceptions'?renderExceptionDetails(s):renderOverviewDetails(s)}</div>${detailTab==='edit'?'<footer class="drawer-actions"><button class="btn primary" form="stageForm" type="submit">Save changes</button><button class="btn" data-action="cancel-edit">Cancel</button></footer>':stepDraft?'<footer class="drawer-actions"><button class="btn primary" form="stepForm" type="submit">Save subprocess</button><button class="btn" data-action="cancel-step">Cancel</button></footer>':`<footer class="drawer-actions"><button class="btn primary" data-action="start-edit">Edit stage</button><button class="btn" data-detail-tab="steps">${s.steps.length} subprocesses</button></footer>`}</div>`;
}
function renderOverviewDetails(s){return `<h3>Purpose & scope</h3><p>${esc(s.summary)}</p><h3>Questions for this stage</h3>${s.questions.map(q=>`<div class="open-question">${esc(q)}</div>`).join('')||'<p>No questions recorded.</p>'}<h3>Expected outputs</h3><div class="detail-chips">${s.outputs.map(x=>`<span class="detail-chip">${esc(x)}</span>`).join('')}</div><h3>Commercial / payment flow</h3><p>${esc(s.finance)}</p><h3>Physical supply chain</h3><p>${esc(s.logistics)}</p><h3>Partner notes</h3><p>${esc(s.notes||'No notes recorded.')}</p>${s.customFields?.length?`<h3>Custom fields</h3><div class="custom-values">${s.customFields.map(f=>`<div class="custom-value"><strong>${esc(f.label)}</strong><p>${esc(f.value||'No value recorded.')}</p></div>`).join('')}</div>`:''}`;}
function renderGovernance(s){return `<h3>Documents</h3>${list(s.docs)}<h3>Decision gates</h3>${list(s.gates)}<h3>Open questions</h3>${s.questions.map(q=>`<div class="open-question">${esc(q)}</div>`).join('')||'<p>No questions recorded.</p>'}<p class="form-hint">Stage status describes the process record; it does not resolve every commercial or legal question inside it.</p>`;}
function renderSteps(){return renderSubprocesses();}
function captureForm(){
  const form=qs('#stageForm');if(!form||!editDraft)return;const data=new FormData(form);
  for(const key of ['title','owner','summary','finance','logistics','notes','status'])if(data.has(key))editDraft[key]=String(data.get(key));
  for(const key of ['outputs','docs','gates','questions'])if(data.has(key))editDraft[key]=String(data.get(key)).split('\n').map(s=>s.trim()).filter(Boolean);
  qsa('[data-custom-label]',form).forEach(input=>{editDraft.customFields[Number(input.dataset.customLabel)].label=input.value;});
  qsa('[data-custom-value]',form).forEach(input=>{editDraft.customFields[Number(input.dataset.customValue)].value=input.value;});
}
function renderEditor(){
  if(!editDraft)editDraft=clone(getStage());const s=editDraft;
  let contents='';
  if(editPane==='basics')contents=`${field('title','Stage title',s.title,0,true)}<div class="form-grid">${field('owner','Owner / participants',s.owner)}<label class="field"><span>Record status</span><select name="status">${Object.entries(STATUSES).map(([key,label])=>`<option value="${key}" ${s.status===key?'selected':''}>${label}</option>`).join('')}</select></label></div>${field('summary','Purpose & scope',s.summary,5)}${field('notes','Partner notes',s.notes||'',4)}`;
  else if(editPane==='context')contents=`${field('finance','Commercial / payment flow',s.finance,7)}${field('logistics','Physical / delivery flow',s.logistics,7)}`;
  else if(editPane==='governance')contents=`<p class="form-hint">One item per line. These lists also update the decision queue and stage detail view.</p>${field('outputs','Expected outputs',s.outputs.join('\n'),3)}${field('docs','Documents',s.docs.join('\n'),4)}${field('gates','Decision gates',s.gates.join('\n'),3)}${field('questions','Open questions',s.questions.join('\n'),5)}`;
  else contents=`<p class="form-hint">Add workshop-specific context without changing the existing process fields. Labels must be unique within this stage. Nothing is saved until Save changes.</p>${(s.customFields||[]).map((f,i)=>`<div class="custom-field"><label class="field"><span>Field label</span><input data-custom-label="${i}" value="${esc(f.label)}" required></label><label class="field"><span>Value</span><textarea rows="3" data-custom-value="${i}">${esc(f.value)}</textarea></label><button class="text-btn" type="button" data-remove-field="${i}" style="color:var(--red)">Remove field</button></div>`).join('')||'<p class="muted" style="margin-bottom:20px">No custom fields yet.</p>'}<button class="btn" type="button" data-action="add-field">Add custom field</button>`;
  return `<div class="edit-subtabs">${[['basics','Basics'],['context','Commercial & delivery'],['governance','Documents & gates'],['custom','Custom fields']].map(([key,label])=>`<button class="chip ${editPane===key?'active':''}" data-edit-pane="${key}">${label}</button>`).join('')}</div><form id="stageForm">${contents}</form>`;
}
function commitStage(updated){const next=stages.map(s=>s.id===updated.id?updated:s);validateStages(next);stages=next;const saved=persist();editDraft=null;stepDraft=null;render();renderDrawer();if(saved)toast('Changes saved in this browser. Export JSON to keep a backup.');}

function exportJSON(){const data={schema:'genesyslabs-blueprint',version:'0.4',exportedAt:new Date().toISOString(),decisions:{contracting:'Austria default',shipping:'Austria staging or direct',audience:'Internal partners'},stages};const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download='genesyslabs-operating-blueprint-v04.json';document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);}
function applyTransform(){const surface=qs('#flowSurface');if(surface)surface.style.transform=`translate(${panX}px,${panY}px) scale(${zoom})`;if(qs('#zoomVal'))qs('#zoomVal').textContent=`${Math.round(zoom*100)}%`;}
function fit(){fitWorkflow();}
function setZoom(next,x,y){const viewport=qs('#flowViewport');if(!viewport)return;const rect=viewport.getBoundingClientRect();x=x??rect.width/2;y=y??rect.height/2;const old=zoom;zoom=Math.max(.12,Math.min(1.7,next));panX=x-(x-panX)*zoom/old;panY=y-(y-panY)*zoom/old;applyTransform();}
function searchResults(){const query=qs('#search').value.trim().toLowerCase(),host=qs('#searchResults');if(activeView==='decisions'){host.hidden=true;questionPage=0;qs('#viewHost').innerHTML=renderDecisions();return;}if(!query){host.hidden=true;return;}const matches=stages.filter(s=>JSON.stringify(s).toLowerCase().includes(query));host.innerHTML=matches.length?matches.slice(0,8).map(s=>`<button data-stage="${s.id}">${esc(s.title)}<small>Stage ${s.id} · ${esc(s.owner)}</small></button>`).join(''):'<p>No matching stages.</p>';host.hidden=false;}

document.addEventListener('click',event=>{
  const target=event.target.closest('button,a');if(!target)return;
  if(target.matches('.nav-link')){event.preventDefault();navigate(target.hash.slice(1));return;}
  if(target.dataset.stage){qs('#searchResults').hidden=true;openStage(target.dataset.stage,target.dataset.openTab||(activeView==='overview'&&(journeyLens==='branches'||inspectorOpen&&detailTab==='exceptions')?'exceptions':'overview'));return;}
  if(target.dataset.route){routeFilter=target.dataset.route;graphNeedsFit=true;render();return;}
  if(target.dataset.contract){contractMode=target.dataset.contract;render();return;}
  if(target.dataset.software){softwareMode=target.dataset.software;render();return;}
  if(target.dataset.shipping){shippingMode=target.dataset.shipping;render();return;}
  if(target.dataset.page!==undefined){questionPage=Number(target.dataset.page);render();return;}
  if(target.dataset.detailTab){if(unsavedStageChanges()&&!confirm('Discard the changes you have not saved?'))return;editDraft=null;stepDraft=null;detailTab=target.dataset.detailTab;editPane='basics';renderDrawer();return;}
  if(target.dataset.editPane){captureForm();editPane=target.dataset.editPane;renderDrawer();return;}
  if(target.dataset.editStep!==undefined){stepIndex=Number(target.dataset.editStep);stepDraft=clone(getStage().steps[stepIndex]);renderDrawer();return;}
  if(target.dataset.removeField!==undefined){captureForm();editDraft.customFields.splice(Number(target.dataset.removeField),1);renderDrawer();return;}
  const action=target.dataset.action||target.id;
  if(action==='decisions'){questionStage='all';questionStatus='all';questionPage=0;qs('#search').value='';navigate('decisions');}
  if(action==='clear-questions'){questionStage='all';questionStatus='all';questionPage=0;qs('#search').value='';render();}
  if(action==='close-drawer')closeDrawer();
  if(action==='start-edit'){detailTab='edit';editPane='basics';editDraft=clone(getStage());renderDrawer();}
  if(action==='cancel-edit'){editDraft=null;detailTab='overview';renderDrawer();}
  if(action==='add-field'){captureForm();if((editDraft.customFields||[]).length>=50){toast('A stage can contain up to 50 custom fields.');return;}editDraft.customFields??=[];editDraft.customFields.push({id:`field-${Date.now()}-${Math.random().toString(36).slice(2,7)}`,label:'',value:''});renderDrawer();qsa('[data-custom-label]').at(-1)?.focus();}
  if(action==='add-step'){stepIndex=-1;stepDraft={title:'',owner:'',detail:''};renderDrawer();}
  if(action==='cancel-step'){stepDraft=null;stepIndex=null;renderDrawer();}
  if(action==='delete-step'){if(getStage().steps.length<=1){toast('A stage needs at least one subprocess.');return;}if(confirm('Remove this subprocess from the current browser draft?')){const updated=clone(getStage());updated.steps.splice(stepIndex,1);stepDraft=null;stepIndex=null;commitStage(updated);}}
  if(action==='exportBtn')exportJSON();
  if(action==='importBtn')qs('#importFile').click();
  if(action==='helpBtn')qs('#helpDialog').showModal();
  if(target.hasAttribute('data-close-help'))qs('#helpDialog').close();
  if(action==='resetBtn'&&confirm('Reset the V0.4 browser draft? Export any changes you want to keep first. V0.3 storage will remain unchanged.')){stages=clone(D.stages);selectedId='05';persist();qs('#helpDialog').close();render();toast('V0.4 template restored.');}
  if(action==='printBtn'){qs('#helpDialog').close();window.print();}
  if(action==='zoomFit')fit();if(action==='zoomIn')setZoom(zoom*1.12);if(action==='zoomOut')setZoom(zoom/1.12);
  if(action==='focusCanvas'){document.body.classList.toggle('focus-mode');fit();render();}
});
document.addEventListener('submit',event=>{
  if(event.target.id==='stageForm'){
    event.preventDefault();captureForm();try{editDraft.title=editDraft.title.trim();if(editDraft.customFields)editDraft.customFields.forEach(f=>{f.label=f.label.trim();});const updated=clone(editDraft);validateStages(stages.map(s=>s.id===updated.id?updated:s));detailTab='overview';commitStage(updated);}catch(error){detailTab='edit';toast(error.message);}
  }
  if(event.target.id==='stepForm'){
    event.preventDefault();const data=new FormData(event.target),updated=clone(getStage()),step={...stepDraft,title:String(data.get('title')).trim(),owner:String(data.get('owner')).trim(),detail:String(data.get('detail')).trim()};if(!step.title){toast('Give the subprocess a title.');return;}if(stepIndex>=0&&subprocessTopology(getStage()).optional===stepIndex)step.flowKind='conditional';if(stepIndex===-1)updated.steps.push(step);else updated.steps[stepIndex]=step;stepDraft=null;stepIndex=null;commitStage(updated);
  }
});
document.addEventListener('change',event=>{if(event.target.id==='editionSwitch'){const next=event.target.value;if(!['index.html','green-v04-features.html','v04-green.html','classic.html'].includes(next))return;if(unsavedStageChanges()&&!confirm('Discard unsaved form changes before switching preview editions?')){event.target.value='index.html';return;}location.href=next+(next==='classic.html'?'':location.hash);}if(event.target.id==='questionStage'){questionStage=event.target.value;questionPage=0;render();}if(event.target.id==='questionStatus'){questionStatus=event.target.value;questionPage=0;render();}});
qs('#importFile').addEventListener('change',async event=>{
  const file=event.target.files?.[0];if(!file)return;
  try{if(file.size>3000000)throw Error('The file is larger than 3 MB.');const data=JSON.parse(await file.text());if(data.schema!=='genesyslabs-blueprint')throw Error('This is not a GenesysLabs blueprint export.');if(data.version && !['0.2','0.3','0.4'].includes(String(data.version)))throw Error('This export version is not supported.');const imported=validateStages(data.stages);if(!confirm('Replace the V0.4 browser draft with this JSON? Export a backup first if needed.'))return;stages=imported;selectedId='05';editDraft=null;stepDraft=null;persist();render();toast('Blueprint imported. Previous-version browser storage was not changed.');}
  catch(error){toast(`Import failed: ${error.message}`);}finally{event.target.value='';}
});
qs('#search').addEventListener('input',searchResults);
document.addEventListener('click',event=>{if(!event.target.closest('.search-wrap'))qs('#searchResults').hidden=true;});
qs('#detailDialog').addEventListener('cancel',event=>{if(unsavedStageChanges()&&!confirm('Discard the changes you have not saved?'))event.preventDefault();else{editDraft=null;stepDraft=null;}});
qs('#detailDialog').addEventListener('click',event=>{if(event.target===qs('#detailDialog'))closeDrawer();});
qs('#viewHost').addEventListener('wheel',event=>{if(!['overview','process'].includes(activeView)||!event.target.closest('#flowViewport'))return;event.preventDefault();const r=qs('#flowViewport').getBoundingClientRect();setZoom(zoom*(event.deltaY<0?1.09:1/1.09),event.clientX-r.left,event.clientY-r.top);},{passive:false});
qs('#viewHost').addEventListener('pointerdown',event=>{if(event.button!==0||!event.target.closest('#flowViewport')||event.target.closest('button'))return;dragStart={x:event.clientX,y:event.clientY,px:panX,py:panY};qs('#flowViewport').classList.add('dragging');});
window.addEventListener('pointermove',event=>{if(!dragStart)return;panX=dragStart.px+event.clientX-dragStart.x;panY=dragStart.py+event.clientY-dragStart.y;applyTransform();});
window.addEventListener('pointerup',()=>{dragStart=null;qs('#flowViewport')?.classList.remove('dragging');});
function restoreLocation(){const state=locationState();activeView=state.view;journeyLens=state.lens;if(journeyLens==='branches'&&!unsavedStageChanges()){detailsMode='pinned';inspectorOpen=true;detailTab='exceptions';}graphNeedsFit=true;render();}
window.addEventListener('hashchange',restoreLocation);
window.addEventListener('popstate',restoreLocation);
document.addEventListener('keydown',event=>{const typing=['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName);if(event.key==='/'&&!typing&&!qs('#detailDialog').open&&!qs('#helpDialog').open){event.preventDefault();qs('#search').focus();}if(event.key==='0'&&!typing&&['overview','process'].includes(activeView))fit();if(event.key==='Escape')qs('#searchResults').hidden=true;});
render();
if(loadedLegacy)qs('#saveStatus').textContent='Restored V0.3 browser draft';
if(storageUnavailable){qs('#saveStatus').textContent='Storage unavailable · use export';qs('#saveStatus').classList.add('unsaved');}
