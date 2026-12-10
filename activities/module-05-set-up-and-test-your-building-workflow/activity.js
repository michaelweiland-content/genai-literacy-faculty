'use strict';
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const key='faculty-m05-building-workflow-v1:'+(LMS.connected?(LMS.learner||'lms'):'preview');
const OTHER=()=>CONTENT.tools.length-1;
const NSTEP=CONTENT.steps.length, REVIEW=NSTEP;
const filled=v=>String(v||'').trim().length>0;

/* Step definitions. Item types: ta (textarea), radio, other (text field shown for the last tool), check (required checkbox), html (static). */
const STEPS=[
 {title:'Choose your tool',intro:`Start at your institution’s list of AI tools. Choose a chat tool, follow its instructions, and sign in with your institutional account. Then send a short test message. Use a chat tool for open conversation, not a bot builder.`,
  items:[
   {t:'radio',id:'source',legend:'What will you work on?',opts:()=>CONTENT.sources,msg:'Choose one.',rerender:1},
   {t:'radio',id:'caseId',legend:'Which case?',opts:()=>CONTENT.cases.map(c=>c.title),msg:'Choose a case.',when:()=>state.source===1,rerender:1},
   {t:'html',html:()=>caseBox(true),when:()=>hasCase()},
   {t:'ta',id:'task',label:'Your teaching task',hint:'The small piece of work you want help with, such as one practice problem or a short set of questions.',short:1,msg:'Describe your task.',when:()=>state.source===0},
   {t:'radio',id:'tool',legend:'Which tool did you choose?',opts:()=>CONTENT.tools,msg:'Choose a tool.'},
   {t:'other',id:'toolOther',label:'Name of the tool',msg:'Name the tool.'},
   {t:'ta',id:'access',label:'How you got in',hint:'For example: from my institution’s list of AI tools, signed in with my institutional account.',short:1,msg:'Note how you got in.'},
   {t:'ta',id:'confirmed',label:'What your test message confirmed',hint:'For example: I can send messages and get replies. I didn’t find a download button.',short:1,msg:'Note what your test confirmed.'}]},
 {title:'Write reusable instructions',intro:'Write a short set of instructions you can paste in each time you do this task. Video 2 named four parts. A sentence or two for each is enough.',
  reveal:{summary:'Example instructions',note:()=>hasCase()?'An example for this case. Write your own.':'An example for a different task. Write your own.',text:()=>hasCase()?theCase().instructions:CONTENT.genericInstructions},
  items:[
   {t:'ta',id:'insDo',label:'What to do',short:1,msg:'Say what to do.'},
   {t:'ta',id:'insMissing',label:'What to ask if something is missing',short:1,msg:'Say what to ask if something is missing.'},
   {t:'ta',id:'insFormat',label:'How to format the result',short:1,msg:'Say how to format the result.'},
   {t:'ta',id:'insStop',label:'When to stop for your review',short:1,msg:'Say when to stop for your review.'}]},
 {title:'Test one step',intro:'Hand the AI one step, and test one instruction. Paste your instructions and a short brief into your chat, but leave the learning goal out on purpose. Does the tool ask for it, invent one, or keep going? Then respond to what you see, as you did in Module 2.',
  starter:true,
  items:[
   {t:'ta',id:'handoff',label:'The step you handed to the AI',short:1,msg:'Name the step you handed off.'},
   {t:'ta',id:'expected',label:'What you expected',short:1,msg:'Note what you expected.'},
   {t:'ta',id:'happened',label:'What happened',hint:'A short excerpt, or a paraphrase labeled “Paraphrase:”.',short:1,msg:'Note what happened.'},
   {t:'ta',id:'followup',label:'Your follow-up, and what changed',hint:'For example: you supplied the goal, corrected a label, or asked it to stop sooner.',short:1,msg:'Note your follow-up and what changed.'},
   {t:'ta',id:'nextStep',label:'Your next step',hint:'Keep the instructions, or revise one and test it again.',short:1,msg:'Note your next step.'}]},
 {title:'Save and check',intro:'Copy the result into a Word or Google Docs document. Save it in a Workflow Kit folder inside your course folder. Close it, then reopen it from that folder, and compare it with the chat.',
  reveal:{summary:'Example file name and check',note:()=>hasCase()?'An example for this case. Describe your own file.':'An example for a different task. Describe your own file.',text:()=>[['File name',hasCase()?theCase().fileName:CONTENT.genericFile],['What came through',hasCase()?theCase().checkExample:CONTENT.genericCheck]]},
  items:[
   {t:'ta',id:'fileName',label:'File name',hint:'Task, version, and status. For example: quiz-feedback-v1-draft.',short:1,msg:'Note the file name.'},
   {t:'ta',id:'fileWhere',label:'Where you saved it',hint:'A general description is enough, such as “Workflow Kit folder in OneDrive.”',short:1,msg:'Note where you saved it.'},
   {t:'ta',id:'fileCheck',label:'What came through, and what you fixed',hint:'Check headings, lists, tables, labels, and notes. Did instructor notes stay out of the student version?',short:1,msg:'Note what came through and what you fixed.'}]},
 {title:'Your Workflow Kit',intro:'Your Workflow Kit folder now holds your tool notes, your instructions, your test, and your saved sample. You’ll start Module 6 from it.',
  reveal:{summary:'Example Workflow Kit folder',note:'File names will match your task.',text:()=>CONTENT.kitExample.map(f=>['File',f])},
  items:[
   {t:'ta',id:'revisit',label:'One change that would make you test again',hint:'For example: a new kind of source, a different format, or a different tool.',short:1,msg:'Name one change that would make you test again.'},
   {t:'ta',id:'module6',label:'What you plan to build in Module 6',short:1,msg:'Note what you plan to build in Module 6.'}]}
];
const hasCase=()=>state.source===1&&state.caseId!==null;
const theCase=()=>CONTENT.cases[state.caseId];
function caseBox(open){if(!hasCase())return '';const c=theCase();return `<details class="case" ${open?'open':''}><summary>${open?'The case':'Case reminder'}: ${esc(c.title)}</summary><ul>${c.facts.map(f=>`<li>${esc(f)}</li>`).join('')}</ul></details>`;}
function caseMessage(){return theCase().testMessage;}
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
 ${s.starter?`<details><summary>AI Conversation starter</summary><p class="small"><em>${hasCase()?'You can copy this text and paste it into your chat. Replace the bracketed part with your instructions. The learning goal is left out on purpose. It isn’t copied into your record.':'Adapt this text to your task, then paste it into your chat. Leave out the learning goal on purpose. It isn’t copied into your record.'}</em></p><p style="white-space:pre-wrap">${esc(hasCase()?caseMessage():CONTENT.genericTest)}</p></details>`:''}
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
function intro(){$('screen').innerHTML=`<section class="panel"><p class="step">Required practice</p><h2 id="heading" tabindex="-1">Set up and test your building workflow</h2>
 <p>Use your own teaching task, or a provided business case, to set up a small workflow and test it in an actual AI chat.</p>
 <ol class="route"><li>Choose a tool and confirm it works.</li><li>Write reusable instructions.</li><li>Test one step, and respond to what you see.</li><li>Save the result, reopen it, and check it.</li><li>Gather your Workflow Kit for Module 6.</li></ol>
 <p class="small">Share only fictional, public, or approved information, and no student information. Your writing stays in this browser and isn’t graded. No access? Try another tool, or ask your institution’s AI support.</p>
 <div class="actions"><button id="begin">${state.source!==null?'Continue the practice':'Begin the practice'}</button></div></section>`;
 $('begin').onclick=()=>{let p=1;while(p<REVIEW&&stepDone(p))p++;go(p);};}
