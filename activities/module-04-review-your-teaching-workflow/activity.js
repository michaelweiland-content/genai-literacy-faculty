'use strict';
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const key='faculty-m04-workflow-review-v1:'+(LMS.connected?(LMS.learner||'lms'):'preview');
const OTHER=()=>CONTENT.tools.length-1;
const NSTEP=CONTENT.steps.length, REVIEW=NSTEP;
const filled=v=>String(v||'').trim().length>0;

/* Step definitions. Item types: ta (textarea), radio, other (text field shown for the last tool), check (required checkbox), html (static). */
const STEPS=[
 {title:'Starting point',intro:`Review the plan you made in Module 3: your own decision, or the provided case you used.`,
  items:[
   {t:'radio',id:'source',legend:'What are you reviewing?',opts:()=>CONTENT.sources,msg:'Choose one.',rerender:1},
   {t:'radio',id:'caseId',legend:'Which case?',opts:()=>CONTENT.cases.map(c=>c.title),msg:'Choose a case.',when:()=>state.source===1,rerender:1},
   {t:'html',html:()=>caseBox(true),when:()=>hasCase()},
   {t:'radio',id:'tool',legend:'Which tool will you use for the critique?',opts:()=>CONTENT.tools,msg:'Choose a tool.',when:()=>state.source===0},
   {t:'other',id:'toolOther',label:'Name of the tool',msg:'Name the tool.',when:()=>state.source===0},
   {t:'ta',id:'decision3',label:'Your Module 3 decision, in a sentence or two',short:1,msg:'Note your Module 3 decision.'}]},
 {title:'Map your workflow',intro:'Your workflow is the path from your Module 3 plan to what students receive. Video 1 introduced its four stages: inputs, AI output, your review, and learners. Describe your purpose and each stage in a few words, and leave out anything sensitive.',
  reveal:{summary:'Example workflow map',note:()=>hasCase()?'An example for this case. Your plan may differ.':'An example for a different plan. Describe your own.',text:()=>hasCase()?theCase().mapExample:CONTENT.mapExample},
  items:[
   {t:'ta',id:'purpose',label:'Purpose',hint:'What should students learn, and how will AI help?',short:1,msg:'Note the purpose.'},
   {t:'ta',id:'inputs',label:'Inputs',hint:'What will you share with the AI, and is it OK to share in this tool?',short:1,msg:'Describe the inputs.'},
   {t:'ta',id:'output',label:'AI output',hint:'What will the AI produce, and what could be wrong or missing?',short:1,msg:'Describe the AI output.'},
   {t:'ta',id:'myreview',label:'Your review',hint:'What will you check and decide before students see it?',short:1,msg:'Describe your review.'},
   {t:'ta',id:'learners',label:'Learners',hint:'Who receives it, and in what form?',short:1,msg:'Describe what reaches learners.'}]},
 {title:'AI critique',intro:`Ask an AI chat to critique a short, safe description of your plan. Respond to it at least once.`,
  starter:true,
  items:[
   {t:'ta',id:'aiRaised',label:'What the AI raised',hint:'A short excerpt, or a paraphrase labeled “Paraphrase:”.',short:1,msg:'Note what the AI raised.'},
   {t:'ta',id:'myResponse',label:'How you responded',short:1,msg:'Note how you responded.'},
   {t:'ta',id:'judged',label:'What you accepted or questioned, and why',short:1,msg:'Explain your judgment.'}]},
 {title:'Check guidance',intro:`Check guidance yourself; an AI summary is not a substitute. Good places to start: your institution’s list of AI tools, your institution’s data classification guidance, and your institution’s AI guidelines.`,
  items:[
   {t:'html',html:'<h3 class="subhead">Check 1</h3>'},
   {t:'ta',id:'c1what',label:'What you checked',short:1,msg:'Note what you checked.'},
   {t:'ta',id:'c1means',label:'What it means for your plan',short:1,msg:'Note what it means for your plan.'},
   {t:'ta',id:'c1next',label:'What you’ll do next',hint:'If something is still unclear, say which step is on hold.',short:1,msg:'Note what you will do next.'},
   {t:'html',html:'<h3 class="subhead">Check 2 (optional)</h3>'},
   {t:'ta',id:'c2what',label:'What you checked',short:1,optional:1},
   {t:'ta',id:'c2means',label:'What it means for your plan',short:1,optional:1},
   {t:'ta',id:'c2next',label:'What you’ll do next',short:1,optional:1}]},
 {title:'Revise the plan',intro:'Consider information, accuracy, fairness, access, and transparency, even if the AI didn’t raise them.',
  reveal:{summary:'Example statement of AI’s role',note:'Adapt it to what actually happened.',text:()=>CONTENT.roleExample},
  items:[
   {t:'ta',id:'changes',label:'What you will change or protect',msg:'Note what you will change or protect.'},
   {t:'ta',id:'aiRole',label:'Your statement of AI’s role',hint:'Two or three sentences: what AI did, and what you have and haven’t reviewed.',short:1,msg:'Write a short statement of AI’s role.'}]},
 {title:'Choose a status',intro:'A well-reasoned hold or revise is a good outcome. These are course planning choices, not institutional approvals.',
  items:[
   {t:'radio',id:'status',legend:'Which status fits?',opts:()=>CONTENT.statuses,msg:'Choose a status.'},
   {t:'ta',id:'why',label:'Why, and your next step',short:1,msg:'Explain your status and next step.'}]}
];
const hasCase=()=>state.source===1&&state.caseId!==null;
const theCase=()=>CONTENT.cases[state.caseId];
function caseBox(open){if(!hasCase())return '';const c=theCase();return `<details class="case" ${open?'open':''}><summary>${open?'The case':'Case reminder'}: ${esc(c.title)}</summary><ul>${c.facts.map(f=>`<li>${esc(f)}</li>`).join('')}</ul><p class="label">Constraints</p><ul>${c.constraints.map(f=>`<li>${esc(f)}</li>`).join('')}</ul></details>`;}
function caseMessage(){return theCase().starter;}
const shown=i=>!i.when||i.when();
const checkText=i=>CONTENT.checks[i][1];
const fieldIds=STEPS.flatMap(s=>s.items.filter(i=>i.id).map(i=>i.id));
const fresh=()=>{const s={page:0,checks:CONTENT.checks.map(()=>false)};fieldIds.forEach(id=>s[id]=['source','caseId','tool','status'].includes(id)?null:'');return s;};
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
 ${s.starter?(hasCase()?`<details><summary>AI Conversation starter</summary><p class="small"><em>You can copy this text and paste it into your chat. Replace the bracketed part with your decision. It isn’t copied into your review.</em></p><p>${esc(caseMessage())}</p></details>`:`<details><summary>AI Conversation starter</summary><p class="small"><em>Adapt this text to your plan, then paste it into your chat. It isn’t copied into your review.</em></p><p>${esc(CONTENT.exampleOpening)}</p></details>`):''}
 ${s.reveal?(()=>{const r=s.reveal.text(),n=typeof s.reveal.note==='function'?s.reveal.note():s.reveal.note;return `<details><summary>${esc(s.reveal.summary)}</summary><p class="small"><em>${esc(n)}</em></p>${Array.isArray(r)?`<ul class="example-map">${r.map(([a,b])=>`<li><strong>${esc(a)}:</strong> ${esc(b)}</li>`).join('')}</ul>`:`<p>${esc(r)}</p>`}</details>`;})():''}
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
function intro(){$('screen').innerHTML=`<section class="panel"><p class="step">Required practice</p><h2 id="heading" tabindex="-1">Review your teaching workflow</h2>
 <p>Take the plan from Module 3, your own or a provided case, and check it before anything is built.</p>
 <ol class="route"><li>Map your workflow.</li><li>Get a critique from an actual AI chat.</li><li>Check guidance yourself.</li><li>Revise the plan and choose a status: proceed, revise, or hold.</li><li>Review, keep a copy, and mark complete.</li></ol>
 <p class="small">Share only fictional, public, or approved information, and no student information. Your writing stays in this browser and isn’t graded. No access? Try another tool, or ask your institution’s AI support.</p>
 <div class="actions"><button id="begin">${state.source!==null?'Continue the practice':'Begin the practice'}</button></div></section>`;
 $('begin').onclick=()=>{let p=1;while(p<REVIEW&&stepDone(p))p++;go(p);};}
