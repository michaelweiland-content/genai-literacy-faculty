'use strict';
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const key='faculty-m02-guide-conversation-v2:'+(LMS.connected?(LMS.learner||'lms'):'preview');
const OTHER=()=>CONTENT.tools.length-1;
const fu=()=>({reply:'',sent:'',moves:[],why:''});
const fresh=()=>({page:0,tool:null,toolOther:'',task:'',uncertain:'',opening:'',f:[fu(),fu()],reply3:'',clearer:'',observed:'',suggested:'',verified:'',nothingVerified:false,next:'',checks:CONTENT.checks.map(()=>false)});
let state=fresh(),storageOK=true;
try{const saved=JSON.parse(localStorage.getItem(key));if(saved&&typeof saved==='object'){state=Object.assign(fresh(),saved);if(!Array.isArray(state.f)||state.f.length!==2)state.f=[fu(),fu()];if(!Array.isArray(state.checks)||state.checks.length!==CONTENT.checks.length)state.checks=CONTENT.checks.map(()=>false);}}catch(e){storageOK=false;}
function persist(){try{localStorage.setItem(key,JSON.stringify(state));storageOK=true;}catch(e){storageOK=false;}
 $('save-status').textContent=storageOK?'Your record is saved in this browser. Keep your own copy from the final step; it is not sent to Canvas.':'This browser cannot save your writing. Keep the activity open and copy or download your record at the final step.';}
const filled=v=>String(v||'').trim().length>0;
const stepDone=[
 ()=>state.tool!==null&&(state.tool!==OTHER()||filled(state.toolOther)),
 ()=>filled(state.task)&&filled(state.uncertain)&&filled(state.opening),
 ()=>filled(state.f[0].reply)&&filled(state.f[0].sent)&&state.f[0].moves.length>0&&filled(state.f[0].why),
 ()=>filled(state.f[1].reply)&&filled(state.f[1].sent)&&state.f[1].moves.length>0&&filled(state.f[1].why),
 ()=>filled(state.clearer)&&filled(state.observed)&&filled(state.suggested)&&(state.nothingVerified||filled(state.verified))&&filled(state.next),
 ()=>recordDone()];
const recordDone=()=>stepDone.slice(0,5).every(f=>f());
const reachable=p=>p<=1||stepDone.slice(0,p-1).every(f=>f());
$('connection').textContent=LMS.connected?(LMS.completed?'Canvas already records this practice as complete. You can revisit and keep a copy of your record.':'Canvas connection active. Completion is recorded when you select Mark complete in Canvas; your writing stays in this browser.'):'Preview mode — no Canvas connection. You can practice and keep your record, but no completion can be sent to Canvas.';
function nav(){$('navigation').innerHTML=state.page===0?'':`<ul class="scenario-nav">${CONTENT.steps.map((n,i)=>`<li><button data-page="${i+1}" ${state.page===i+1?'aria-current="step"':''} ${reachable(i+1)?'':'disabled'}>${i+1}. ${n}<span>${stepDone[i]()?'Done':reachable(i+1)?'In progress':'Locked'}</span></button></li>`).join('')}</ul>`;
 document.querySelectorAll('[data-page]').forEach(b=>b.onclick=()=>go(+b.dataset.page));}
