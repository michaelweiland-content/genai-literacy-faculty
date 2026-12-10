'use strict';
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const key='faculty-m03-decision-brief-v1:'+(LMS.connected?(LMS.learner||'lms'):'preview');
const OTHER=()=>CONTENT.tools.length-1;
const NSTEP=CONTENT.steps.length, REVIEW=NSTEP;
const filled=v=>String(v||'').trim().length>0;

/* Step definitions. Item types: ta (textarea), radio, other (text field shown for the last tool), check (required checkbox), html (static). */
const STEPS=[
 {title:'Starting point',intro:`Work on your own teaching need from Module 2, or use a provided case. See your institution’s list of AI tools for access.`,
  items:[
   {t:'radio',id:'source',legend:'What will you work on?',opts:()=>CONTENT.sources,msg:'Choose one.',rerender:1},
   {t:'radio',id:'caseId',legend:'Which case?',opts:()=>CONTENT.cases.map(c=>c.title),msg:'Choose a case.',when:()=>state.source===1,rerender:1},
   {t:'html',html:()=>caseBox(true),when:()=>hasCase()},
   {t:'radio',id:'tool',legend:'Which tool did you use?',opts:()=>CONTENT.tools,msg:'Choose the tool you used.',when:()=>state.source===0},
   {t:'other',id:'toolOther',label:'Name of the tool',msg:'Name the tool.',when:()=>state.source===0},
   {t:'radio',id:'continuity',legend:'Did you continue your Module 2 chat?',opts:()=>CONTENT.continuity,msg:'Choose one.',when:()=>state.source===0},
   {t:'ta',id:'carried',label:'What did you bring forward from Module 2?',short:1,msg:'Note what you brought forward.',when:()=>state.source===0}]},
 {title:'Learning need',intro:'Restate the teaching need in your chat.',
  example:true,
  items:[
   {t:'ta',id:'outcome',label:'What should students be able to do?',short:1,msg:'Describe the intended performance.'},
   {t:'ta',id:'observed',label:'What have you observed?',hint:'Or note the evidence you still need.',short:1,msg:'Note what you observed, or the evidence you need.'},
   {t:'ta',id:'constraints',label:'Key constraints',hint:'Preparation, access, time, workload.',short:1,msg:'Note the key constraints.'}]},
 {title:'Explanations',intro:'Ask the AI what else could explain what you observed. Simulated student views are not evidence.',
  items:[
   {t:'ta',id:'exp1',label:'Explanation 1',short:1,msg:'Describe the first explanation.'},
   {t:'ta',id:'exp2',label:'Explanation 2',short:1,msg:'Describe the second explanation.'},
   {t:'ta',id:'distinguish',label:'What check could tell them apart?',short:1,msg:'Name a check.'},
   {t:'ta',id:'questioned',label:'What AI claim did you question or qualify?',short:1,msg:'Note a claim you questioned.'}]},
 {title:'Compare approaches',intro:'Compare two approaches. One can be what you do now.',
  criteria:true,
  items:[
   {t:'ta',id:'appA',label:'Approach 1 and how it fits',hint:'What students would do; fit with the goal, preparation, access, and workload.',short:1,msg:'Describe approach 1.'},
   {t:'ta',id:'appB',label:'Approach 2 and how it fits',hint:'What students would do; fit with the goal, preparation, access, and workload.',short:1,msg:'Describe approach 2.'},
   {t:'ta',id:'tradeoff',label:'The most important tradeoff',hint:'Include any constraint that rules an option out.',short:1,msg:'Name the tradeoff.'}]},
 {title:'Provisional decision',intro:'Gathering more evidence first is a valid choice.',
  items:[
   {t:'radio',id:'decision',legend:'What kind of next step?',opts:()=>CONTENT.decisions,msg:'Choose one.'},
   {t:'ta',id:'decisionWhat',label:'What will you do, and why?',short:1,msg:'Describe your next step and why.'},
   {t:'ta',id:'uncertainty',label:'What uncertainty could change that?',short:1,msg:'Name one uncertainty.'}]},
 {title:'Check and evaluate',intro:'No classroom trial is required. Don’t claim results you haven’t seen.',
  items:[
   {t:'ta',id:'checkBefore',label:'What will you check before acting?',hint:'Note whether it’s done or planned.',short:1,msg:'Name what you would check.'},
   {t:'ta',id:'learnerPerf',label:'What learner work will you examine?',short:1,msg:'Name the learner work.'},
   {t:'ta',id:'reconsider',label:'What would make you reconsider?',short:1,msg:'Note when you would reconsider.'}]},
 {title:'AI contribution',intro:'Choose two exchanges that show your judgment. Use short excerpts, or paraphrases labeled “Paraphrase:”.',
  items:[
   {t:'html',html:'<h3 class="subhead">Exchange 1</h3>'},
   {t:'ta',id:'ai1',label:'AI said',short:1,msg:'Record what the AI said.'},
   {t:'ta',id:'me1',label:'You said',short:1,msg:'Record your response.'},
   {t:'ta',id:'judge1',label:'Your judgment',hint:'What you accepted, questioned, or rejected, and why.',short:1,msg:'Explain your judgment.'},
   {t:'html',html:'<h3 class="subhead">Exchange 2</h3>'},
   {t:'ta',id:'ai2',label:'AI said',short:1,msg:'Record what the AI said.'},
   {t:'ta',id:'me2',label:'You said',short:1,msg:'Record your response.'},
   {t:'ta',id:'judge2',label:'Your judgment',hint:'What you accepted, questioned, or rejected, and why.',short:1,msg:'Explain your judgment.'}]}
];
const hasCase=()=>state.source===1&&state.caseId!==null;
const theCase=()=>CONTENT.cases[state.caseId];
function caseBox(open){if(!hasCase())return '';const c=theCase();return `<details class="case" ${open?'open':''}><summary>${open?'The case':'Case reminder'}: ${esc(c.title)}</summary><ul>${c.facts.map(f=>`<li>${esc(f)}</li>`).join('')}</ul><p class="label">Constraints</p><ul>${c.constraints.map(f=>`<li>${esc(f)}</li>`).join('')}</ul></details>`;}
function caseMessage(){return theCase().starter;}
const shown=i=>!i.when||i.when();
const checkText=i=>i===0&&state.source===1?CONTENT.caseCheck:CONTENT.checks[i][1];
const fieldIds=STEPS.flatMap(s=>s.items.filter(i=>i.id).map(i=>i.id));
const fresh=()=>{const s={page:0,checks:CONTENT.checks.map(()=>false)};fieldIds.forEach(id=>s[id]=['source','caseId','tool','continuity','decision'].includes(id)?null:'');return s;};
let state=fresh(),storageOK=true;
try{const saved=JSON.parse(localStorage.getItem(key));if(saved&&typeof saved==='object'){state=Object.assign(fresh(),saved);if(!Array.isArray(state.checks)||state.checks.length!==CONTENT.checks.length)state.checks=CONTENT.checks.map(()=>false);}}catch(e){storageOK=false;}
function persist(){try{localStorage.setItem(key,JSON.stringify(state));storageOK=true;}catch(e){storageOK=false;}
 $('save-status').textContent=storageOK?'Saved in this browser only.':'This browser can’t save your work. Copy or download your brief at the end.';}
