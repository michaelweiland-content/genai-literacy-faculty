'use strict';
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const CASES=CONTENT.cases, L='ABC', NS=5;
const state={page:'intro',entries:CASES.map(()=>({sel:Array(NS).fill(null),tries:Array.from({length:NS},()=>[]),checked:Array(NS).fill(false),note:'',noteShown:false}))};
const stageDone=(c,k)=>state.entries[c].checked[k];
const caseDone=c=>{const e=state.entries[c];return e.checked.every(Boolean)&&e.note.trim();};
const allDone=()=>CASES.every((_,c)=>caseDone(c));
const qpts=(c,k)=>{const i=state.entries[c].tries[k].indexOf(CASES[c].stages[k].answer);return i===0?1:i===1?0.5:0;};
const found=(c,k)=>state.entries[c].tries[k].includes(CASES[c].stages[k].answer);
const pts=c=>CASES[c].stages.reduce((t,_,k)=>t+qpts(c,k),0);
const fmt=n=>String(n);
const score=()=>CASES.reduce((t,_,c)=>t+pts(c),0);
const reached=(c,k)=>k===0||stageDone(c,k-1);
function status(c){const e=state.entries[c];if(caseDone(c))return 'Complete';const n=e.checked.filter(Boolean).length;return n?`${n} of 5 stages answered`:'Not started';}
function nav(){
 if(state.page==='intro'){$('navigation').innerHTML='';return;}
 const cur=state.page==='record'?'record':state.page.c;
 $('navigation').innerHTML=`<ul class="scenario-nav">${CASES.map((x,c)=>`<li><button data-case="${c}" ${cur===c?'aria-current="step"':''}>${esc(x.short)}: ${esc(x.title)}<span>${status(c)}</span></button></li>`).join('')}<li><button data-record ${cur==='record'?'aria-current="step"':''} ${allDone()?'':'disabled'}>Decision record<span>${allDone()?'Available':'Complete both cases'}</span></button></li></ul>`;
 document.querySelectorAll('[data-case]').forEach(b=>b.onclick=()=>{const c=+b.dataset.case,e=state.entries[c];let k=e.checked.findIndex(x=>!x);go({c,k:k<0?NS:k});});
 const r=document.querySelector('[data-record]');if(r)r.onclick=()=>go('record');}
function go(p){if(p==='record'&&!allDone())return;state.page=p;render();const h=$('heading');if(h)h.focus();window.scrollTo(0,0);}
function render(){nav();if(state.page==='intro')return intro();if(state.page==='record')return record();const {c,k}=state.page;k===NS?note(c):stage(c,k);}
function intro(){$('screen').innerHTML=`<section class="panel"><p class="step">After Video 3 · Two business cases · About 15 minutes</p><h2 id="heading" tabindex="-1">Reason through a teaching decision</h2>
<p>Each case has five stages: frame the need, examine an AI explanation, identify evidence, compare approaches, and choose a next step. Pick the best response at each stage, then write a short decision note.</p>
<p><strong>Scoring:</strong> click an answer to see feedback right away. First try: 1 point. Second try: half a point. After you find the best answer, you can click the others to read their feedback. Notes aren’t graded.</p>
<p class="small">The cases and AI responses are authored examples, not real data or tool output.</p>
<div class="actions"><span></span><button id="begin">Begin Case 1</button></div></section>`;$('begin').onclick=()=>go({c:0,k:0});}
function facts(c,open){const x=CASES[c];return `<details class="case" ${open?'open':''}><summary>${open?'The case':'Case reminder'}: ${esc(x.title)}</summary><ul>${x.facts.map(f=>`<li>${esc(f)}</li>`).join('')}</ul><p class="label">Constraints</p><ul>${x.constraints.map(f=>`<li>${esc(f)}</li>`).join('')}</ul></details>`;}
function progress(c,k){const st=CASES[c].stages;const names=st.map(s=>s.name).concat(['Decision note']);
 return `<ol class="progress" aria-label="Case progress">${names.map((n,j)=>{const done=j<NS?stageDone(c,j):caseDone(c);const ok=j<NS?reached(c,j):stageDone(c,NS-1);
 return `<li class="${done?'done':''}" ${j===k?'aria-current="step"':''}>${ok&&j!==k?`<button class="linklike" data-step="${j}">`:'<span>'}<span class="num">${j<NS?'Stage '+(j+1):'Note'}</span> <span class="name">${esc(n)}</span>${done?' <span class="sr-only">(done)</span>':''}${ok&&j!==k?'</button>':'</span>'}</li>`;}).join('')}</ol>`;}
