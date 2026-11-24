const root=document.documentElement;const $=s=>document.querySelector(s);const $$=s=>[...document.querySelectorAll(s)];
function read(k){try{return localStorage.getItem(k)||''}catch{return''}}function write(k,v){try{localStorage.setItem(k,v)}catch{}}
function theme(){const saved=read('knowerlife-theme');root.dataset.theme=(saved==='light'||saved==='dark')?saved:(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');const b=$('#themeToggle');const render=()=>{const dark=root.dataset.theme==='dark';b.textContent=dark?'☀':'☾';b.setAttribute('aria-label',dark?'Switch to light theme':'Switch to dark theme')};b.addEventListener('click',()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';write('knowerlife-theme',root.dataset.theme);render()});render()}
function access(){let on=read('knowerlife-accessibility')==='enhanced';const b=$('#accessibilityToggle');const render=()=>{if(on){root.dataset.accessibility='enhanced';root.dataset.fontScale='large'}else{delete root.dataset.accessibility;delete root.dataset.fontScale}b.textContent=on?'A':'A+';b.setAttribute('aria-pressed',String(on));b.setAttribute('aria-label',on?'Use standard accessibility mode':'Enhanced accessibility')};b.addEventListener('click',()=>{on=!on;write('knowerlife-accessibility',on?'enhanced':'standard');render()});render()}
function mobile(){const d=$('#mobileNav'),b=$('#mobileMenuBtn');b.addEventListener('click',()=>{d.showModal();b.setAttribute('aria-expanded','true')});$('[data-close-nav]').addEventListener('click',()=>d.close());d.addEventListener('close',()=>b.setAttribute('aria-expanded','false'));$$('#mobileNav a').forEach(a=>a.addEventListener('click',()=>d.close()))}
function search(){const input=$('#globalSearch'),cards=$$('.searchable'),status=$('#searchStatus'),filters=$$('[data-category-filter],[data-category]'),empty=$('#noSearchResults')||$('#emptyState'),clear=$('#clearSearchBtn');let cat='all';const apply=()=>{const q=(input?.value||'').trim().toLowerCase();let n=0;cards.forEach(c=>{const okCat=cat==='all'||c.dataset.category===cat;const hay=((c.dataset.title||'')+' '+(c.dataset.search||'')+' '+c.textContent).toLowerCase();const show=okCat&&(!q||hay.includes(q));c.hidden=!show;if(show)n++});if(status)status.textContent=(q||cat!=='all')?`Found: ${n} of ${cards.length}`:`${cards.length} topics`;if(empty)empty.hidden=n>0};input?.addEventListener('input',apply);filters.forEach(b=>b.addEventListener('click',()=>{cat=b.dataset.categoryFilter||b.dataset.category||'all';filters.forEach(x=>{const active=x===b;x.setAttribute('aria-pressed',String(active));x.classList.toggle('is-active',active);});apply()}));clear?.addEventListener('click',()=>{if(input)input.value='';cat='all';filters.forEach((x,i)=>{const active=i===0||(x.dataset.categoryFilter||x.dataset.category)==='all';x.setAttribute('aria-pressed',String(active));x.classList.toggle('is-active',active);});apply();input?.focus();});document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();input?.focus()}else if(e.key==='/'&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName||'')){e.preventDefault();input?.focus()}});apply()}
function checker(){const btn=$('#requirementCheckBtn'),input=$('#requirementInput'),out=$('#requirementResult'),scoreBox=$('#requirementScore'),findings=$('#requirementFindings'),clearBtn=$('#clearRequirementBtn');if(!btn||!input)return;const run=()=>{const t=(input.value||'').trim();let score=100;const issues=[];if(!t){if(scoreBox)scoreBox.innerHTML='<strong>—</strong><span>Add a requirement to check</span>';if(findings)findings.replaceChildren();if(out&&!scoreBox)out.textContent='Enter a requirement to review ambiguity, measurability and testability.';return;}for(const word of ['fast','easy','user-friendly','convenient','quickly','etc.'])if(t.toLowerCase().includes(word)){score-=12;issues.push(`Ambiguous word: “${word}”`);}if(!/\d/.test(t)){score-=16;issues.push('Add a measurable threshold where applicable.');}if(!/shall|must|should/i.test(t)){score-=12;issues.push('Make the obligation explicit (shall/must).');}if(t.length<25){score-=12;issues.push('Add enough context to make the behavior testable.');}score=Math.max(0,score);if(scoreBox){scoreBox.innerHTML=`<strong>${score}/100</strong><span>${issues.length?'Needs refinement':'Looks clear and testable'}</span>`;}if(findings){findings.replaceChildren();(issues.length?issues:['Clear, measurable and testable wording.']).forEach(msg=>{const li=document.createElement('li');li.textContent=msg;findings.append(li);});}if(out){out.textContent=`Quality score: ${score}/100. ${issues.length?issues.join(' '):'Clear, measurable and testable wording.'}`;}};btn.addEventListener('click',run);clearBtn?.addEventListener('click',()=>{input.value='';run();});}
function acceptance(){$('#acceptanceBuildBtn').addEventListener('click',()=>{$('#acceptanceOutput').textContent=`Scenario: acceptance criterion\n\nGiven ${$('#givenInput').value||'…'}\nWhen ${$('#whenInput').value||'…'}\nThen ${$('#thenInput').value||'…'}`})}
function sla(){const btn=$('#slaCalcBtn');if(!btn)return;const calc=()=>{const periodSel=$('#slaPeriod');if(periodSel&&$('#slaDays'))$('#slaDays').value=periodSel.value;const a=Math.min(100,Math.max(0,Number($('#slaAvailability')?.value))),days=Math.max(1,Number(periodSel?periodSel.value:$('#slaDays')?.value)),sec=days*86400*(1-a/100),h=Math.floor(sec/3600),m=Math.floor(sec%3600/60),s=Math.round(sec%60);const out=$('#slaOutput');if(!out)return;const text=`${a}% over ${days} days allows ${h?h+' h ':''}${m} min ${s} sec of downtime.`;if(out.classList.contains('metric-output'))out.innerHTML=`<strong>${a}%</strong> over ${days} days allows <strong>${h?h+' h ':''}${m} min ${s} sec</strong> of downtime.`;else out.textContent=text;};btn.addEventListener('click',calc);$('#slaPeriod')?.addEventListener('change',calc);calc()}
function pert(){const btn=$('#pertCalcBtn');if(!btn)return;const calc=()=>{const o=Number($('#pertO')?.value),m=Number($('#pertM')?.value),p=Number($('#pertP')?.value);if([o,m,p].some(Number.isNaN))return;const e=(o+4*m+p)/6,s=(p-o)/6;const out=$('#pertOutput');if(!out)return;if(out.classList.contains('metric-output'))out.innerHTML=`<div><strong>Expected ≈ ${e.toFixed(2)}</strong></div><div>σ ≈ ${s.toFixed(2)}</div><div>Rough 95% range ≈ ${(e-2*s).toFixed(2)}–${(e+2*s).toFixed(2)}</div>`;else out.textContent=`Expected ≈ ${e.toFixed(2)} · σ ≈ ${s.toFixed(2)} · rough 95% range ≈ ${(e-2*s).toFixed(2)}–${(e+2*s).toFixed(2)}`;};btn.addEventListener('click',calc);calc()}
function pwa(){let ev=null,b=$('#installAppBtn');window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();ev=e;b.hidden=false});b.addEventListener('click',async()=>{if(!ev)return;ev.prompt();try{await ev.userChoice}catch{}ev=null;b.hidden=true});if('serviceWorker'in navigator&&location.protocol!=='file:')window.addEventListener('load',()=>navigator.serviceWorker.register('../../service-worker.js',{scope:'../../'}).catch(()=>{}),{once:true})}
document.addEventListener('DOMContentLoaded',()=>{theme();access();mobile();search();checker();acceptance();sla();pert();pwa()});

/* KnowerLife v11.1 — unified ecosystem shell bootstrap. */
(() => {
  if (!window.__knowerlifeInstallCapture) {
    window.__knowerlifeInstallCapture = true;
    window.addEventListener('beforeinstallprompt', (event) => {
      event.preventDefault();
      window.__knowerlifeInstallPrompt = event;
      window.dispatchEvent(new CustomEvent('knowerlife:installprompt', { detail: event }));
    });
    window.addEventListener('appinstalled', () => {
      window.__knowerlifeInstallPrompt = null;
    });
  }
  const boot = () => {
    if (window.__knowerlifeEcosystemShellBooted) return;
    window.__knowerlifeEcosystemShellBooted = true;
    const base = document.documentElement.dataset.base || './';
    const src = new URL(`${base}assets/js/ecosystem-shell.js`, location.href).href;
    const script = document.createElement('script');
    script.src = src;
    script.async = false;
    script.dataset.ecosystemShellLoader = '';
    document.body.append(script);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, { once: true });
  else window.setTimeout(boot, 0);
})();






function showToast(msg){let t=document.getElementById('toast');if(!t){t=document.createElement('div');t.id='toast';t.className='toast';document.body.append(t)}t.textContent=msg;t.hidden=false;clearTimeout(t._h);t._h=setTimeout(()=>{t.hidden=true},2200)}
function readJson(k,f){try{const v=localStorage.getItem(k);return v?JSON.parse(v):f}catch{return f}}function writeJson(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}
const STORAGE={notes:'sa_notes_v2',requirements:'sa_requirements_v2',courseProgress:'sa_course_progress_v1'};