const itemOK=i=>{if(i.optional||!i.id||!shown(i))return true;if(i.t==='radio')return state[i.id]!==null;if(i.t==='other')return state.tool!==OTHER()||filled(state.toolOther);if(i.t==='check')return state[i.id]===true;return filled(state[i.id]);};
const stepDone=p=>p===REVIEW?recordDone():STEPS[p-1].items.every(itemOK);
const recordDone=()=>STEPS.every((_,i)=>stepDone(i+1));
const reachable=p=>p<=1||Array.from({length:p-1},(_,i)=>stepDone(i+1)).every(Boolean);
$('connection').textContent=LMS.connected?(LMS.completed?'Canvas shows this practice as complete.':'Connected to Canvas. Only completion is sent, not your writing.'):'Preview mode: no Canvas connection, so completion can’t be recorded.';
const label=p=>stepDone(p)?'Done':reachable(p)?'In progress':'Locked';
function nav(){$('navigation').innerHTML=state.page===0?'':`<ul class="scenario-nav">${CONTENT.steps.map((n,i)=>`<li><button data-page="${i+1}" ${state.page===i+1?'aria-current="step"':''} ${reachable(i+1)?'':'disabled'}>${i+1}. ${esc(n)}<span>${label(i+1)}</span></button></li>`).join('')}</ul>`;
 document.querySelectorAll('[data-page]').forEach(b=>b.onclick=()=>go(+b.dataset.page));}