const v=id=>String(state[id]||'').trim();
function toolName(){return state.tool===null?'':state.tool===OTHER()?v('toolOther'):CONTENT.tools[state.tool].replace(/ \(.*\)$/,'');}
function sections(){return [
 [1,'Tool',(state.source===1?`Working on: Provided case: ${hasCase()?theCase().title:''}`:`Working on: ${v('task')}`)+`\nTool: ${toolName()}\nHow I got in: ${v('access')}\nMy test message confirmed: ${v('confirmed')}`],
 [2,'Reusable instructions',`What to do: ${v('insDo')}\nIf something is missing: ${v('insMissing')}\nFormat: ${v('insFormat')}\nStop for my review: ${v('insStop')}`],
 [3,'Test',`Step handed off: ${v('handoff')}\nExpected: ${v('expected')}\nWhat happened: ${v('happened')}\nMy follow-up and what changed: ${v('followup')}\nNext step: ${v('nextStep')}`],
 [4,'Saved file',`File name: ${v('fileName')}\nSaved in: ${v('fileWhere')}\nWhat came through and what I fixed: ${v('fileCheck')}`],
 [5,'Workflow Kit',`Test again if: ${v('revisit')}\nPlan for Module 6: ${v('module6')}`]];}
function recordText(){return 'SET UP AND TEST YOUR BUILDING WORKFLOW\nModule 5 — Working with GenAI: Tools, Skills, and Workflows\nGenAI Literacy for Faculty\n\n'+sections().map(([,t,b])=>t.toUpperCase()+'\n'+b).join('\n\n')+'\n\nSave this record in your Workflow Kit folder. You will start Module 6 from it.\n';}
function review(){if(!recordDone()){let p=1;while(p<REVIEW&&stepDone(p))p++;go(p);return;}
 $('screen').innerHTML=`<section class="panel"><p class="step">Step ${NSTEP} of ${NSTEP}</p><h2 id="heading" tabindex="-1">Review and complete</h2>
 <p>Edit any section if you need to.</p>
 ${sections().map(([p,t,b])=>`<section class="review-item"><h3>${t}</h3><p class="review-text" style="white-space:pre-wrap">${esc(b)}</p><button class="secondary edit-link" data-edit="${p}" aria-label="Edit ${t.toLowerCase()}">Edit</button></section>`).join('')}
 
 <section class="no-print"><h3>Save a copy in your Workflow Kit folder</h3><div class="actions group"><button id="copy" class="secondary">Copy</button><button id="download" class="secondary">Download (.txt)</button><button id="print" class="secondary">Print</button></div><div id="copy-fallback" hidden><label for="copy-text">Copy your record manually</label><textarea id="copy-text" readonly></textarea></div><p id="export-status" role="status"></p>
 <div class="panel"><h3>Mark complete</h3><p>Available when every step is complete.</p><button id="submit" class="gold" ${(LMS.completed||!stepDone(REVIEW))?'disabled':''}>${LMS.completed?'Completion recorded':'Mark complete in Canvas'}</button><p id="submission" role="status">${LMS.completed?'Already complete in Canvas.':''}</p></div>
 <p><button id="clear" class="secondary">Clear saved record</button></p></section>
 <p class="next-note">Next: <strong>Module 6</strong>. Start from your Workflow Kit.</p></section>`;
 document.querySelectorAll('[data-edit]').forEach(b=>b.onclick=()=>go(+b.dataset.edit));
 $('copy').onclick=async()=>{try{await navigator.clipboard.writeText(recordText());$('export-status').textContent='Copied.';}catch(e){$('copy-fallback').hidden=false;$('copy-text').value=recordText();$('copy-text').focus();$('copy-text').select();$('export-status').textContent='Copy the selected text with your device’s copy command.';}};
 $('download').onclick=()=>{const url=URL.createObjectURL(new Blob([recordText()],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='building-workflow-record.txt';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),10000);$('export-status').textContent='Download started. If it’s blocked, use Copy.';};
 $('print').onclick=()=>window.print();
 $('submit').onclick=()=>{if(!stepDone(REVIEW)){$('submission').textContent='Complete every step first.';return;}if(LMS.completed)return;const ok=LMS.submit();$('submission').textContent=ok?'Completion recorded in Canvas.':LMS.connected?'Canvas didn’t confirm completion. Try again, or relaunch from Canvas.':'Preview only: nothing was sent. Launch from Canvas to record completion.';if(ok){$('submit').disabled=true;$('submit').textContent='Completion recorded';}};
 $('clear').onclick=()=>{if(!confirm('Clear your saved record from this browser? This cannot be undone. Canvas completion is not affected.'))return;state=fresh();try{localStorage.removeItem(key);}catch(e){}persist();go(0);};}
persist();render();