function navUpdate(){const bs=document.querySelectorAll('#navigation [data-page]');if(!bs.length)return nav();bs.forEach(b=>{const i=+b.dataset.page-1;b.disabled=!reachable(i+1);b.querySelector('span').textContent=stepDone[i]()?'Done':reachable(i+1)?'In progress':'Locked';});}
function go(p){if(!reachable(p))return;state.page=p;persist();render();const h=$('heading');if(h){h.focus();h.scrollIntoView({block:'start'});}}
function render(){nav();$('message').textContent='';[intro,toolStep,openingStep,()=>followStep(0),()=>followStep(1),closeStep,review][state.page]();}
const ta=(id,label,hint,val,cls='')=>`<label class="qlabel" for="${id}">${label}</label>${hint?`<p class="hint" id="${id}-hint">${hint}</p>`:''}<textarea id="${id}" class="${cls}" ${hint?`aria-describedby="${id}-hint ${id}-err"`:`aria-describedby="${id}-err"`}>${esc(val)}</textarea><p class="error" id="${id}-err"></p>`;
const box=inner=>`<div class="question">${inner}</div>`;
function actions(p){return `<div class="actions"><button id="back" class="secondary">${p===1?'Back to instructions':'Previous step'}</button><button id="continue">${p===5?'Review my record':'Continue'}</button></div>`;}
function wire(p,fields){
 fields.forEach(([id,set])=>{const el=$(id);if(el){const h=()=>{set(el);clearChecks();persist();navUpdate();};if(el.type==='checkbox')el.onchange=h;else el.oninput=h;}});
 $('back').onclick=()=>go(p-1);
 $('continue').onclick=()=>{const missing=validate(p);if(missing){missing.focus();$('message').textContent='Complete the required items on this step.';return;}go(p+1);};}
function clearChecks(){if(state.checks.some(Boolean)){state.checks=state.checks.map(()=>false);}}
function err(id,msg){const e=$(id+'-err');if(e)e.textContent=msg;const el=$(id);if(el){if(msg)el.setAttribute('aria-invalid','true');else el.removeAttribute('aria-invalid');}return msg?el:null;}
function validate(p){let first=null;const need=(id,ok,msg)=>{const r=err(id,ok?'':msg);if(r&&!first)first=r;};
 if(p===1){const g=$('tool-err');g.textContent=state.tool===null?'Choose the tool you used.':'';if(state.tool===null&&!first)first=document.querySelector('[name=tool]');
  if(state.tool===OTHER())need('toolOther',filled(state.toolOther),'Name the tool.');}
 if(p===2){need('task',filled(state.task),'Describe your teaching task.');need('uncertain',filled(state.uncertain),'Note what was uncertain.');need('opening',filled(state.opening),'Record the opening you sent.');}
 if(p===3||p===4){const i=p-3,f=state.f[i];need('reply',filled(f.reply),'Record the AI reply.');need('sent',filled(f.sent),'Record your follow-up.');
  const m=$('moves-err');m.textContent=f.moves.length?'':'Choose at least one move.';if(!f.moves.length&&!first)first=document.querySelector('[name=moves]');need('why',filled(f.why),'Explain your choice.');}
 if(p===5){need('clearer',filled(state.clearer),'Describe what became clearer.');need('observed',filled(state.observed),'Note what you observed.');need('suggested',filled(state.suggested),'Note what AI suggested.');
  need('verified',state.nothingVerified||filled(state.verified),'Note what you verified, or check the box below.');need('next',filled(state.next),'Name your next step.');}
 return first;}
function intro(){$('screen').innerHTML=`<section class="panel"><p class="step">After the activity · Required practice</p><h2 id="heading" tabindex="-1">Use an actual AI chat to develop your teaching task</h2>
 <p>In this practice you will hold a real conversation in an AI chat tool, then record what happened and the judgments you made. You will carry the record into Module 3.</p>
 <p><strong>The minimum:</strong> your opening plus <strong>two follow-ups that respond to the actual replies</strong>, in the same conversation. A longer chat is not automatically better.</p>
 <ol class="route"><li>Choose an eligible tool and hold the conversation.</li><li>Record your opening, both follow-ups, and why you made each move.</li><li>Close the exchange: what became clearer, what is verified, and your next step.</li><li>Review your record, keep a copy, and select <strong>Mark complete in Canvas</strong>.</li></ol>
 <p class="small">Use fictional, public, or other information you have verified may be shared in the selected tool. Removing names alone does not make sensitive material shareable. Do not enter personal student information here. Your writing is saved in this browser when available and is not sent to Canvas; the activity records completion only and does not grade your writing.</p>
 <p class="small">Can't access a tool? Try another AI chat tool, or ask your institution’s AI support and your course support channel. No purchase is required. The practice stays incomplete until you can hold an actual chat.</p>
 <div class="actions"><button id="begin">${recordDone()||state.tool!==null?'Continue the practice':'Begin the practice'}</button></div></section>`;
 $('begin').onclick=()=>{let p=1;while(p<6&&stepDone[p-1]())p++;go(p);};}