function navUpdate(){const bs=document.querySelectorAll('#navigation [data-page]');if(!bs.length)return nav();bs.forEach(b=>{const p=+b.dataset.page;b.disabled=!reachable(p);b.querySelector('span').textContent=label(p);});}
function go(p){if(!reachable(p))return;state.page=p;persist();render();const h=$('heading');if(h){h.focus();h.scrollIntoView({block:'start'});}}
function render(){nav();$('message').textContent='';if(state.page===0)intro();else if(state.page===REVIEW)review();else step(state.page);}
function clearChecks(){if(state.checks.some(Boolean))state.checks=state.checks.map(()=>false);}
function itemHTML(i,n){
 if(!shown(i))return '';
 if(i.t==='html')return typeof i.html==='function'?i.html():i.html;
 if(i.t==='ta')return `<div class="question"><label class="qlabel" for="${i.id}">${n}. ${esc(i.label)}</label>${i.hint?`<p class="hint" id="${i.id}-hint">${esc(i.hint)}</p>`:''}<textarea id="${i.id}" class="${i.short?'short':''}" aria-describedby="${i.hint?i.id+'-hint ':''}${i.id}-err">${esc(state[i.id])}</textarea><p class="error" id="${i.id}-err"></p></div>`;
 if(i.t==='radio')return `<fieldset class="question" aria-describedby="${i.id}-err"><legend>${n}. ${esc(i.legend)}</legend>${i.opts().map((o,j)=>`<label class="check"><input type="radio" name="${i.id}" value="${j}" ${state[i.id]===j?'checked':''}><span>${String.fromCharCode(65+j)}. ${esc(o)}</span></label>`).join('')}<p class="error" id="${i.id}-err"></p>${i.id==='tool'?'<div id="other-slot"></div>':''}</fieldset>`;
 if(i.t==='other')return '';
 if(i.t==='check')return `<fieldset class="question" aria-describedby="${i.id}-err"><legend>${esc(i.legend)}</legend><label class="check"><input type="checkbox" id="${i.id}" ${state[i.id]?'checked':''}><span>${esc(i.text)}</span></label><p class="error" id="${i.id}-err"></p></fieldset>`;}
function step(p){const s=STEPS[p-1];
 $('screen').innerHTML=`<section class="panel"><p class="step">Step ${p} of ${NSTEP}</p><h2 id="heading" tabindex="-1">${esc(s.title)}</h2><p>${s.intro}</p>
 ${p>1?caseBox(false):''}
 ${s.example?(hasCase()?`<details><summary>AI Conversation starter</summary><p class="small"><em>You can copy this text and paste it into your chat. It isn’t copied into your brief.</em></p><p>${esc(caseMessage())}</p></details>`:`<details><summary>AI Conversation starter</summary><p class="small"><em>Adapt this text to your task, then paste it into your chat. It isn’t copied into your brief.</em></p><p>${esc(CONTENT.exampleOpening)}</p></details>`):''}
 ${s.criteria?`<details><summary>Comparison criteria</summary><table class="criteria"><thead><tr><th scope="col">Criterion</th><th scope="col">Questions to ask</th></tr></thead><tbody>${CONTENT.criteria.map(([c,q])=>`<tr><th scope="row">${esc(c)}</th><td>${esc(q)}</td></tr>`).join('')}</tbody></table></details>`:''}
 ${(()=>{let n=0;return s.items.map(i=>itemHTML(i,shown(i)&&['ta','radio'].includes(i.t)?++n:0)).join('');})()}
 <div class="actions"><button id="back" class="secondary">${p===1?'Back to instructions':'Previous step'}</button><button id="continue">${p===NSTEP-1?'Review my brief':'Continue'}</button></div></section>`;
 const changed=()=>{clearChecks();persist();navUpdate();};
 s.items.forEach(i=>{if(!shown(i))return;
  if(i.t==='ta')$(i.id).oninput=e=>{state[i.id]=e.target.value;if(filled(e.target.value)){$(i.id+'-err').textContent='';e.target.removeAttribute('aria-invalid');}changed();};
  if(i.t==='check')$(i.id).onchange=e=>{state[i.id]=e.target.checked;$(i.id+'-err').textContent='';changed();};
  if(i.t==='radio')document.querySelectorAll(`[name="${i.id}"]`).forEach(r=>r.onchange=()=>{state[i.id]=+r.value;$(i.id+'-err').textContent='';if(i.id==='tool')otherField();changed();if(i.rerender){step(p);const c=document.querySelector(`[name="${i.id}"]:checked`);if(c)c.focus();}});});
 if(p===1)otherField();
 $('back').onclick=()=>go(p-1);
 $('continue').onclick=()=>{const miss=validate(p);if(miss){miss.focus();$('message').textContent='Complete the required items.';return;}go(p+1);};}
