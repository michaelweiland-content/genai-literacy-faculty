'use strict';
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const key='faculty-m06-resource-v1:'+(LMS.connected?(LMS.learner||'lms'):'preview');
const OTHER=()=>CONTENT.tools.length-1;
const NSTEP=CONTENT.steps.length, REVIEW=NSTEP;
const filled=v=>String(v||'').trim().length>0;

/* Step definitions. Item types: ta (textarea), radio, other, check, html. */
const EX=k=>hasCase()?theCase()[k]:CONTENT.generic[k];
const EXNOTE=()=>hasCase()?'An example for this case. Write your own.':'An example for a different resource. Write your own.';
const STEPS=[
 {title:'Define the resource',intro:'Open your Workflow Kit folder and your Module 4 conditions. Anything on hold stays on hold. Then define one small resource before you draft: the goal, what learners will do, and criteria you can check.',
  reveal:{summary:'Example specification',note:EXNOTE,text:()=>EX('spec')},
  items:[
   {t:'radio',id:'source',legend:'What will you build?',opts:()=>CONTENT.sources,msg:'Choose one.',rerender:1},
   {t:'radio',id:'caseId',legend:'Which case?',opts:()=>CONTENT.cases.map(c=>c.title),msg:'Choose a case.',when:()=>state.source===1,rerender:1},
   {t:'html',html:()=>caseBox(true),when:()=>hasCase()},
   {t:'ta',id:'task',label:'Your resource',hint:'One small piece, such as one case with questions, one set of instructions, or one short practice task.',short:1,msg:'Describe your resource.',when:()=>state.source===0},
   {t:'radio',id:'mode',legend:'Are you creating or adapting?',opts:()=>CONTENT.modes,msg:'Choose one.',when:()=>state.source===0},
   {t:'ta',id:'goal',label:'Learning goal',short:1,msg:'State the learning goal.'},
   {t:'ta',id:'action',label:'What learners will do',hint:'For example: compare two options and defend one.',short:1,msg:'Say what learners will do.'},
   {t:'ta',id:'criteria',label:'At least three criteria you can check',hint:'Cover accuracy, fit with what learners will do, and clarity.',short:1,msg:'List at least three criteria.'}]},
 {title:'Draft and revise',intro:`In an AI chat tool from your institution’s list of AI tools, ask for one draft. Save it as version 1. Name the teaching problem, ask for one change, and read the new response. Then decide what to accept, edit, or reject.`,
  starter:true,
  reveal:{summary:'Example draft and revision',note:EXNOTE,text:()=>EX('revise')},
  items:[
   {t:'ta',id:'draftIssue',label:'What the first draft got wrong or missed',short:1,msg:'Note what the draft got wrong or missed.'},
   {t:'ta',id:'followup',label:'Your follow-up',hint:'A short excerpt, or a paraphrase labeled “Paraphrase:”.',short:1,msg:'Note your follow-up.'},
   {t:'ta',id:'change',label:'The real change to what students do',hint:'Not just the wording.',short:1,msg:'Describe the real change.'},
   {t:'ta',id:'kept',label:'What you accepted, edited, or rejected, and why',short:1,msg:'Note what you accepted, edited, or rejected.'}]},
 {title:'Check it',intro:'Check the version learners will actually use. For each check, note what you checked, how, and what you found. Asking AI to confirm its own work isn’t an independent check.',
  reveal:{summary:'Example checks',note:EXNOTE,text:()=>EX('checks')},
  items:[
   {t:'ta',id:'chkContent',label:'Content check',hint:'Redo the math, find and read a source, or test the conclusion against the facts.',short:1,msg:'Describe your content check.'},
   {t:'ta',id:'chkLearner',label:'Learner check',hint:'Try the task using only the student version.',short:1,msg:'Describe your learner check.'},
   {t:'ta',id:'chkFile',label:'File check',hint:'Headings and reading order, readable tables, and links and images that make sense without seeing them.',short:1,msg:'Describe your file check.'},
   {t:'ta',id:'fixes',label:'What you fixed, and what you rechecked',short:1,msg:'Note what you fixed and rechecked.'}]},
 {title:'Decide and explain',intro:'Describe AI’s role honestly, choose a status for a specific use, and plan how you’ll know the resource works. These are your course decisions, not institutional approvals.',
  reveal:{summary:'Example decision',note:EXNOTE,text:()=>EX('decide')},
  items:[
   {t:'ta',id:'role',label:'AI’s role',hint:'What AI did, what you did, and no check you only planned.',short:1,msg:'Describe AI’s role.'},
   {t:'radio',id:'status',legend:'Status',opts:()=>CONTENT.statuses,msg:'Choose a status.'},
   {t:'ta',id:'statusWhy',label:'The use, and why this status fits',short:1,msg:'Explain the use and your status.'},
   {t:'ta',id:'plan',label:'How you’ll know it works',hint:'What students should do differently, the evidence you’ll look at, and what would make you revise.',short:1,msg:'Describe how you’ll know it works.'}]}
];
const hasCase=()=>state.source===1&&state.caseId!==null;
const theCase=()=>CONTENT.cases[state.caseId];
function caseBox(open){if(!hasCase())return '';const c=theCase();return `<details class="case" ${open?'open':''}><summary>${open?'The case':'Case reminder'}: ${esc(c.title)}</summary><ul>${c.facts.map(f=>`<li>${esc(f)}</li>`).join('')}</ul></details>`;}
function caseMessage(){return theCase().starter;}
const shown=i=>!i.when||i.when();
const checkText=i=>CONTENT.checks[i][1];
const fieldIds=STEPS.flatMap(s=>s.items.filter(i=>i.id).map(i=>i.id));
const fresh=()=>{const s={page:0,checks:CONTENT.checks.map(()=>false)};fieldIds.forEach(id=>s[id]=['source','caseId','tool','status','mode'].includes(id)?null:'');return s;};
let state=fresh(),storageOK=true;
try{const saved=JSON.parse(localStorage.getItem(key));if(saved&&typeof saved==='object'){state=Object.assign(fresh(),saved);if(!Array.isArray(state.checks)||state.checks.length!==CONTENT.checks.length)state.checks=CONTENT.checks.map(()=>false);}}catch(e){storageOK=false;}
function persist(){try{localStorage.setItem(key,JSON.stringify(state));storageOK=true;}catch(e){storageOK=false;}
 $('save-status').textContent=storageOK?'Saved in this browser only.':'This browser can’t save your work. Copy or download your review at the end.';}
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
 ${s.starter?`<details><summary>AI Conversation starter</summary><p class="small"><em>${hasCase()?'You can copy this text and paste it into your chat. It isn’t copied into your record.':'Adapt the bracketed parts to your resource, then paste it into your chat. It isn’t copied into your record.'}</em></p><p style="white-space:pre-wrap">${esc(hasCase()?caseMessage():CONTENT.generic.starter)}</p></details>`:''}
 ${s.reveal?(()=>{const r=s.reveal.text(),n=typeof s.reveal.note==='function'?s.reveal.note():s.reveal.note;return `<details><summary>${esc(s.reveal.summary)}</summary><p class="small"><em>${esc(n)}</em></p>${Array.isArray(r)?`<ul class="example-map">${r.map(([a,b])=>a==='File'?`<li>${esc(b)}</li>`:`<li><strong>${esc(a)}:</strong> ${esc(b)}</li>`).join('')}</ul>`:`<p>${esc(r)}</p>`}</details>`;})():''}
 ${(()=>{let n=0;return s.items.map(i=>itemHTML(i,shown(i)&&['ta','radio'].includes(i.t)?++n:0)).join('');})()}
 <div class="actions"><button id="back" class="secondary">${p===1?'Back to instructions':'Previous step'}</button><button id="continue">${p===NSTEP-1?'Review my work':'Continue'}</button></div></section>`;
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
function intro(){$('screen').innerHTML=`<section class="panel"><p class="step">Required practice</p><h2 id="heading" tabindex="-1">Create and review your instructional resource</h2>
 <p>Build one small teaching resource with an actual AI chat, revise it, check it yourself, and decide what it’s ready for. Use your own resource, or continue a provided business case from Module 5.</p>
 <ol class="route"><li>Define the resource.</li><li>Draft and revise it through conversation.</li><li>Check it yourself.</li><li>Decide what it’s ready for, and explain why.</li></ol>
 <p class="small">Share only fictional, public, or approved information, and no student information. Your writing stays in this browser and isn’t graded. No access? Try another tool, or ask your institution’s AI support.</p>
 <div class="actions"><button id="begin">${state.source!==null?'Continue the practice':'Begin the practice'}</button></div></section>`;
 $('begin').onclick=()=>{let p=1;while(p<REVIEW&&stepDone(p))p++;go(p);};}
const v=id=>String(state[id]||'').trim();
function toolName(){return state.tool===null?'':state.tool===OTHER()?v('toolOther'):CONTENT.tools[state.tool].replace(/ \(.*\)$/,'');}
function sections(){const st=state.status===null?'':CONTENT.statuses[state.status];return [
 [1,'Specification',(state.source===1?`Resource: Provided case: ${hasCase()?theCase().title:''}`:`Resource: ${v('task')}\nCreating or adapting: ${state.mode===null?'':CONTENT.modes[state.mode]}`)+`\nLearning goal: ${v('goal')}\nLearners will: ${v('action')}\nCriteria: ${v('criteria')}`],
 [2,'Draft and revision',`What the first draft missed: ${v('draftIssue')}\nMy follow-up: ${v('followup')}\nThe real change: ${v('change')}\nAccepted, edited, or rejected: ${v('kept')}`],
 [3,'Checks',`Content: ${v('chkContent')}\nAs a learner: ${v('chkLearner')}\nFile: ${v('chkFile')}\nFixed and rechecked: ${v('fixes')}`],
 [4,'Decision',`AI's role: ${v('role')}\nStatus: ${st}\nUse and reason: ${v('statusWhy')}\nHow I'll know it works: ${v('plan')}`]];}
function recordText(){return 'CREATE AND REVIEW YOUR INSTRUCTIONAL RESOURCE\nModule 6 — Creating and Adapting Instructional Content\nGenAI Literacy for Faculty\n\n'+sections().map(([,t,b])=>t.toUpperCase()+'\n'+b).join('\n\n')+'\n\nSave this record with your resource in your Workflow Kit folder.\n';}
function review(){if(!recordDone()){let p=1;while(p<REVIEW&&stepDone(p))p++;go(p);return;}
 $('screen').innerHTML=`<section class="panel"><p class="step">Step ${NSTEP} of ${NSTEP}</p><h2 id="heading" tabindex="-1">Review and complete</h2>
 <p>Edit any section if you need to.</p>
 ${sections().map(([p,t,b])=>`<section class="review-item"><h3>${t}</h3><p class="review-text" style="white-space:pre-wrap">${esc(b)}</p><button class="secondary edit-link" data-edit="${p}" aria-label="Edit ${t.toLowerCase()}">Edit</button></section>`).join('')}
 
 <section class="no-print"><h3>Save a copy in your Workflow Kit folder</h3><div class="actions group"><button id="copy" class="secondary">Copy</button><button id="download" class="secondary">Download (.txt)</button><button id="print" class="secondary">Print</button></div><div id="copy-fallback" hidden><label for="copy-text">Copy your record manually</label><textarea id="copy-text" readonly></textarea></div><p id="export-status" role="status"></p>
 <div class="panel"><h3>Mark complete</h3><p>Available when every step is complete.</p><button id="submit" class="gold" ${(LMS.completed||!stepDone(REVIEW))?'disabled':''}>${LMS.completed?'Completion recorded':'Mark complete in Canvas'}</button><p id="submission" role="status">${LMS.completed?'Already complete in Canvas.':''}</p></div>
 <p><button id="clear" class="secondary">Clear saved record</button></p></section>
 <p class="next-note">This is the last practice in the course. Thank you!</p></section>`;
 document.querySelectorAll('[data-edit]').forEach(b=>b.onclick=()=>go(+b.dataset.edit));
 $('copy').onclick=async()=>{try{await navigator.clipboard.writeText(recordText());$('export-status').textContent='Copied.';}catch(e){$('copy-fallback').hidden=false;$('copy-text').value=recordText();$('copy-text').focus();$('copy-text').select();$('export-status').textContent='Copy the selected text with your device’s copy command.';}};
 $('download').onclick=()=>{const url=URL.createObjectURL(new Blob([recordText()],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='instructional-resource-record.txt';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),10000);$('export-status').textContent='Download started. If it’s blocked, use Copy.';};
 $('print').onclick=()=>window.print();
 $('submit').onclick=()=>{if(!stepDone(REVIEW)){$('submission').textContent='Complete every step first.';return;}if(LMS.completed)return;const ok=LMS.submit();$('submission').textContent=ok?'Completion recorded in Canvas.':LMS.connected?'Canvas didn’t confirm completion. Try again, or relaunch from Canvas.':'Preview only: nothing was sent. Launch from Canvas to record completion.';if(ok){$('submit').disabled=true;$('submit').textContent='Completion recorded';}};
 $('clear').onclick=()=>{if(!confirm('Clear your saved record from this browser? This cannot be undone. Canvas completion is not affected.'))return;state=fresh();try{localStorage.removeItem(key);}catch(e){}persist();go(0);};}
persist();render();