const HTTP_STATUSES=[
  [200,'OK','Successful read or processing'],[201,'Created','Resource created'],[202,'Accepted','Request accepted for async processing'],[204,'No Content','Success without response body'],
  [304,'Not Modified','Use cached version'],[400,'Bad Request','Malformed request'],[401,'Unauthorized','Authentication required'],[403,'Forbidden','Authenticated but not allowed'],[404,'Not Found','Resource not found'],[409,'Conflict','State/version conflict'],[412,'Precondition Failed','Request precondition not met'],[415,'Unsupported Media Type','Unsupported Content-Type'],[422,'Unprocessable Content','Syntax valid but business validation failed'],[429,'Too Many Requests','Rate limit exceeded'],
  [500,'Internal Server Error','Unhandled server error'],[502,'Bad Gateway','Upstream error'],[503,'Service Unavailable','Service temporarily unavailable'],[504,'Gateway Timeout','Upstream timeout']
];
function initHttpReference(){
  const input=document.getElementById('httpSearch'), list=document.getElementById('httpStatusList'); if(!list) return;
  const render=()=>{const term=(input?.value||'').trim().toLowerCase();list.replaceChildren();HTTP_STATUSES.filter(([code,name,desc])=>!term||`${code} ${name} ${desc}`.toLowerCase().includes(term)).forEach(([code,name,desc])=>{const row=document.createElement('div');row.className='http-status-row';const c=document.createElement('code');c.textContent=String(code);const body=document.createElement('div');const st=document.createElement('strong');st.textContent=name;const sp=document.createElement('span');sp.textContent=desc;body.append(st,sp);row.append(c,body);list.append(row);});if(!list.children.length){const p=document.createElement('p');p.className='muted';p.textContent='No matches.';list.append(p);}};
  input?.addEventListener('input',render);render();
}
function initConverter(){
  const factors={kb:1,mb:1024,gb:1024*1024};
  const run=()=>{const value=Number(document.getElementById('conv-input')?.value);const from=document.getElementById('conv-from')?.value;const to=document.getElementById('conv-to')?.value;const out=document.getElementById('conv-output');if(!out)return;if(!Number.isFinite(value)){out.value='Enter a number';return;}const result=value*factors[from]/factors[to];out.value=`${Number(result.toFixed(6))} ${String(to||'').toUpperCase()}`;};
  document.getElementById('convertBtn')?.addEventListener('click',run);['conv-input','conv-from','conv-to'].forEach(id=>document.getElementById(id)?.addEventListener('change',run));run();
}
function initNotes(){
  let notes=readJson(STORAGE.notes,[]);if(!Array.isArray(notes))notes=[];
  const list=document.getElementById('notesList'); if(!list) return;
  const render=()=>{list.replaceChildren();if(!notes.length){const p=document.createElement('p');p.className='muted';p.textContent='No notes yet.';list.append(p);return;}notes.forEach(note=>{const card=document.createElement('article');card.className='note-card';const head=document.createElement('div');head.className='note-card-head';const title=document.createElement('strong');title.textContent=note.title;const del=document.createElement('button');del.type='button';del.className='note-delete';del.textContent='Delete';del.addEventListener('click',()=>{notes=notes.filter(item=>item.id!==note.id);writeJson(STORAGE.notes,notes);render();});head.append(title,del);const time=document.createElement('time');time.dateTime=note.iso||'';time.textContent=note.date||'';const body=document.createElement('p');body.textContent=note.content||'';card.append(head,time,body);list.append(card);});};
  document.getElementById('addNoteBtn')?.addEventListener('click',()=>{const title=document.getElementById('noteTitle')?.value.trim();const content=document.getElementById('noteContent')?.value.trim();if(!title){showToast('Enter a title');document.getElementById('noteTitle')?.focus();return;}const now=new Date();notes.unshift({id:Date.now(),title,content,date:now.toLocaleString('en-GB'),iso:now.toISOString()});notes=notes.slice(0,50);writeJson(STORAGE.notes,notes);const ti=document.getElementById('noteTitle'),tc=document.getElementById('noteContent');if(ti)ti.value='';if(tc)tc.value='';render();showToast('Note saved locally');});render();
}
function initPersistentChecklist(ids,key,fillSelector,percentSelector,resetSelector){
  if(!ids.some(id=>document.getElementById(id))) return;
  const saved=readJson(key,{});ids.forEach(id=>{const input=document.getElementById(id);if(input&&saved[id])input.checked=true;});
  const update=()=>{const state={};let checked=0;ids.forEach(id=>{const input=document.getElementById(id);state[id]=Boolean(input?.checked);if(state[id])checked++;});writeJson(key,state);const percent=Math.round(checked/ids.length*100);const fill=document.querySelector(fillSelector);if(fill)fill.style.width=`${percent}%`;const label=document.querySelector(percentSelector);if(label)label.textContent=`${percent}%`;};
  ids.forEach(id=>document.getElementById(id)?.addEventListener('change',update));document.querySelector(resetSelector)?.addEventListener('click',()=>{ids.forEach(id=>{const input=document.getElementById(id);if(input)input.checked=false;});update();});update();
}