function otherField(){const slot=$('other-slot');if(!slot)return;if(state.tool!==OTHER()){slot.innerHTML='';return;}
 if($('toolOther'))return;slot.innerHTML=`<label class="qlabel" for="toolOther">Name of the tool</label><input type="text" id="toolOther" value="${esc(state.toolOther)}" aria-describedby="toolOther-err"><p class="error" id="toolOther-err"></p>`;
 $('toolOther').oninput=e=>{state.toolOther=e.target.value;if(filled(e.target.value)){$('toolOther-err').textContent='';e.target.removeAttribute('aria-invalid');}clearChecks();persist();navUpdate();};}
function validate(p){let first=null;
 STEPS[p-1].items.forEach(i=>{if(!i.id||i.optional||!shown(i))return;const ok=itemOK(i);const errEl=$(i.id+'-err');if(errEl)errEl.textContent=ok?'':i.msg;
  const el=i.t==='radio'?document.querySelector(`[name="${i.id}"]`):$(i.id);
  if(el&&(i.t==='ta'||i.t==='other')){if(ok)el.removeAttribute('aria-invalid');else el.setAttribute('aria-invalid','true');}
  if(!ok&&!first)first=el;});
 return first;}
function intro(){$('screen').innerHTML=`<section class="panel"><p class="step">Required practice</p><h2 id="heading" tabindex="-1">Develop a teaching decision with an actual AI chat</h2>
 <p>Continue your Module 2 conversation, or work through a provided case, in an AI chat. Use new exchanges to examine explanations and compare approaches, then record your brief here.</p>
 <ol class="route"><li>Choose your own need or a provided case, and open an eligible chat.</li><li>Examine two explanations and compare two approaches.</li><li>Choose a next step and plan how to check it.</li><li>Review, keep a copy, and mark complete.</li></ol>
 <p class="small">Share only fictional, public, or approved information, and no student information. Your writing stays in this browser and isn’t graded. No access? Try another tool, or ask your institution’s AI support.</p>
 <div class="actions"><button id="begin">${state.source!==null?'Continue the practice':'Begin the practice'}</button></div></section>`;
 $('begin').onclick=()=>{let p=1;while(p<REVIEW&&stepDone(p))p++;go(p);};}
const v=id=>String(state[id]||'').trim();
function toolName(){return state.tool===null?'':state.tool===OTHER()?v('toolOther'):CONTENT.tools[state.tool].replace(/ \(.*\)$/,'');}
function sections(){return [
 [1,'Starting point',state.source===1?`Working from: Provided case: ${hasCase()?theCase().title:''}`:`Working from: My own teaching need from Module 2\nTool: ${toolName()}\nContinued Module 2 chat: ${state.continuity===null?'':CONTENT.continuity[state.continuity]}\nBrought forward: ${v('carried')}`],
 [2,'Learning need',`Students should: ${v('outcome')}\nObserved: ${v('observed')}\nConstraints: ${v('constraints')}`],
 [3,'Explanations',`Explanation 1: ${v('exp1')}\nExplanation 2: ${v('exp2')}\nCheck to tell them apart: ${v('distinguish')}\nAI claim I questioned: ${v('questioned')}`],
 [4,'Comparison',`Approach 1: ${v('appA')}\nApproach 2: ${v('appB')}\nTradeoff: ${v('tradeoff')}`],
 [5,'Provisional decision',`Next step: ${state.decision===null?'':CONTENT.decisions[state.decision]}\nWhat and why: ${v('decisionWhat')}\nUncertainty: ${v('uncertainty')}`],
 [6,'Check and evaluate',`Check before acting: ${v('checkBefore')}\nLearner work to examine: ${v('learnerPerf')}\nReconsider if: ${v('reconsider')}`],
 [7,'AI contribution',`Exchange 1\nAI: ${v('ai1')}\nMe: ${v('me1')}\nJudgment: ${v('judge1')}\n\nExchange 2\nAI: ${v('ai2')}\nMe: ${v('me2')}\nJudgment: ${v('judge2')}`]];}