const v=id=>String(state[id]||'').trim();
function toolName(){return state.tool===null?'':state.tool===OTHER()?v('toolOther'):CONTENT.tools[state.tool].replace(/ \(.*\)$/,'');}
function sections(){const c2=filled(state.c2what)||filled(state.c2means)||filled(state.c2next);return [
 [1,'Starting point',(state.source===1?`Reviewing: Provided case: ${hasCase()?theCase().title:''}`:`Reviewing: My own Module 3 decision\nCritique tool: ${toolName()}`)+`\nModule 3 decision: ${v('decision3')}`],
 [2,'Workflow map',`Purpose: ${v('purpose')}\nInputs: ${v('inputs')}\nAI output: ${v('output')}\nMy review: ${v('myreview')}\nLearners: ${v('learners')}`],
 [3,'AI critique',`AI raised: ${v('aiRaised')}\nMy response: ${v('myResponse')}\nAccepted or questioned: ${v('judged')}`],
 [4,'Guidance checks',`Check 1: ${v('c1what')}\nMeans for my plan: ${v('c1means')}\nNext: ${v('c1next')}`+(c2?`\n\nCheck 2: ${v('c2what')}\nMeans for my plan: ${v('c2means')}\nNext: ${v('c2next')}`:'')],
 [5,'Revisions',`Changes: ${v('changes')}\nAI's role: ${v('aiRole')}`],
 [6,'Status',`Status: ${state.status===null?'':CONTENT.statuses[state.status].split(':')[0]}\nWhy and next step: ${v('why')}`]];}