function downloadText(name, text, type='text/plain;charset=utf-8'){try{const blob=new Blob([String(text??'')],{type});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();URL.revokeObjectURL(url)}catch{}}
function csvCell(value){const text=String(value??'');return /[",\n]/.test(text)?`"${text.replace(/"/g,'""')}"`:text}
STORAGE.risks='sa_risks_v3'; STORAGE.traceability='sa_traceability_v3'; STORAGE.decisions='sa_decisions_v3';
STORAGE.competency='sa_competency_v2'; STORAGE.security='sa_security_v2'; STORAGE.lastSection='sa_last_section_v3';
STORAGE.bookmarks='sa_bookmarks_v2';

function initRiskMatrix(){
  let risks=readJson(STORAGE.risks,[]);if(!Array.isArray(risks))risks=[];const list=document.getElementById('riskList'); if(!list) return;
  const render=()=>{list.replaceChildren();if(!risks.length){const p=document.createElement('p');p.className='muted';p.textContent='No risks added yet.';list.append(p);return;}risks.sort((a,b)=>b.score-a.score).forEach(risk=>{const row=document.createElement('div');row.className='risk-row';const score=document.createElement('span');score.className=`risk-score risk-score--${risk.score>15?'critical':risk.score>10?'high':risk.score>5?'medium':'low'}`;score.textContent=String(risk.score);const body=document.createElement('div');const title=document.createElement('strong');title.textContent=risk.title;const meta=document.createElement('small');meta.textContent=`P${risk.p} × I${risk.i}`;body.append(title,meta);const del=document.createElement('button');del.type='button';del.className='note-delete';del.textContent='Delete';del.addEventListener('click',()=>{risks=risks.filter(r=>r.id!==risk.id);writeJson(STORAGE.risks,risks);render();});row.append(score,body,del);list.append(row);});};
  document.getElementById('addRiskBtn')?.addEventListener('click',()=>{const title=document.getElementById('riskTitle')?.value.trim();const p=Number(document.getElementById('riskProbability')?.value),i=Number(document.getElementById('riskImpact')?.value);if(!title){showToast('Describe the risk');return;}if(![p,i].every(v=>Number.isInteger(v)&&v>=1&&v<=5)){showToast('Probability and impact must be 1–5');return;}risks.push({id:Date.now(),title,p,i,score:p*i});writeJson(STORAGE.risks,risks);const t=document.getElementById('riskTitle');if(t)t.value='';render();});render();
}
function initTraceabilityTool(){
  let rows=readJson(STORAGE.traceability,[]);if(!Array.isArray(rows))rows=[];const body=document.getElementById('traceTableBody'); if(!body) return;
  const render=()=>{body.replaceChildren();rows.forEach(row=>{const tr=document.createElement('tr');[row.goal,row.requirement,row.acceptance].forEach(value=>{const td=document.createElement('td');td.textContent=value||'';tr.append(td);});const actions=document.createElement('td');const del=document.createElement('button');del.type='button';del.className='table-delete';del.textContent='×';del.setAttribute('aria-label','Delete row');del.addEventListener('click',()=>{rows=rows.filter(r=>r.id!==row.id);writeJson(STORAGE.traceability,rows);render();});actions.append(del);tr.append(actions);body.append(tr);});};
  document.getElementById('addTraceRowBtn')?.addEventListener('click',()=>{const goal=document.getElementById('traceGoal')?.value.trim(),requirement=document.getElementById('traceRequirement')?.value.trim(),acceptance=document.getElementById('traceAcceptance')?.value.trim();if(!requirement){showToast('Enter a requirement');return;}rows.push({id:Date.now(),goal,requirement,acceptance});writeJson(STORAGE.traceability,rows);['traceGoal','traceRequirement','traceAcceptance'].forEach(id=>{const el=document.getElementById(id);if(el)el.value='';});render();});
  document.getElementById('clearTraceBtn')?.addEventListener('click',()=>{rows=[];writeJson(STORAGE.traceability,rows);render();});
  document.getElementById('exportTraceCsvBtn')?.addEventListener('click',()=>{const csv=['Goal,Requirement,Acceptance/Test',...rows.map(r=>[r.goal,r.requirement,r.acceptance].map(csvCell).join(','))].join('\n');downloadText('traceability-matrix.csv',csv,'text/csv;charset=utf-8');});render();
}
function initDecisionLog(){
  let decisions=readJson(STORAGE.decisions,[]);if(!Array.isArray(decisions))decisions=[];const list=document.getElementById('decisionList'); if(!list) return;
  const render=()=>{list.replaceChildren();if(!decisions.length){const p=document.createElement('p');p.className='muted';p.textContent='No local decisions yet.';list.append(p);return;}decisions.forEach((d,index)=>{const card=document.createElement('article');card.className='decision-entry';const head=document.createElement('div');head.className='decision-entry-head';const title=document.createElement('strong');title.textContent=`ADR-${String(index+1).padStart(3,'0')} · ${d.title}`;const status=document.createElement('span');status.textContent=d.status;head.append(title,status);const context=document.createElement('p');context.textContent=d.context||'No context provided';const consequences=document.createElement('small');consequences.textContent=`Consequences: ${d.consequences||'—'}`;const del=document.createElement('button');del.type='button';del.className='note-delete';del.textContent='Delete';del.addEventListener('click',()=>{decisions=decisions.filter(item=>item.id!==d.id);writeJson(STORAGE.decisions,decisions);render();});card.append(head,context,consequences,del);list.append(card);});};
  document.getElementById('saveDecisionBtn')?.addEventListener('click',()=>{const title=document.getElementById('decisionTitle')?.value.trim();if(!title){showToast('Enter a decision title');return;}decisions.push({id:Date.now(),title,status:document.getElementById('decisionStatus')?.value||'Accepted',context:document.getElementById('decisionContext')?.value.trim()||'',consequences:document.getElementById('decisionConsequences')?.value.trim()||'',date:new Date().toISOString()});writeJson(STORAGE.decisions,decisions);['decisionTitle','decisionContext','decisionConsequences'].forEach(id=>{const el=document.getElementById(id);if(el)el.value='';});render();showToast('Decision saved locally');});
  document.getElementById('exportDecisionsBtn')?.addEventListener('click',()=>{const md=decisions.map((d,i)=>`# ADR-${String(i+1).padStart(3,'0')}: ${d.title}\n\nStatus: ${d.status}\nDate: ${d.date||''}\n\n## Context\n${d.context||'—'}\n\n## Consequences\n${d.consequences||'—'}\n`).join('\n---\n\n');downloadText('architecture-decisions.md',md,'text/markdown;charset=utf-8');});render();
}



function initCompetency(){
  const ids=['comp1','comp2','comp3','comp4','comp5','comp6','comp7','comp8'].filter(id=>document.getElementById(id));
  if(!ids.length) return;
  const saved=readJson(STORAGE.competency,{}); ids.forEach(id=>{const cb=document.getElementById(id); if(cb&&saved[id]) cb.checked=true;});
  const update=()=>{const checked=ids.filter(id=>document.getElementById(id)?.checked).length; const percent=Math.round(checked/ids.length*100); const fill=document.getElementById('compProgressFill'); if(fill) fill.style.width=`${percent}%`; const label=document.getElementById('compProgressPercent'); if(label) label.textContent=`${percent}%`;};
  ids.forEach(id=>document.getElementById(id)?.addEventListener('change',update));
  document.getElementById('saveCompBtn')?.addEventListener('click',()=>{const state=Object.fromEntries(ids.map(id=>[id,Boolean(document.getElementById(id)?.checked)])); writeJson(STORAGE.competency,state); showToast('Progress saved');});
  document.getElementById('resetCompBtn')?.addEventListener('click',()=>{ids.forEach(id=>{const cb=document.getElementById(id); if(cb) cb.checked=false;}); writeJson(STORAGE.competency,{}); update(); showToast('Progress reset');});
  update();
}

function initGlossaryFilter(){
  const input=document.getElementById('glossarySearch'); const items=[...document.querySelectorAll('#glossary .glossary-grid > div')];
  if(!input||!items.length) return;
  input.addEventListener('input',()=>{const term=input.value.trim().toLowerCase(); items.forEach(item=>item.hidden=Boolean(term&&!item.textContent.toLowerCase().includes(term)));});
}

function initSectionUtilities(){
  setTimeout(()=>{document.getElementById('clearReadingState')?.addEventListener('click',()=>{try{localStorage.removeItem(STORAGE.lastSection)}catch{};const cb=document.getElementById('continueBlock');if(cb)cb.hidden=true;showToast('Progress reset');});},0);
  const continueBlock=document.getElementById('continueBlock');
  const continueLink=document.getElementById('continueLink');
  const continueLabel=document.getElementById('continueLabel');
  const cards=[...document.querySelectorAll('.searchable')].filter(c=>c.id);
  const setContinue=id=>{const card=id?document.getElementById(id):null; if(!card||!continueBlock||!continueLink||!continueLabel) return; continueLink.href=`#${id}`; continueLabel.textContent=card.dataset.title||card.querySelector('h2')?.textContent?.trim()||id; continueBlock.hidden=false;};
  try{const saved=localStorage.getItem(STORAGE.lastSection); if(saved) setContinue(saved);}catch{}
  cards.forEach(card=>{
    const head=card.querySelector('.card-head'); if(!head||head.querySelector('.deep-link-copy')) return;
    const button=document.createElement('button'); button.type='button'; button.className='deep-link-copy'; button.textContent='↗'; button.title='Copy section link'; button.setAttribute('aria-label',`Copy link: ${card.dataset.title||card.id}`);
    button.addEventListener('click', async (e)=>{e.preventDefault(); const url=`${location.origin}${location.pathname}#${card.id}`; try{await navigator.clipboard.writeText(url); showToast('Link copied')}catch{showToast('Could not copy link')}});
    head.append(button);
  });
  if('IntersectionObserver' in window){
    let lastWrite='';
    const observer=new IntersectionObserver(entries=>{const current=entries.filter(e=>e.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio)[0]; if(!current||current.intersectionRatio<0.28) return; const id=current.target.id; if(!id||id===lastWrite) return; lastWrite=id; try{localStorage.setItem(STORAGE.lastSection,id)}catch{} setContinue(id);},{rootMargin:'-15% 0px -55% 0px',threshold:[0.28,0.5,0.75]});
    cards.forEach(card=>observer.observe(card));
  }
}



async function copyText(text){try{await navigator.clipboard.writeText(String(text??''));return true}catch{return false}}
function initCopyButtons(){
  document.querySelectorAll('[data-copy-target]').forEach(btn=>btn.addEventListener('click',async()=>{const target=document.getElementById(btn.dataset.copyTarget);const text=(target&&'value' in target)?target.value:target?.textContent||'';showToast(await copyText(text)?'Copied':'Could not copy');}));
}

function initApiTester(){
  const btn=document.getElementById('sendApiBtn'); if(!btn) return;
  btn.addEventListener('click',async()=>{
    const method=document.getElementById('apiMethod')?.value||'GET';const url=document.getElementById('apiUrl')?.value?.trim();const out=document.getElementById('apiResponse');const status=document.getElementById('apiStatus');if(!out||!url)return;
    let parsed;try{parsed=new URL(url);}catch{out.textContent='Error: invalid URL';return;}if(!/^https?:$/.test(parsed.protocol)){out.textContent='Error: only http/https URLs are supported';return;}
    out.textContent='Sending request…';if(status)status.textContent='Loading…';
    const controller=new AbortController();const timeout=setTimeout(()=>controller.abort(),10000);
    try{
      const options={method,signal:controller.signal,headers:{Accept:'application/json,text/plain;q=0.9,*/*;q=0.8'}};
      if(method==='POST'){options.headers['Content-Type']='application/json';options.body=JSON.stringify({title:'Test request from SA Guide',body:'Browser demo',userId:1});}
      const response=await fetch(url,options);clearTimeout(timeout);
      const contentType=response.headers.get('content-type')||'';const raw=await response.text();let body=raw;
      if(contentType.includes('application/json')){try{body=JSON.stringify(JSON.parse(raw),null,2);}catch{}}
      out.textContent=body||'(empty response)';if(status)status.textContent=`${response.status} ${response.statusText||''}`.trim();
    }catch(error){clearTimeout(timeout);const message=error?.name==='AbortError'?'timeout (10s)':(error?.message||'unknown error');out.textContent=`Request failed: ${message}\n\nPossible cause: CORS policy of the target API or no network.`;if(status)status.textContent='Request failed';}
  });
  document.querySelectorAll('[data-api-url]').forEach(b=>b.addEventListener('click',()=>{const input=document.getElementById('apiUrl');if(input)input.value=b.dataset.apiUrl||'';}));
}

const docTemplates={
  srs:'1. Introduction\n1.1 Purpose\n1.2 Scope\n1.3 Definitions\n\n2. Context\n2.1 Users and roles\n2.2 Constraints\n\n3. Functional requirements\nFR-001 ...\n\n4. Non-functional requirements\nNFR-001 ...\n\n5. Integrations and data\n\n6. Acceptance criteria\n\n7. Open questions',
  'user-stories':'As a [role], I want [capability], so that [value].\n\nAcceptance Criteria\nGiven ...\nWhen ...\nThen ...\n\nError scenarios:\n- ...\n\nPriority: Must / Should / Could',
  'api-spec':'openapi: 3.0.3\ninfo:\n  title: Example API\n  version: 1.0.0\npaths:\n  /resource/{id}:\n    get:\n      summary: Get resource\n      parameters:\n        - in: path\n          name: id\n          required: true\n          schema:\n            type: string\n      responses:\n        \'200\':\n          description: Success\n        \'404\':\n          description: Not found',
  'test-cases':'Title: Successful scenario\nPreconditions:\n- ...\n\nSteps:\n1. ...\n2. ...\n\nExpected result:\n- ...\n\nPostconditions:\n- ...'
};
function initDocuments(){
  document.querySelectorAll('[data-doc]').forEach(btn=>btn.addEventListener('click',()=>{const content=docTemplates[btn.dataset.doc]||'';const textarea=document.getElementById('docContent');if(textarea)textarea.value=content;const editor=document.getElementById('docEditor');if(editor)editor.hidden=false;}));
  document.getElementById('downloadDocBtn')?.addEventListener('click',()=>downloadText('sa-template.txt',document.getElementById('docContent')?.value||''));
  document.getElementById('generateDocBtn')?.addEventListener('click',()=>{const type=document.getElementById('docTypeSelect')?.value;const out=document.getElementById('generatedDoc');if(out)out.value=docTemplates[type]||'';});
  document.getElementById('downloadGeneratedDoc')?.addEventListener('click',()=>downloadText('sa-generated-document.txt',document.getElementById('generatedDoc')?.value||''));
}
const messageTemplates={
  clarification:'Hello team,\n\nI need to clarify a few points regarding [task]:\n1. [question]\n2. [question]\n\nThis is needed to finalize [decision / criterion / constraint].\nThank you.',
  meeting:'Hi team, I propose a meeting about [topic].\n\nGoal: [decision to be made].\nInput materials: [link].\nAgenda:\n1. ...\n2. ...\n\nExpected outcome: [decision / list of questions].',
  review:'Hi team, please review [document / diagram / API contract].\n\nPlease check:\n- scenario completeness;\n- errors and constraints;\n- alignment with the current system.\n\nFeedback requested by [date].',
  update:'Status for [task]\n\nDone:\n- ...\n\nIn progress:\n- ...\n\nOpen questions / blockers:\n- ...\n\nNext step:\n- ...'
};
function initMessages(){
  document.querySelectorAll('[data-email]').forEach(btn=>btn.addEventListener('click',()=>{const area=document.getElementById('emailTemplateText');if(area)area.value=messageTemplates[btn.dataset.email]||'';}));
  document.getElementById('copyEmailBtn')?.addEventListener('click',async()=>showToast(await copyText(document.getElementById('emailTemplateText')?.value||'')?'Copied':'Could not copy'));
}



const quizBank = {
  requirements:[
    {q:'Which is a non-functional requirement?',o:['Create an order','API response time','Edit profile'],a:1,e:'NFRs describe qualities such as performance, availability, security, and scalability.'},
    {q:'What makes a requirement testable?',o:['A long description','Acceptance criteria','A mockup link'],a:1,e:'Testability comes from measurable conditions and acceptance criteria (Given/When/Then, thresholds, expected outcomes).'},
    {q:'What best describes a good requirement?',o:['Unambiguous, verifiable and agreed','A fully detailed technical solution','Only a business wish without constraints'],a:0,e:'A good requirement is clear, verifiable, and agreed; the solution comes later.'},
    {q:'When is a Use Case more useful than a short User Story?',o:['When step sequence, actors and alternative flows matter','When only story-point estimation is needed','When describing button color'],a:0,e:'Use Cases detail main/alternative flows and actor interactions.'},
    {q:'What should a performance NFR include?',o:['Only the word “fast”','A measurable threshold, conditions and metric (e.g. p95, RPS)','Only server name'],a:1,e:'NFRs must be measurable: metric, threshold, load/context, and how it will be verified.'}
  ],
  api:[
    {q:'Which HTTP method is typically used to read a resource?',o:['GET','POST','DELETE'],a:0,e:'GET retrieves a representation and should generally not change state.'},
    {q:'Which status code means the resource was not found?',o:['201','404','503'],a:1,e:'404 Not Found indicates the resource does not exist at the given path/id.'},
    {q:'What should be explicitly defined in an API contract?',o:['Only the happy path','Request/response, errors, status codes, auth and constraints','Only the endpoint name'],a:1,e:'Contracts should cover schemas, required fields, errors/statuses, auth, limits, and compatibility.'},
    {q:'What helps safely retry a create request after network failures?',o:['Idempotency / idempotency key','Infinite timeout','Ignoring duplicates on the client only'],a:0,e:'An idempotency key lets the server detect retries and avoid duplicate effects.'},
    {q:'What does HTTP 409 Conflict usually indicate?',o:['Successful creation','A state/version conflict','Authentication failure'],a:1,e:'409 is commonly used for version conflicts, duplicates, or violated state constraints.'}
  ],
  db:[
    {q:'What does atomicity of values in a table relate to?',o:['1NF','2NF','3NF'],a:0,e:'1NF requires attribute values to be atomic (no improperly repeated groups).'},
    {q:'Which operator combines rows from multiple tables?',o:['JOIN','ORDER BY','TRUNCATE'],a:0,e:'JOIN combines rows based on related keys/conditions.'},
    {q:'What does a foreign key (FK) usually represent?',o:['Referential integrity between tables','A unique index on all columns','A JSON data type'],a:0,e:'An FK links records across tables and enforces referential integrity.'},
    {q:'Why should an analyst clarify the source of truth for data?',o:['To understand which system owns the current value','To replace documentation with code','To remove all integrations'],a:0,e:'Source of truth defines data ownership and how discrepancies are resolved.'},
    {q:'What is important for concurrent updates to one record?',o:['Locking/version strategy and conflict behavior','Only UI color','Assume conflicts never happen'],a:0,e:'Define optimistic/pessimistic concurrency, conflict handling, and expected user behavior.'}
  ],
  bpmn:[
    {q:'Which BPMN element is used for branching?',o:['Task','Gateway','Pool'],a:1,e:'Gateways model splits/merges based on conditions or parallelism.'},
    {q:'What typically separates participant responsibilities?',o:['Lane','Timer','Message'],a:0,e:'Lanes within a pool show responsibility areas for roles/units.'},
    {q:'What is a good starting point for BPMN process modeling?',o:['Goal, participants, trigger and the main flow','Choosing shape colors','Implementation details in code'],a:0,e:'Start with the happy path and context, then add exceptions, timers, and details.'},
    {q:'What should be added after the happy path?',o:['Key alternatives, errors and timers/exceptions','Only extra tasks for visuals','Remove all gateways'],a:0,e:'Real processes include deviations; model important exceptions explicitly.'},
    {q:'How does a BPMN event differ from a task?',o:['An event is a fact/trigger/outcome in time; a task is work performed','No difference','An event always means an error'],a:0,e:'Events represent starts, intermediate triggers/messages/timers, and ends.'}
  ],
  security:[
    {q:'What should be defined for authorization?',o:['Only a password','Roles and permissions','Only HTTPS'],a:1,e:'Authorization defines what actions/resources a subject can access (roles, scopes, rules).'},
    {q:'What helps analyze threats?',o:['STRIDE','CRUD','INVEST'],a:0,e:'STRIDE classifies threats: Spoofing, Tampering, Repudiation, Information disclosure, DoS, Elevation of privilege.'},
    {q:'Which is a good security practice for data handling?',o:['Least privilege and protection of sensitive data','Storing tokens in plain logs','Putting secrets in URLs unnecessarily'],a:0,e:'Apply least privilege, encryption, masking, and safe secret handling.'},
    {q:'What should integration requirements cover from a security perspective?',o:['Authentication, authorization, audit and secret handling','Only JSON format','Only response time'],a:0,e:'Integrations should define authN/authZ, channel protection, secrets, auditing, and error handling.'},
    {q:'Why is security event logging important?',o:['For audit, incident investigation and anomaly detection','To store passwords in logs','Logs are unnecessary with HTTPS'],a:0,e:'Security logs support detection and investigation; sensitive data must not be logged.'}
  ],
  ddd:[
    {q:'What defines the boundary where a model applies?',o:['Bounded Context','HTTP endpoint','Sprint Goal'],a:0,e:'A Bounded Context defines where a specific model and terms have unambiguous meaning.'},
    {q:'What is Ubiquitous Language?',o:['A shared domain language','SQL language','UI language'],a:0,e:'A shared language between business and development reduces ambiguity.'},
    {q:'Why define bounded contexts?',o:['To reduce ambiguity of models and terms across domain areas','To increase the number of microservices','To avoid business alignment'],a:0,e:'Different areas may use the same words differently; contexts set semantic boundaries.'},
    {q:'What is an aggregate in practice?',o:['A consistency boundary for related entities','Any database table','An HTTP controller'],a:0,e:'An aggregate defines a consistency/transaction boundary and rules for changing related objects.'},
    {q:'What is a domain event?',o:['A meaningful fact that occurred in the domain','Any HTTP request','A table name'],a:0,e:'A domain event captures something that happened and can drive reactions/integrations.'}
  ],
  hr:[
    {q:'What is a strong way to answer “Tell me about yourself” for a Systems Analyst role?',o:['Briefly cover your role/experience, key competencies, relevant outcomes and interest in the position','Tell your full life story','Start with salary expectations only'],a:0,e:'Give a structured 1–2 minute pitch relevant to the role and vacancy.'},
    {q:'What does an interviewer expect in a stakeholder conflict question?',o:['A specific example with your actions, communication and outcome (STAR)','That others were to blame','That conflicts never happen'],a:0,e:'Show maturity: facts, facilitation, documented decision, and impact on results.'},
    {q:'How should you talk about a weakness?',o:['Name a real growth area and concrete steps you take to improve','Say you have no weaknesses','Name a critical weakness for the role with no plan'],a:0,e:'Be honest about a growth area and show concrete improvement actions.'},
    {q:'What if you lack data to answer a question?',o:['Clarify context, state assumptions and propose a structured approach','Invent numbers and details','Refuse to answer'],a:0,e:'Analysts often work with ambiguity; clarifying questions and transparent assumptions are valued.'},
    {q:'How can you show motivation in an HR interview?',o:['Connect your interest to the role, product/domain and skill growth','Say only remote work matters','Focus only on negatives of your current job'],a:0,e:'Link motivation to contribution and professional growth.'},
    {q:'Which questions to the employer are usually well received?',o:['About role tasks, processes, 3–6 month expectations and the team','Only about fast promotion without context','Questions easily answered on the website in a minute'],a:0,e:'Thoughtful questions show interest and understanding of the role.'},
    {q:'How should you discuss a past mistake?',o:['Describe the situation, your part, the fix and lessons/improvements','Blame colleagues','Hide that mistakes are possible'],a:0,e:'Focus on ownership, remediation, and prevention.'},
    {q:'What matters when describing achievements?',o:['Facts, your role, artifacts/decisions and outcomes without breaking NDA','Only vague claims like “worked hard”','Exaggerating impact without evidence'],a:0,e:'Specifics (artifacts, decisions, impact) are more convincing than generalities.'},
    {q:'How to answer a salary expectation question?',o:['Provide a justified range based on role/market and openness to discuss','Name a random number without reasoning','Refuse to discuss under any circumstances'],a:0,e:'Give a reasonable range and show willingness to find mutually acceptable terms.'}
  ],
  technical:[
    {q:'How do functional and non-functional requirements differ?',o:['FR describe behavior/functions; NFR describe qualities (performance, availability, security, etc.)','FR are always UI, NFR are always DB','There is no difference'],a:0,e:'FRs define what the system does; NFRs define quality attributes and constraints.'},
    {q:'What should be clarified when designing a REST API to create a resource?',o:['Method, request/response contract, validation, error codes, auth and idempotency when needed','Only the URL','Only button color in UI'],a:0,e:'A complete contract includes schema, validation, statuses/errors, security, and retry behavior.'},
    {q:'When is asynchronous interaction (queue/events) worth considering?',o:['For long operations, decoupling, load spikes or when immediate response is not required','Always, even for simple lookups','Never, synchronous calls are always better'],a:0,e:'Async helps decoupling and resilience but adds delivery/consistency complexity.'},
    {q:'What should an analyst describe for integration with an external system?',o:['Contract, data format/mapping, errors/retries, timeouts, security and monitoring','Only the happy path','Only the partner system name'],a:0,e:'Integrations fail on edge cases: errors, retries, timeouts, data mismatches, and security.'},
    {q:'Which artifact best shows an entity lifecycle (e.g. order)?',o:['State diagram','ER diagram without statuses','Only chat messages'],a:0,e:'State diagrams capture statuses, transitions, conditions, and allowed events.'},
    {q:'What is requirements traceability?',o:['Linking goals → requirements → implementation/tests → acceptance','Copying requirements into multiple documents','Deleting old requirements without analysis'],a:0,e:'Traceability supports coverage control, impact analysis, and verification.'},
    {q:'How to approach a “service responds slowly” case in an interview?',o:['Clarify symptoms/metrics and NFRs, locate bottlenecks, form hypotheses and checks','Rewrite everything to microservices immediately','Ignore metrics and change random settings'],a:0,e:'Structure it: context → metrics/SLA → hypotheses (DB/network/code/cache) → checks and prioritization.'},
    {q:'What matters when adding a new field/status to an existing process?',o:['Compatibility, data migration, impact on APIs/integrations/reports, transition rules and tests','Change only UI','Ignore existing data'],a:0,e:'Consider backward compatibility, migrations, consumers, and behavior of historical data.'},
    {q:'Which diagram is suitable for showing service interactions over time?',o:['Sequence diagram','Pie chart','Only a mind map'],a:0,e:'Sequence diagrams show message order, participants, and timing.'},
    {q:'What must be considered for concurrent updates to one entity?',o:['Concurrency strategy (locks/versions), conflict handling and expected user behavior','Assume conflicts are impossible','Silently overwrite data without rules'],a:0,e:'Define optimistic/pessimistic concurrency, conflict resolution, and UX for conflicts.'},
    {q:'Case: design an API to create an order. What should you cover first?',o:['Resource/method, inputs, validation, response/statuses, errors and idempotency','Only DB table name','Only a successful JSON example'],a:0,e:'Cover the full contract: model, rules, errors/statuses, security, and retry behavior.'}
  ]
};

function initQuiz(){
  const area=document.getElementById('testArea'); const select=document.getElementById('testSection'); let questions=[]; let index=0; let answers=[]; let revealed=[];
  if(!area||!select) return;
  const render=()=>{
    if(!questions.length)return;
    const q=questions[index]; area.replaceChildren();
    const card=document.createElement('div'); card.className='test-card';
    const meta=document.createElement('div'); meta.className='test-meta';
    const progress=document.createElement('span'); progress.textContent=`Question ${index+1}/${questions.length}`;
    const topic=document.createElement('span'); topic.textContent=select?.selectedOptions?.[0]?.textContent||'';
    meta.append(progress,topic);
    const title=document.createElement('h3'); title.textContent=q.q;
    const options=document.createElement('div'); options.className='test-options';
    const isRevealed = !!revealed[index];
    q.o.forEach((text,i)=>{
      const label=document.createElement('label'); label.className='checklist-item';
      if(isRevealed){
        if(i===q.a) label.style.outline='2px solid var(--ok, #16a34a)';
        if(answers[index]===i && i!==q.a) label.style.outline='2px solid var(--danger, #dc2626)';
      }
      const radio=document.createElement('input'); radio.type='radio'; radio.name='quizOption'; radio.value=String(i);
      radio.checked=answers[index]===i; radio.disabled=isRevealed;
      radio.addEventListener('change',()=>{ if(revealed[index]) return; answers[index]=i; revealed[index]=true; render(); });
      label.append(radio,document.createTextNode(text)); options.append(label);
    });
    card.append(meta,title,options);
    if(isRevealed){
      const fb=document.createElement('div'); fb.className='note'; fb.style.marginTop='.75rem';
      const ok=answers[index]===q.a;
      const st=document.createElement('strong'); st.textContent=ok?'Correct':'Incorrect';
      const p=document.createElement('p'); p.style.margin='.35rem 0 0';
      const correctText=q.o[q.a]||'';
      p.textContent=(ok?'':`Correct answer: ${correctText}. `)+(q.e||'');
      fb.append(st,p); card.append(fb);
    } else {
      const hint=document.createElement('p'); hint.className='muted'; hint.style.margin='.5rem 0 0'; hint.textContent='Select an option to see the explanation.'; card.append(hint);
    }
    const actions=document.createElement('div');actions.className='button-row'; actions.style.marginTop='1rem';
    const prev=document.createElement('button');prev.type='button';prev.className='btn btn--secondary btn--small';prev.textContent='← Back';prev.disabled=index===0;prev.addEventListener('click',()=>{index--;render();});
    const next=document.createElement('button');next.type='button';next.className='btn btn--primary btn--small';next.textContent=index===questions.length-1?'See results':'Next →';next.disabled=!isRevealed;next.addEventListener('click',()=>{if(index<questions.length-1){index++;render();}else finish();});
    actions.append(prev,next);card.append(actions);area.append(card);
  };
  const finish=()=>{
    const correct=questions.reduce((sum,q,i)=>sum+(answers[i]===q.a?1:0),0);
    const percent=Math.round((correct/questions.length)*100);
    area.replaceChildren();
    const result=document.createElement('div');result.className='decision-result';
    const label=document.createElement('span');label.textContent='Result';
    const score=document.createElement('strong');score.textContent=`${correct}/${questions.length} · ${percent}%`;
    const text=document.createElement('p');
    text.textContent=percent>=80?'Great result. Reinforce with practice and move to the next topic.':(percent>=50?'Good progress, but there are gaps. Review incorrect answers and related sections.':'Consider revisiting the theory and trying again after reading the explanations.');
    result.append(label,score,text);
    const review=document.createElement('div'); review.style.marginTop='1rem';
    const h=document.createElement('h4'); h.textContent='Review'; h.style.margin='0 0 .5rem'; review.append(h);
    questions.forEach((q,i)=>{
      const ok=answers[i]===q.a;
      const item=document.createElement('div'); item.className='note'; item.style.margin='.5rem 0';
      const t=document.createElement('strong'); t.textContent=`${ok?'✓':'✗'} ${i+1}. ${q.q}`;
      const p=document.createElement('p'); p.style.margin='.35rem 0 0';
      const your = (answers[i]!==null && answers[i]!==undefined) ? q.o[answers[i]] : 'no answer';
      p.textContent=`Your answer: ${your}. Correct: ${q.o[q.a]}. ${q.e||''}`;
      item.append(t,p); review.append(item);
    });
    const restart=document.createElement('button');restart.type='button';restart.className='btn btn--secondary btn--small';restart.style.marginTop='.75rem';restart.textContent='Try again';restart.addEventListener('click',start);
    area.append(result,review,restart);
  };
  const start=()=>{questions=[...(quizBank[select.value]||[])];index=0;answers=new Array(questions.length).fill(null);revealed=new Array(questions.length).fill(false);render();};
  document.getElementById('startTestBtn')?.addEventListener('click',start);
}



function initDiagramTool() {
  const codeEl = document.getElementById('diagramCode');
  const preview = document.getElementById('diagramPreview');
  const status = document.getElementById('diagramStatus');
  const templateSel = document.getElementById('diagramTemplate');
  if (!codeEl || !preview) return;

  const STORAGE_CODE = 'sa_diagram_code_v1';
  const STORAGE_TEMPLATE = 'sa_diagram_template_v1';

  const templates = {
    flowchart: `flowchart TD
    A([Start: request received]) --> B[Validate data]
    B --> C{Is data valid?}
    C -->|Yes| D[Create order]
    D --> E[Send notification]
    E --> F([End: success])
    C -->|No| G[Return validation errors]
    G --> H([End: rework])`,
    swimlane: `flowchart LR
    subgraph Customer[Customer]
      A([Start]) --> B[Submit request]
      F[Receive result]
    end
    subgraph Support[Support]
      C{Data complete?}
      D[Request details]
      E[Pass to processing]
    end
    subgraph System[System]
      G[Process request]
      H([Finish])
    end
    B --> C
    C -->|No| D --> B
    C -->|Yes| E --> G --> H --> F`,
    sequence: `sequenceDiagram
    autonumber
    actor User
    participant Web as Web/App
    participant API
    participant DB as Database

    User->>Web: Create order
    Web->>API: POST /orders
    API->>DB: INSERT order
    DB-->>API: order_id
    API-->>Web: 201 Created
    Web-->>User: Show order number`,
    sequence_alt: `sequenceDiagram
    autonumber
    actor User
    participant Web as Web/App
    participant API
    participant Pay as Payment provider

    User->>Web: Pay for order
    Web->>API: POST /payments
    API->>Pay: Create payment
    alt Success
      Pay-->>API: payment_confirmed
      API-->>Web: 200 OK
      Web-->>User: Payment successful
    else Error/timeout
      Pay-->>API: error/timeout
      API-->>Web: 402/504 + retry info
      Web-->>User: Retry payment
    end`,
    class: `classDiagram
    class Order {
      +UUID id
      +String status
      +Decimal total
      +create()
      +pay()
      +cancel()
    }
    class OrderItem {
      +UUID id
      +UUID productId
      +int qty
      +Decimal price
    }
    class Customer {
      +UUID id
      +String name
      +String email
    }
    Customer "1" --> "*" Order
    Order "1" --> "1..*" OrderItem`,
    state: `stateDiagram-v2
    [*] --> Draft
    Draft --> PendingPayment: submit
    PendingPayment --> Paid: payment_success
    PendingPayment --> Cancelled: timeout/cancel
    Paid --> Shipped: ship
    Shipped --> Delivered: confirm
    Delivered --> [*]
    Cancelled --> [*]`,
    er: `erDiagram
    CUSTOMER ||--o{ ORDER : places
    ORDER ||--|{ ORDER_ITEM : contains
    PRODUCT ||--o{ ORDER_ITEM : included_in

    CUSTOMER {
      uuid id PK
      string email
      string name
    }
    ORDER {
      uuid id PK
      uuid customer_id FK
      string status
      datetime created_at
    }
    PRODUCT {
      uuid id PK
      string title
      decimal price
    }
    ORDER_ITEM {
      uuid id PK
      uuid order_id FK
      uuid product_id FK
      int qty
    }`,
    component: `flowchart TB
    user([User])
    subgraph Client[Client]
      web[Web SPA]
      mobile[Mobile App]
    end
    subgraph Platform[Platform]
      gw[API Gateway]
      svc[Order Service]
      worker[Background Worker]
    end
    subgraph Data[Data / integrations]
      db[(PostgreSQL)]
      cache[(Redis)]
      mq[[Message Broker]]
      pay[Payment Provider]
    end
    user --> web
    user --> mobile
    web --> gw
    mobile --> gw
    gw --> svc
    svc --> db
    svc --> cache
    svc --> mq
    worker --> mq
    worker --> pay`,
    journey: `journey
    title User journey: placing an order
    section Browse
      Open catalog: 5: User
      Find product: 4: User
    section Purchase
      Add to cart: 5: User
      Pay: 3: User, Payment provider
    section Result
      Receive confirmation: 5: User, System`,
    c4: `flowchart TB
    user([User])
    admin([Admin])

    subgraph System[Order system]
      web[Web/Mobile UI]
      api[Backend API]
      db[(Database)]
    end

    pay[Payment provider]
    notify[Notification service]

    user --> web
    admin --> web
    web --> api
    api --> db
    api --> pay
    api --> notify`
  };

  const readStorage = (key) => { try { return localStorage.getItem(key) || ''; } catch { return ''; } };
  const writeStorage = (key, value) => { try { localStorage.setItem(key, value); } catch {} };

  const savedTpl = readStorage(STORAGE_TEMPLATE);
  if (savedTpl && templates[savedTpl] && templateSel) templateSel.value = savedTpl;
  const savedCode = readStorage(STORAGE_CODE);
  if (savedCode && savedCode.trim()) codeEl.value = savedCode;
  else if (!codeEl.value.trim()) codeEl.value = templates[templateSel?.value] || templates.flowchart;

  let mermaidReady = null;
  const loadScript = (src) => new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = src;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('load failed: ' + src));
    document.head.appendChild(script);
  });
  const loadMermaid = async () => {
    if (window.mermaid) return window.mermaid;
    if (mermaidReady) return mermaidReady;
    mermaidReady = (async () => {
      const sources = ['../../assets/vendor/mermaid.min.js', 'https://cdn.jsdelivr.net/npm/mermaid@10/dist/mermaid.min.js'];
      let lastErr = null;
      for (const src of sources) {
        try {
          await loadScript(src);
          if (window.mermaid) {
            try { window.mermaid.initialize({ startOnLoad: false, securityLevel: 'strict', theme: document.documentElement.dataset.theme === 'dark' ? 'dark' : 'default' }); } catch {}
            return window.mermaid;
          }
        } catch (e) { lastErr = e; }
      }
      throw lastErr || new Error('Failed to load Mermaid');
    })();
    try { return await mermaidReady; } catch (e) { mermaidReady = null; throw e; }
  };

  const setStatus = (msg) => { if (status) status.textContent = msg || ''; };
  const persist = () => { writeStorage(STORAGE_CODE, codeEl.value || ''); writeStorage(STORAGE_TEMPLATE, templateSel?.value || 'flowchart'); };

  const renderDiagram = async () => {
    const code = (codeEl.value || '').trim();
    if (!code) { preview.innerHTML = '<p class="muted">Enter diagram code.</p>'; return; }
    setStatus('Rendering diagram…');
    try {
      const mermaid = await loadMermaid();
      try { mermaid.initialize({ startOnLoad: false, securityLevel: 'strict', theme: document.documentElement.dataset.theme === 'dark' ? 'dark' : 'default' }); } catch {}
      const id = 'mermaid-' + Date.now();
      const { svg } = await mermaid.render(id, code);
      preview.innerHTML = svg;
      setStatus('Diagram updated. Code saved locally.');
    } catch (e) {
      preview.innerHTML = '';
      const pre = document.createElement('pre');
      pre.className = 'code-output';
      pre.textContent = 'Render/load error: ' + (e && e.message ? e.message : String(e)) + '\n\nCheck Mermaid syntax or internet/local bundle (assets/vendor/mermaid.min.js). You can copy the code and open it in diagrams.net/PlantUML.';
      preview.appendChild(pre);
      setStatus('Could not render. Code saved locally.');
    }
    persist();
  };

  let saveTimer = null;
  codeEl.addEventListener('input', () => {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(persist, 300);
  });
  templateSel?.addEventListener('change', persist);

  document.getElementById('insertDiagramTemplateBtn')?.addEventListener('click', () => {
    const key = templateSel ? templateSel.value : 'flowchart';
    codeEl.value = templates[key] || templates.flowchart;
    persist();
    renderDiagram();
  });

  document.getElementById('renderDiagramBtn')?.addEventListener('click', renderDiagram);
  document.getElementById('copyDiagramCodeBtn')?.addEventListener('click', async () => { await copyText(codeEl.value || ''); showToast('Diagram code copied'); });
  document.getElementById('downloadDiagramSvgBtn')?.addEventListener('click', () => {
    const svgEl = preview.querySelector('svg');
    if (!svgEl) { showToast('Render a diagram first'); return; }
    const serializer = new XMLSerializer();
    let svgText = serializer.serializeToString(svgEl);
    if (!svgText.match(/^<\?xml/)) svgText = '<?xml version="1.0" encoding="UTF-8"?>\n' + svgText;
    downloadText('diagram.svg', svgText, 'image/svg+xml;charset=utf-8');
    showToast('SVG downloaded');
  });
  document.getElementById('downloadDiagramPngBtn')?.addEventListener('click', () => {
    const svgEl = preview.querySelector('svg');
    if (!svgEl) { showToast('Render a diagram first'); return; }
    try {
      const serializer = new XMLSerializer();
      let svgText = serializer.serializeToString(svgEl);
      if (!svgText.match(/^<\?xml/)) svgText = '<?xml version="1.0" encoding="UTF-8"?>\n' + svgText;
      const svgBlob = new Blob([svgText], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(svgBlob);
      const img = new Image();
      img.onload = () => {
        try {
          const canvas = document.createElement('canvas');
          const scale = 2;
          const w = Math.max(1, (svgEl.viewBox?.baseVal?.width || img.width || 800));
          const h = Math.max(1, (svgEl.viewBox?.baseVal?.height || img.height || 600));
          canvas.width = Math.ceil(w * scale);
          canvas.height = Math.ceil(h * scale);
          const ctx = canvas.getContext('2d');
          const bg = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim() || '#ffffff';
          ctx.fillStyle = bg;
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.setTransform(scale, 0, 0, scale, 0, 0);
          ctx.drawImage(img, 0, 0, w, h);
          canvas.toBlob((blob) => {
            if (!blob) { showToast('Could not create PNG'); URL.revokeObjectURL(url); return; }
            const a = document.createElement('a');
            const pngUrl = URL.createObjectURL(blob);
            a.href = pngUrl; a.download = 'diagram.png'; document.body.append(a); a.click(); a.remove();
            URL.revokeObjectURL(pngUrl); URL.revokeObjectURL(url);
            showToast('PNG downloaded');
          }, 'image/png');
        } catch (err) {
          URL.revokeObjectURL(url);
          showToast('Could not export PNG');
        }
      };
      img.onerror = () => { URL.revokeObjectURL(url); showToast('Could not prepare PNG'); };
      img.src = url;
    } catch {
      showToast('Could not export PNG');
    }
  });
}



function initBookmarks(){
  let bookmarks=readJson(STORAGE.bookmarks,[]); if(!Array.isArray(bookmarks)) bookmarks=[];
  const validIds=new Set([...document.querySelectorAll('.searchable')].filter(c=>c.id).map(c=>c.id));
  bookmarks=bookmarks.filter(id=>validIds.has(id));
  const list=document.getElementById('bookmarksList');
  const counter=document.getElementById('bookmarksCounter');
  const titleFor=id=>document.getElementById(id)?.dataset.title||document.getElementById(id)?.querySelector('h2')?.textContent?.trim()||id;
  const render=()=>{
    if(counter) counter.textContent=String(bookmarks.length);
    if(!list) return;
    list.replaceChildren();
    if(!bookmarks.length){const p=document.createElement('p');p.className='muted';p.textContent='No bookmarks yet';list.append(p);} else {
      bookmarks.forEach(id=>{
        const row=document.createElement('div'); row.className='bookmark-row';
        const link=document.createElement('a'); link.href=`#${id}`; link.textContent=titleFor(id);
        const remove=document.createElement('button'); remove.type='button'; remove.className='bookmark-remove'; remove.textContent='×'; remove.setAttribute('aria-label',`Remove bookmark: ${titleFor(id)}`);
        remove.addEventListener('click',()=>toggle(id,false));
        row.append(link,remove); list.append(row);
      });
    }
    document.querySelectorAll('.bookmark-toggle').forEach(btn=>btn.setAttribute('aria-pressed', String(bookmarks.includes(btn.dataset.bookmark))));
  };
  const toggle=(id,announce=true)=>{
    bookmarks=bookmarks.includes(id)?bookmarks.filter(item=>item!==id):[...bookmarks,id];
    writeJson(STORAGE.bookmarks,bookmarks); render();
    if(announce) showToast(bookmarks.includes(id)?'Bookmarked':'Bookmark removed');
  };
  [...document.querySelectorAll('.searchable')].filter(c=>c.id).forEach(card=>{
    const head=card.querySelector('.card-head'); if(!head || head.querySelector('.bookmark-toggle')) return;
    const btn=document.createElement('button'); btn.type='button'; btn.className='bookmark-toggle'; btn.dataset.bookmark=card.id; btn.textContent='◆';
    btn.title='Bookmark topic'; btn.setAttribute('aria-label',`Bookmark: ${card.dataset.title||card.id}`); btn.setAttribute('aria-pressed','false');
    btn.addEventListener('click',(e)=>{e.preventDefault(); toggle(card.id);});
    head.append(btn);
  });
  render();
}



function initActiveNav(){
  if(!('IntersectionObserver' in window)) return;
  const links=[...document.querySelectorAll('#desktopNav a')];
  if(!links.length) return;
  const byId=new Map(links.map(a=>[a.getAttribute('href')?.slice(1), a]));
  const sections=[...document.querySelectorAll('.searchable')].filter(c=>c.id);
  const observer=new IntersectionObserver(entries=>{
    const visible=entries.filter(e=>e.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio)[0];
    if(!visible) return;
    links.forEach(l=>l.classList.remove('is-active'));
    byId.get(visible.target.id)?.classList.add('is-active');
  },{rootMargin:'-20% 0px -65% 0px',threshold:[0,.1,.25]});
  sections.forEach(s=>observer.observe(s));
}



function normalizeIdentifier(value, fallback = 'field') {
  const normalized = String(value || '').trim().toLowerCase().replace(/[^a-z0-9_]+/g, '_').replace(/^_+|_+$/g, '').replace(/_{2,}/g, '_');
  const safe = normalized || fallback;
  return /^[0-9]/.test(safe) ? `_${safe}` : safe;
}



function initCourseProgress() {
  const boxes = [...document.querySelectorAll('.course-progress-cb[data-course-module]')];
  const percent = document.getElementById('courseProgressPercent');
  const fill = document.getElementById('courseProgressFill');
  const text = document.getElementById('courseProgressText');
  const reset = document.getElementById('resetCourseProgressBtn');
  if (!boxes.length || !percent || !fill || !text) return;
  const total = boxes.length;
  const readProgress = () => {
    try { const v = JSON.parse(read('sa_course_progress_v1') || '[]'); return Array.isArray(v) ? v.map(String) : []; } catch { return []; }
  };
  const writeProgress = (arr) => { try { write('sa_course_progress_v1', JSON.stringify(arr)); } catch {} };
  const render = (save = false) => {
    const done = boxes.filter(box => box.checked).map(box => String(box.dataset.courseModule));
    if (save) writeProgress(done);
    const count = done.length;
    const pct = total ? Math.round((count / total) * 100) : 0;
    percent.textContent = `${pct}%`;
    fill.style.width = `${pct}%`;
    text.textContent = `Modules completed: ${count} of ${total}. Mark finished modules — progress is saved locally.`;
  };
  const saved = new Set(readProgress());
  boxes.forEach(box => { box.checked = saved.has(String(box.dataset.courseModule)); box.addEventListener('change', () => render(true)); });
  reset?.addEventListener('click', () => {
    boxes.forEach(box => { box.checked = false; });
    writeProgress([]);
    render(false);
    showToast('Course progress reset');
  });
  render(false);
}


function initDecisionTree() {
  const step1 = document.getElementById('tree-step1');
  const step2 = document.getElementById('tree-step2');
  const question = document.getElementById('step2-question');
  const options = document.getElementById('step2-options');
  const result = document.getElementById('tree-result');
  const resultText = document.getElementById('result-text');
  const resultDescription = document.getElementById('result-description');
  if (!step1 || !step2 || !options) return;
  const recommendations = {
    scrum: ['Scrum', 'Fits when short iterations, a sprint goal and regular product feedback are useful.'],
    kanban: ['Kanban', 'Fits continuous flow, support and work with frequently changing incoming priorities.'],
    waterfall: ['Predictive / Waterfall', 'Fits when changes are costly, phases are tightly dependent, and requirements can be stabilized in advance.'],
    hybrid: ['Hybrid', 'Combine controlled phases for mandatory checkpoints with iterative delivery inside phases.']
  };
  const showResult = (key) => {
    const rec = recommendations[key] || recommendations.hybrid;
    step2.hidden = true;
    if (result) result.hidden = false;
    if (resultText) resultText.textContent = rec[0];
    if (resultDescription) resultDescription.textContent = rec[1];
  };
  document.querySelectorAll('[data-tree]').forEach(btn => btn.addEventListener('click', () => {
    const mode = btn.dataset.tree;
    step1.hidden = true;
    step2.hidden = false;
    options.replaceChildren();
    if (mode === 'iterative') {
      if (question) question.textContent = 'Does work arrive as a continuous flow without a natural sprint boundary?';
      [['Yes', 'kanban'], ['No', 'scrum']].forEach(([label, key]) => {
        const b = document.createElement('button'); b.type = 'button'; b.className = 'btn btn--secondary btn--small'; b.textContent = label;
        b.addEventListener('click', () => showResult(key)); options.append(b);
      });
    } else {
      if (question) question.textContent = 'Are there mandatory fixed phases or regulatory checkpoints?';
      [['Yes', 'waterfall'], ['Partially', 'hybrid']].forEach(([label, key]) => {
        const b = document.createElement('button'); b.type = 'button'; b.className = 'btn btn--secondary btn--small'; b.textContent = label;
        b.addEventListener('click', () => showResult(key)); options.append(b);
      });
    }
  }));
  document.getElementById('resetTreeBtn')?.addEventListener('click', () => {
    step1.hidden = false; step2.hidden = true; if (result) result.hidden = true;
  });
}


function initDataModeler() {
  let entities = [];
  const container = document.getElementById('entitiesList');
  const preview = document.getElementById('sqlPreview');
  if (!container || !preview) return;
  const render = () => {
    container.replaceChildren();
    if (!entities.length) {
      const p = document.createElement('p'); p.className='muted'; p.textContent='No entities added yet.'; container.append(p); return;
    }
    entities.forEach((entity,index) => {
      const row = document.createElement('div'); row.className='entity-row';
      const text = document.createElement('div');
      const strong = document.createElement('strong'); strong.textContent=entity.name;
      const small = document.createElement('small'); small.textContent=entity.attrs.join(', ');
      text.append(strong,small);
      const actions = document.createElement('div'); actions.className='entity-actions';
      const attr = document.createElement('button'); attr.type='button'; attr.textContent='+'; attr.title='Add attribute';
      attr.addEventListener('click',()=>{
        const value = prompt('Attribute name, e.g. email');
        if (!value) return;
        const safe = normalizeIdentifier(value,'field');
        if (!entity.attrs.includes(safe)) entity.attrs.push(safe);
        render();
      });
      const rename = document.createElement('button'); rename.type='button'; rename.textContent='✎'; rename.title='Rename';
      rename.addEventListener('click',()=>{
        const value = prompt('New entity name', entity.name); if(!value)return; entity.name=normalizeIdentifier(value,'entity'); render();
      });
      const remove = document.createElement('button'); remove.type='button'; remove.textContent='×'; remove.title='Remove';
      remove.addEventListener('click',()=>{entities.splice(index,1);render();});
      actions.append(attr,rename,remove); row.append(text,actions); container.append(row);
    });
  };
  document.getElementById('addEntityBtn')?.addEventListener('click',()=>{
    const value=prompt('Entity name, e.g. users'); if(!value)return;
    const name=normalizeIdentifier(value,'entity');
    if(entities.some(e=>e.name===name)){showToast('Entity already exists');return;}
    entities.push({name,attrs:['id','created_at']});render();
  });
  document.getElementById('clearEntitiesBtn')?.addEventListener('click',()=>{entities=[];render();preview.textContent='-- Add at least one entity';});
  document.getElementById('genSqlBtn')?.addEventListener('click',()=>{
    if(!entities.length){preview.textContent='-- Add at least one entity';return;}
    preview.textContent=entities.map(entity=>`CREATE TABLE ${entity.name} (\n  ${entity.attrs.map((attr,index)=>`${attr} ${index===0 && attr==='id'?'BIGINT PRIMARY KEY':'VARCHAR(255)'}`).join(',\n  ')}\n);`).join('\n\n');
  });
  render();
}

function initTimer() {
  let interval = null;
  let remaining = 0;
  const display = document.getElementById('meetingTimerDisplay');
  if (!display) return;
  const render = () => {
    const min = Math.floor(remaining / 60).toString().padStart(2,'0');
    const sec = (remaining % 60).toString().padStart(2,'0');
    display.textContent = `${min}:${sec}`;
  };
  const stop = (reset = false) => {
    if (interval) clearInterval(interval);
    interval = null;
    if (reset) { remaining = 0; render(); }
  };
  document.querySelectorAll('[data-time]').forEach(btn => btn.addEventListener('click', () => {
    stop(); remaining = Number(btn.dataset.time) || 0; render();
    interval = setInterval(() => {
      remaining = Math.max(0, remaining - 1); render();
      if (remaining <= 0) { stop(); showToast('Timer finished'); }
    }, 1000);
  }));
  document.getElementById('stopMeetingTimer')?.addEventListener('click', () => stop(true));
  render();
}

function exportVisibleMd(){
  const btn=document.getElementById('exportVisibleMdBtn'); if(!btn) return;
  btn.addEventListener('click', async ()=>{
    const sections=[...document.querySelectorAll('.searchable')].filter(s=>!s.hidden);
    if(!sections.length){alert('No visible topics');return}
    const lines=['# SA Guide — export','',`Date: ${new Date().toLocaleString('en-GB')}`,`Topics: ${sections.length}`,''];
    sections.forEach(sec=>{
      const code=sec.querySelector('.section-code')?.textContent.trim();
      const title=sec.querySelector('h2')?.textContent.trim()||sec.dataset.title||sec.id;
      lines.push(`## ${code?code+' — ':''}${title}`,'');
      const intro=[...sec.children].find(el=>el.tagName==='P');
      if(intro){const t=(intro.textContent||'').replace(/\s+/g,' ').trim(); if(t) lines.push(t,'')}
      sec.querySelectorAll('li,a strong').forEach(el=>{const t=(el.textContent||'').replace(/\s+/g,' ').trim(); if(t && t.length<220) lines.push(`- ${t}`)});
      lines.push('');
    });
    const out=lines.join('\n').replace(/\n{3,}/g,'\n\n');
    try{const blob=new Blob([out],{type:'text/markdown;charset=utf-8'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='sa-guide-export.md';document.body.append(a);a.click();a.remove();URL.revokeObjectURL(url)}catch{}
    try{await navigator.clipboard.writeText(out)}catch{}
  });
}

function saBackup(){
  const STORAGE={bookmarks:'sa_bookmarks_v2',notes:'sa_notes_v2',competency:'sa_competency_v2',requirements:'sa_requirements_v2',security:'sa_security_v2',lastSection:'sa_last_section_v3',risks:'sa_risks_v3',traceability:'sa_traceability_v3',decisions:'sa_decisions_v3',courseProgress:'sa_course_progress_v1'};
  const exportBtn=document.getElementById('exportSaDataBtn');
  const importBtn=document.getElementById('importSaDataBtn');
  const clearBtn=document.getElementById('clearSaDataBtn');
  const input=document.getElementById('importSaDataInput');
  if(!exportBtn||!importBtn||!input) return;
  exportBtn.addEventListener('click',()=>{
    const data={schema:'knowerlife-sa-backup',version:1,exportedAt:new Date().toISOString(),storage:{}};
    Object.entries(STORAGE).forEach(([k,key])=>{const v=read(key); if(v) data.storage[key]=v});
    const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});
    const url=URL.createObjectURL(blob); const a=document.createElement('a'); a.href=url; a.download='knowerlife-sa-backup.json'; document.body.append(a); a.click(); a.remove(); URL.revokeObjectURL(url);
  });
  importBtn.addEventListener('click',()=>input.click());
  input.addEventListener('change',async()=>{
    const file=input.files&&input.files[0]; if(!file) return;
    try{const text=await file.text(); const data=JSON.parse(text); const storage=(data&&data.storage)||((data&&data.schema)?null:data); if(!storage||typeof storage!=='object') throw 0; Object.entries(storage).forEach(([key,val])=>{if(Object.values(STORAGE).includes(key)) write(key, typeof val==='string'?val:JSON.stringify(val))}); alert('Imported. Reload to apply.'); location.reload()}catch{alert('Invalid backup file')}
    input.value='';
  });
  clearBtn?.addEventListener('click',()=>{
    if(!confirm('Clear local SA data in this browser?')) return;
    Object.values(STORAGE).forEach(k=>{try{localStorage.removeItem(k)}catch{}});
    alert('SA local data cleared.'); location.reload();
  });
}

const _domReady = document.addEventListener;
document.addEventListener('DOMContentLoaded',()=>{try{exportVisibleMd()}catch(e){}try{saBackup()}catch(e){}try{initHttpReference()}catch(e){}try{initConverter()}catch(e){}try{initNotes()}catch(e){}try{initPersistentChecklist(['chStakeholders','chUserStories','chAcceptance','chNonFunctional','chTrace'],STORAGE.requirements,'#reqChecklistProgress','#reqChecklistPercent','#resetReqChecklist')}catch(e){}try{initPersistentChecklist(['sec1','sec2','sec3','sec4','sec5','sec6'],STORAGE.security,'#secChecklistProgress','#secChecklistPercent','#resetSecChecklist')}catch(e){}try{initRiskMatrix()}catch(e){}try{initTraceabilityTool()}catch(e){}try{initDecisionLog()}catch(e){}try{initCompetency()}catch(e){}try{initGlossaryFilter()}catch(e){}try{initSectionUtilities()}catch(e){}try{initApiTester()}catch(e){}try{initDocuments()}catch(e){}try{initMessages()}catch(e){}try{initCopyButtons()}catch(e){}try{initQuiz()}catch(e){}try{initDiagramTool()}catch(e){}try{initCourseProgress()}catch(e){}try{initBookmarks()}catch(e){}try{initActiveNav()}catch(e){}try{initDataModeler()}catch(e){}try{initDecisionTree()}catch(e){}try{initTimer()}catch(e){}});