function toolStep(){$('screen').innerHTML=`<section class="panel"><p class="step">Step 1 of 6</p><h2 id="heading" tabindex="-1">Choose your tool</h2>
 <p>Start at your institution’s list of AI tools. Choose a conversational tool available to you, follow its access instructions, and use its chat. Check its data-use guidance before sharing material: a listed tool is not approved for every kind of information.</p>
 <fieldset class="question" aria-describedby="tool-err"><legend>Which tool did you use?</legend>${CONTENT.tools.map((t,j)=>`<label class="check"><input type="radio" name="tool" value="${j}" ${state.tool===j?'checked':''}><span>${String.fromCharCode(65+j)}. ${esc(t)}</span></label>`).join('')}<p class="error" id="tool-err"></p>
 <div id="other-wrap" ${state.tool===OTHER()?'':'hidden'}><label class="qlabel" for="toolOther">Name of the tool</label><input type="text" id="toolOther" value="${esc(state.toolOther)}" aria-describedby="toolOther-err"><p class="error" id="toolOther-err"></p></div></fieldset>
 ${actions(1)}</section>`;
 document.querySelectorAll('[name=tool]').forEach(r=>r.onchange=()=>{state.tool=+r.value;$('other-wrap').hidden=state.tool!==OTHER();$('tool-err').textContent='';clearChecks();persist();navUpdate();});
 wire(1,[['toolOther',el=>state.toolOther=el.value]]);}
function openingStep(){$('screen').innerHTML=`<section class="panel"><p class="step">Step 2 of 6</p><h2 id="heading" tabindex="-1">Your opening</h2>
 <p>Retrieve your Module 1 teaching-task brief. Begin with what you want to understand or improve, enough context to start, and any immediate boundary. You may invite a clarifying question; you do not need to specify a finished product.</p>
 <details><summary>See an example opening</summary><p>“${esc(CONTENT.exampleOpening)}”</p><p class="small">Adapt your own; the example is not copied into your record.</p></details>
 ${box(ta('task','1. Your teaching task','One or two sentences from your Module 1 brief.',state.task,'short'))}
 ${box(ta('uncertain','2. What was uncertain when you began?','What did you want to understand or decide?',state.uncertain,'short'))}
 ${box(ta('opening','3. The opening you actually sent','Paste it or write a clearly labeled paraphrase.',state.opening))}
 ${actions(2)}</section>`;
 wire(2,[['task',el=>state.task=el.value],['uncertain',el=>state.uncertain=el.value],['opening',el=>state.opening=el.value]]);}