function bindProgress(c){document.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>go({c,k:+b.dataset.step}));}
function stage(c,k){const x=CASES[c],s=x.stages[k],e=state.entries[c];
 $('screen').innerHTML=`<section class="panel"><p class="step">${esc(x.short)} · Stage ${k+1} of ${NS}</p><h2 id="heading" tabindex="-1">${esc(s.name)}</h2>${progress(c,k)}${facts(c,k===0)}
 ${s.intro?`<p>${esc(s.intro)}</p>`:''}
 ${s.turns?`<div class="exchange" aria-label="Authored exchange">${s.turns.map(([w,t])=>`<p class="turn ${w==='AI'?'ai':''}"><span class="who">${w} (authored example)</span>“${esc(t)}”</p>`).join('')}</div>`:''}
 ${s.table?`<div class="table-wrap"><table><caption class="sr-only">Approaches under consideration</caption><thead><tr>${s.table.head.map(h=>`<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${s.table.rows.map(r=>`<tr>${r.map((v,j)=>j?`<td data-label="${esc(s.table.head[j])}">${esc(v)}</td>`:`<th scope="row">${esc(v)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`:''}
 <fieldset class="question"><legend>${esc(s.prompt)}</legend>${s.options.map((o,j)=>`<button type="button" class="check opt" id="opt-${j}" data-opt="${j}"><span class="letter" aria-hidden="true">${L[j]}</span><span class="otext"><span class="sr-only">${L[j]}. </span>${s.quote?'“'+esc(o)+'”':esc(o)}</span></button>`).join('')}
 <div id="fb" class="inline-feedback" aria-live="polite" hidden></div></fieldset>
 <p id="points" class="small"></p>
 <div class="actions"><button id="back" class="secondary">${k===0?(c===0?'Back to instructions':'Back to Case 1 note'):'Previous stage'}</button><button id="nextpage" ${e.checked[k]?'':'disabled'}>${k===NS-1?'Write decision note':'Next stage'}</button></div></section>`;
 bindProgress(c);
 document.querySelectorAll('[data-opt]').forEach(b=>b.onclick=()=>{const j=+b.dataset.opt;
  if(!e.tries[k].includes(j))e.tries[k].push(j);e.sel[k]=j;e.checked[k]=true;show(c,k);$('nextpage').disabled=false;nav();});
 $('back').onclick=()=>go(k===0?(c===0?'intro':{c:0,k:NS}):{c,k:k-1});
 $('nextpage').onclick=()=>go({c,k:k+1});
 if(e.checked[k]&&e.sel[k]!==null)show(c,k,true);}
function show(c,k,quiet){const s=CASES[c].stages[k],e=state.entries[c],sel=e.sel[k],right=sel===s.answer;
 document.querySelectorAll('[data-opt]').forEach(b=>{const j=+b.dataset.opt,tried=e.tries[k].includes(j),best=j===s.answer;
  b.classList.toggle('tried',tried);b.classList.toggle('best',tried&&best);b.classList.toggle('chosen',j===sel);b.setAttribute('aria-pressed',j===sel?'true':'false');
  const t=b.querySelector('.tag');if(t)t.remove();
  if(tried)b.insertAdjacentHTML('beforeend',`<span class="tag ${best?'ok':'no'}">${best?'Best choice':'Not the best'}</span>`);});
 const box=$('fb');box.hidden=false;box.className='inline-feedback '+(right?'ok':'');
 const more=right?(e.tries[k].length<s.options.length?'<p class="small">You can click the other answers to read their feedback.</p>':''):(found(c,k)?`<p class="small">You already found the best choice (${L[s.answer]}). Your points for this stage stay the same.</p>`:'<p class="small">Try another answer, or continue.</p>');
 box.innerHTML=`<p><strong>${L[sel]}: ${right?'Best choice.':'Not the best choice.'}</strong> ${esc(s.feedback[sel])}</p>${more}`;
 const p=qpts(c,k);$('points').textContent=found(c,k)?`Points for this stage: ${fmt(p)} of 1.`:'Points for this stage: not settled yet.';
 if(!quiet)$('announcement').textContent=(right?'Best choice. ':'Not the best choice. ')+s.feedback[sel];}
function note(c){const x=CASES[c],e=state.entries[c],shown=e.noteShown;
 $('screen').innerHTML=`<section class="panel"><p class="step">${esc(x.short)} · Decision note</p><h2 id="heading" tabindex="-1">Write your decision note</h2>${progress(c,NS)}${facts(c,false)}
 <fieldset class="question"><legend>Your note (required, not graded)</legend><p class="small" id="nhelp">${esc(x.notePrompt)}</p><label class="sr-only" for="note">Decision note for ${esc(x.short)}</label><textarea id="note" aria-describedby="nhelp">${esc(e.note)}</textarea><p id="error" class="error"></p>
 <div id="fb" class="inline-feedback" aria-live="polite" hidden></div></fieldset>
 <button id="compare">Compare with the example</button>
 <div class="actions"><button id="back" class="secondary">Previous stage</button><button id="nextpage" ${caseDone(c)?'':'disabled'}>${c===0?'Begin Case 2':'See decision record'}</button></div></section>`;
 bindProgress(c);
 const upd=()=>{$('nextpage').disabled=!caseDone(c);nav();};
 $('note').oninput=()=>{e.note=$('note').value;upd();};
 $('compare').onclick=()=>{if(!e.note.trim()){$('error').textContent='Write a short note before comparing.';$('announcement').textContent='Write a short note before comparing.';return;}$('error').textContent='';e.noteShown=true;example(c);$('announcement').textContent='The example note now appears under your note.';};
 $('back').onclick=()=>go({c,k:NS-1});$('nextpage').onclick=()=>go(c===0?{c:1,k:0}:'record');
 if(shown)example(c);}
function example(c){const box=$('fb');box.hidden=false;box.className='inline-feedback';box.innerHTML=`<p><strong>Example note — for comparison</strong></p><p>${esc(CASES[c].example)}</p><p class="small">Does your note separate observation from explanation, justify a step, and say what would change your mind?</p>`;}
function record(){setTimeout(lmsDone,0);$('screen').innerHTML=`<section class="panel"><p class="step">Both cases complete</p><h2 id="heading" tabindex="-1">Your decision record</h2><p class="score">Score: ${fmt(score())} / 10</p>
<p>First try: 1 point. Second try: half a point. Notes aren’t graded.</p>
${CASES.map((x,c)=>{const e=state.entries[c];return `<section class="review-item"><h3>${esc(x.short)}: ${esc(x.title)}</h3><ol class="record-list">${x.stages.map((s,k)=>`<li><strong>${esc(s.name)}${/[?.!]$/.test(s.name)?'':'.'}</strong> ${(()=>{const t=e.tries[k],i=t.indexOf(s.answer),u=i<0?t:t.slice(0,i+1);return `Your tries: ${u.map(j=>L[j]).join(', ')}; best choice: ${L[s.answer]}. Points: ${fmt(qpts(c,k))}.`;})()} <span class="small">${esc(s.options[s.answer])}</span></li>`).join('')}</ol><p><strong>Points:</strong> ${fmt(pts(c))} / 5</p><p><strong>Your decision note:</strong></p><p class="review-text">${esc(e.note)}</p><p><strong>Example note (authored, for comparison):</strong> ${esc(x.example)}</p></section>`;}).join('')}
<div class="actions no-print"><button id="print" class="secondary">Print or save as PDF</button></div>
<p class="next-note">Next: <strong>Your Teaching Decision Brief</strong>. Apply the same reasoning to your own teaching need or a provided case.</p></section>`;
 $('print').onclick=()=>window.print();}

function lmsDone(){const el=document.getElementById('lms-status');let m;if(!window.LMS||!LMS.connected)m='Preview mode: no Canvas connection, so completion can’t be recorded.';else if(LMS.completed)m='Canvas shows this activity as complete.';else m=LMS.submit()?'Completion recorded in Canvas.':'Canvas didn’t confirm completion. Try relaunching the activity from Canvas.';if(el)el.textContent=m;}
(function(){const el=document.getElementById('lms-status');if(el)el.textContent=!window.LMS||!LMS.connected?'Preview mode: no Canvas connection, so completion can’t be recorded.':LMS.completed?'Canvas shows this activity as complete.':'Connected to Canvas. Completion is recorded when you finish every case. Your answers and notes are not sent.';})();
render();