function recordText(){return 'REVIEW YOUR TEACHING WORKFLOW\nModule 4 — Responsible AI in Academic Practice\nGenAI Literacy for Faculty\n\n'+sections().map(([,t,b])=>t.toUpperCase()+'\n'+b).join('\n\n')+'\n\nCarry into Modules 5 and 6: your status, conditions, and planned checks.\n';}
function review(){if(!recordDone()){let p=1;while(p<REVIEW&&stepDone(p))p++;go(p);return;}
 $('screen').innerHTML=`<section class="panel"><p class="step">Step ${NSTEP} of ${NSTEP}</p><h2 id="heading" tabindex="-1">Review and complete</h2>
 <p>Edit any section if you need to.</p>
 ${sections().map(([p,t,b])=>`<section class="review-item"><h3>${t}</h3><p class="review-text" style="white-space:pre-wrap">${esc(b)}</p><button class="secondary edit-link" data-edit="${p}" aria-label="Edit ${t.toLowerCase()}">Edit</button></section>`).join('')}
 
 <section class="no-print"><h3>Keep a copy for Modules 5 and 6</h3><div class="actions group"><button id="copy" class="secondary">Copy</button><button id="download" class="secondary">Download (.txt)</button><button id="print" class="secondary">Print</button></div><div id="copy-fallback" hidden><label for="copy-text">Copy your review manually</label><textarea id="copy-text" readonly></textarea></div><p id="export-status" role="status"></p>
 <div class="panel"><h3>Mark complete</h3><p>Available when every step is complete.</p><button id="submit" class="gold" ${(LMS.completed||!stepDone(REVIEW))?'disabled':''}>${LMS.completed?'Completion recorded':'Mark complete in Canvas'}</button><p id="submission" role="status">${LMS.completed?'Already complete in Canvas.':''}</p></div>
 <p><button id="clear" class="secondary">Clear saved review</button></p></section>
 <p class="next-note">Next: <strong>Video 4: Decide What Can Move Forward</strong>.</p></section>`;
 document.querySelectorAll('[data-edit]').forEach(b=>b.onclick=()=>go(+b.dataset.edit));
 $('copy').onclick=async()=>{try{await navigator.clipboard.writeText(recordText());$('export-status').textContent='Copied.';}catch(e){$('copy-fallback').hidden=false;$('copy-text').value=recordText();$('copy-text').focus();$('copy-text').select();$('export-status').textContent='Copy the selected text with your device’s copy command.';}};
 $('download').onclick=()=>{const url=URL.createObjectURL(new Blob([recordText()],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='workflow-review.txt';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),10000);$('export-status').textContent='Download started. If it’s blocked, use Copy.';};
 $('print').onclick=()=>window.print();
 $('submit').onclick=()=>{if(!stepDone(REVIEW)){$('submission').textContent='Complete every step first.';return;}if(LMS.completed)return;const ok=LMS.submit();$('submission').textContent=ok?'Completion recorded in Canvas.':LMS.connected?'Canvas didn’t confirm completion. Try again, or relaunch from Canvas.':'Preview only: nothing was sent. Launch from Canvas to record completion.';if(ok){$('submit').disabled=true;$('submit').textContent='Completion recorded';}};
 $('clear').onclick=()=>{if(!confirm('Clear your saved review from this browser? This cannot be undone. Canvas completion is not affected.'))return;state=fresh();try{localStorage.removeItem(key);}catch(e){}persist();go(0);};}
persist();render();