function recordText(){return 'YOUR TEACHING DECISION BRIEF\nModule 3 — GenAI as a Teaching Partner\nGenAI Literacy for Faculty\n\n'+sections().map(([,t,b])=>t.toUpperCase()+'\n'+b).join('\n\n')+'\n\nCarry into Module 4: your provisional decision, assumptions, and evaluation plan.\n';}
function review(){if(!recordDone()){let p=1;while(p<REVIEW&&stepDone(p))p++;go(p);return;}
 $('screen').innerHTML=`<section class="panel"><p class="step">Step ${NSTEP} of ${NSTEP}</p><h2 id="heading" tabindex="-1">Review and complete</h2>
 <p>Edit any section if you need to.</p>
 ${sections().map(([p,t,b])=>`<section class="review-item"><h3>${t}</h3><p class="review-text" style="white-space:pre-wrap">${esc(b)}</p><button class="secondary edit-link" data-edit="${p}" aria-label="Edit ${t.toLowerCase()}">Edit</button></section>`).join('')}
 
 <section class="no-print"><h3>Keep a copy for Module 4</h3><div class="actions group"><button id="copy" class="secondary">Copy</button><button id="download" class="secondary">Download (.txt)</button><button id="print" class="secondary">Print</button></div><div id="copy-fallback" hidden><label for="copy-text">Copy your brief manually</label><textarea id="copy-text" readonly></textarea></div><p id="export-status" role="status"></p>
 <div class="panel"><h3>Mark complete</h3><p>Available when every step is complete.</p><button id="submit" class="gold" ${(LMS.completed||!stepDone(REVIEW))?'disabled':''}>${LMS.completed?'Completion recorded':'Mark complete in Canvas'}</button><p id="submission" role="status">${LMS.completed?'Already complete in Canvas.':''}</p></div>
 <p><button id="clear" class="secondary">Clear saved brief</button></p></section>
 <p class="next-note">Next: <strong>Video 4: Explain Your Teaching Decision</strong>.</p></section>`;
 document.querySelectorAll('[data-edit]').forEach(b=>b.onclick=()=>go(+b.dataset.edit));
 $('copy').onclick=async()=>{try{await navigator.clipboard.writeText(recordText());$('export-status').textContent='Copied.';}catch(e){$('copy-fallback').hidden=false;$('copy-text').value=recordText();$('copy-text').focus();$('copy-text').select();$('export-status').textContent='Copy the selected text with your device’s copy command.';}};
 $('download').onclick=()=>{const url=URL.createObjectURL(new Blob([recordText()],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='teaching-decision-brief.txt';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),10000);$('export-status').textContent='Download started. If it’s blocked, use Copy.';};
 $('print').onclick=()=>window.print();
 $('submit').onclick=()=>{if(!stepDone(REVIEW)){$('submission').textContent='Complete every step first.';return;}if(LMS.completed)return;const ok=LMS.submit();$('submission').textContent=ok?'Completion recorded in Canvas.':LMS.connected?'Canvas didn’t confirm completion. Try again, or relaunch from Canvas.':'Preview only: nothing was sent. Launch from Canvas to record completion.';if(ok){$('submit').disabled=true;$('submit').textContent='Completion recorded';}};
 $('clear').onclick=()=>{if(!confirm('Clear your saved brief from this browser? This cannot be undone. Canvas completion is not affected.'))return;state=fresh();try{localStorage.removeItem(key);}catch(e){}persist();go(0);};}
persist();render();