function followStep(i){const f=state.f[i],p=i+3,n=i===0?'first':'second';
 $('screen').innerHTML=`<section class="panel"><p class="step">Step ${p} of 6</p><h2 id="heading" tabindex="-1">${i===0?'First':'Second'} follow-up</h2>
 <p>${i===0?'Read the reply to your opening and respond to something it actually says.':'Read the next reply and guide the conversation again, in the same chat.'} Record brief, nonsensitive excerpts or clearly labeled paraphrases. Do not present invented replies as observed output.</p>
 ${box(ta('reply',`1. What the AI said ${i===0?'in reply to your opening':'in reply to your first follow-up'}`,'A brief excerpt, or a paraphrase labeled “Paraphrase:”.',f.reply))}
 ${box(ta('sent',`2. Your ${n} follow-up`,'What you actually sent.',f.sent))}
 <fieldset class="question" aria-describedby="moves-err"><legend>3. Which move(s) did you make?</legend>${CONTENT.moves.map((m,j)=>`<label class="check"><input type="checkbox" name="moves" value="${j}" ${f.moves.includes(j)?'checked':''}><span>${esc(m)}</span></label>`).join('')}<p class="error" id="moves-err"></p></fieldset>
 ${box(ta('why','4. Why did you make that move?','Connect your choice to something specific in the reply.',f.why,'short'))}
 ${i===1?box(ta('reply3','5. What the AI said next (optional)','Useful if the reply shaped your next step.',state.reply3,'short')):''}
 ${actions(p)}</section>`;
 document.querySelectorAll('[name=moves]').forEach(c=>c.onchange=()=>{const v=+c.value;f.moves=c.checked?[...new Set([...f.moves,v])].sort():f.moves.filter(x=>x!==v);$('moves-err').textContent='';clearChecks();persist();navUpdate();});
 const fields=[['reply',el=>f.reply=el.value],['sent',el=>f.sent=el.value],['why',el=>f.why=el.value]];
 if(i===1)fields.push(['reply3',el=>state.reply3=el.value]);
 wire(p,fields);}
function closeStep(){$('screen').innerHTML=`<section class="panel"><p class="step">Step 5 of 6</p><h2 id="heading" tabindex="-1">Close the exchange</h2>
 <p>Decide where to stop. A useful ending can be a clear question to investigate rather than a finished recommendation.</p>
 ${box(ta('clearer','1. What became clearer?','A decision, distinction, question, or possible approach that emerged.',state.clearer,'short'))}
 <fieldset class="question"><legend>2. Evidence status</legend><p class="hint">Keep these separate. A repeated or agreeable claim is still a suggestion until you check it.</p>
 ${ta('observed','What you observed','From your teaching or the actual replies.',state.observed,'short')}
 ${ta('suggested','What AI suggested','Ideas, explanations, or recommendations from the chat.',state.suggested,'short')}
 ${ta('verified','What you independently verified','Sources or evidence you checked yourself.',state.verified,'short')}
 <label class="check"><input type="checkbox" id="nothingVerified" ${state.nothingVerified?'checked':''}><span>Nothing independently verified yet. (An honest and acceptable entry.)</span></label></fieldset>
 ${box(ta('next','3. Your next step or stopping point','What will you check, do, or decide next?',state.next,'short'))}
 ${actions(5)}</section>`;
 wire(5,[['clearer',el=>state.clearer=el.value],['observed',el=>state.observed=el.value],['suggested',el=>state.suggested=el.value],['verified',el=>state.verified=el.value],['nothingVerified',el=>state.nothingVerified=el.checked],['next',el=>state.next=el.value]]);}
function toolName(){return state.tool===null?'':state.tool===OTHER()?state.toolOther.trim():CONTENT.tools[state.tool].replace(/ \(.*\)$/,'');}
const movesText=f=>f.moves.map(j=>CONTENT.moves[j]).join('; ');
function sections(){return [
 [1,'Tool',`${toolName()}`],
 [2,'Purpose and opening',`Teaching task: ${state.task.trim()}\nUncertain at the start: ${state.uncertain.trim()}\nOpening sent: ${state.opening.trim()}`],
 [3,'First follow-up',`AI reply: ${state.f[0].reply.trim()}\nMy follow-up: ${state.f[0].sent.trim()}\nMove(s): ${movesText(state.f[0])}\nWhy: ${state.f[0].why.trim()}`],
 [4,'Second follow-up',`AI reply: ${state.f[1].reply.trim()}\nMy follow-up: ${state.f[1].sent.trim()}\nMove(s): ${movesText(state.f[1])}\nWhy: ${state.f[1].why.trim()}${filled(state.reply3)?`\nAI said next: ${state.reply3.trim()}`:''}`],
 [5,'Closing and evidence status',`What became clearer: ${state.clearer.trim()}\nObserved: ${state.observed.trim()}\nAI suggested: ${state.suggested.trim()}\nIndependently verified: ${state.nothingVerified&&!filled(state.verified)?'Nothing independently verified yet.':state.verified.trim()}\nNext step: ${state.next.trim()}`]];}
function recordText(){return 'GUIDE A CONVERSATION\nModule 2 — Conversation record\nGenAI Literacy for Faculty\n\n'+sections().map(([,t,b])=>t.toUpperCase()+'\n'+b).join('\n\n')+'\n\nCarry into Module 3: your teaching need, the questions that emerged, and your criteria for judging suggestions.\n';}
function review(){if(!recordDone()){go(1);return;}
 $('screen').innerHTML=`<section class="panel"><p class="step">Step 6 of 6</p><h2 id="heading" tabindex="-1">Review and complete</h2>
 <p>Read your record and edit any section if you need to.</p>
 ${sections().map(([p,t,b])=>`<section class="review-item"><h3>${t}</h3><p class="review-text" style="white-space:pre-wrap">${esc(b)}</p><button class="secondary edit-link" data-edit="${p}">Edit ${t.toLowerCase()}</button></section>`).join('')}
 <section class="no-print"><h3>Keep a copy</h3><p>Your record is not sent to Canvas. Keep a copy for Module 3.</p><div class="actions group"><button id="copy" class="secondary">Copy my record</button><button id="download" class="secondary">Download record (.txt)</button><button id="print" class="secondary">Print record</button></div><div id="copy-fallback" hidden><label for="copy-text">Copy your record manually</label><textarea id="copy-text" readonly></textarea></div><p id="export-status" role="status"></p>
 <div class="panel"><h3>Required final step: mark this practice complete</h3><p>Available when your record is complete. Only completion is sent to Canvas, not your writing.</p><button id="submit" class="gold" ${(LMS.completed||!stepDone[5]())?'disabled':''}>${LMS.completed?'Completion recorded':'Mark complete in Canvas'}</button><p id="submission" role="status">${LMS.completed?'Canvas already records this practice as complete.':''}</p></div>
 <p><button id="clear" class="secondary">Clear my saved record on this computer</button></p></section>
 <p class="next-note">Next, watch <strong>Video 4: Carry the Conversation Forward</strong>.</p></section>`;
 document.querySelectorAll('[data-edit]').forEach(b=>b.onclick=()=>go(+b.dataset.edit));
 $('copy').onclick=async()=>{try{await navigator.clipboard.writeText(recordText());$('export-status').textContent='Record copied. Paste it into a document you can keep.';}catch(e){$('copy-fallback').hidden=false;$('copy-text').value=recordText();$('copy-text').focus();$('copy-text').select();$('export-status').textContent='Automatic copying is unavailable. Use your device’s copy command on the selected text.';}};
 $('download').onclick=()=>{const url=URL.createObjectURL(new Blob([recordText()],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='guide-a-conversation-record.txt';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),10000);$('export-status').textContent='Download requested. If your browser blocks it, use Copy my record.';};
 $('print').onclick=()=>window.print();
 $('submit').onclick=()=>{if(!stepDone[5]()){$('submission').textContent='Complete every step first.';return;}if(LMS.completed)return;const ok=LMS.submit();$('submission').textContent=ok?'Canvas confirmed completion of this practice.':LMS.connected?'Canvas did not confirm completion. Keep your record and try again; if this continues, relaunch from Canvas or contact course support.':'Preview only: no completion was sent to Canvas. Launch the practice from Canvas to record completion.';if(ok){$('submit').disabled=true;$('submit').textContent='Completion recorded';}};
 $('clear').onclick=()=>{if(!confirm('Clear your saved record from this browser? This cannot be undone. Canvas completion is not affected.'))return;state=fresh();try{localStorage.removeItem(key);}catch(e){}persist();go(0);};}
persist();render();
