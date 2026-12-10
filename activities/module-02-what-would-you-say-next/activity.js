'use strict';
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const N=CONTENT.scenarios.length, L='ABC';
const blank=()=>({need:null,next:null,rationale:'',tries:{need:[],next:[]},shown:false});
const state={page:0,entries:CONTENT.scenarios.map(blank)};
const done=e=>e.tries.need.length>0&&e.tries.next.length>0&&e.rationale.trim().length>0;
const ANS={need:'needAnswer',next:'nextAnswer'};
const qp=(i,f)=>{const x=state.entries[i].tries[f].indexOf(CONTENT.scenarios[i][ANS[f]]);return x===0?1:x===1?0.5:0;};
const fnd=(i,f)=>state.entries[i].tries[f].includes(CONTENT.scenarios[i][ANS[f]]);
const fmt=n=>String(n);
const allDone=()=>state.entries.every(done);
const pts=i=>qp(i,'need')+qp(i,'next');
const score=()=>state.entries.reduce((t,e,i)=>t+pts(i),0);
function nav(){const s=CONTENT.scenarios;$('navigation').innerHTML=state.page===0?'':`<ul class="scenario-nav">${s.map((x,i)=>`<li><button data-page="${i+1}" ${state.page===i+1?'aria-current="step"':''}>${i+1}. ${esc(x.shortTitle)}<span>${done(state.entries[i])?'Done':(state.entries[i].tries.need.length||state.entries[i].tries.next.length)?'In progress':'Not started'}</span></button></li>`).join('')}<li><button data-page="${N+1}" ${state.page===N+1?'aria-current="step"':''} ${allDone()?'':'disabled'}>Summary<span>${allDone()?'Available':'Review all five'}</span></button></li></ul>`;document.querySelectorAll('[data-page]').forEach(b=>b.onclick=()=>go(+b.dataset.page));}
function go(p){if(p===N+1&&!allDone())return;state.page=p;render();$('heading').focus();}
function render(){nav();if(state.page===0)return intro();if(state.page===N+1)return summary();scenario(state.page-1);}
function intro(){$('screen').innerHTML=`<section class="panel"><p class="step">After Video 3 · Five authored exchanges</p><h2 id="heading" tabindex="-1">Choose a purposeful next move</h2><p>Each exchange shows a faculty member and an AI response. For each one:</p><ol class="route"><li>Decide <strong>what the conversation needs next</strong>.</li><li>Choose <strong>what you would say or do</strong>. Sometimes the best next step happens outside the chat.</li><li>Explain your choice in one or two sentences.</li><li>Click an answer to see feedback right away, then compare your explanation with the example.</li></ol><p><strong>What is scored:</strong> the two questions in each exchange, 10 possible points. First try: 1 point. Second try: half a point. After you find the best answer, you can click the others to read their feedback. Your explanation is required but not scored.</p><p class="small">All exchanges are authored examples, not recordings of a particular tool. This practice prepares you for Guide a Conversation, where you will use an actual AI chat.</p><div class="actions"><button id="begin">Begin</button></div></section>`;$('begin').onclick=()=>go(1);}
const isAction=o=>/^(Pause|Upload|Remove)/.test(o);
function question(field,num,legend,opts,val,quoteAll){return `<fieldset class="question" id="q-${field}"><legend>${num}. ${legend}</legend>${opts.map((o,j)=>`<button type="button" class="check opt" id="opt-${field}-${j}" data-q="${field}" data-opt="${j}"><span class="letter" aria-hidden="true">${L[j]}</span><span class="otext"><span class="sr-only">${L[j]}. </span>${quoteAll&&!isAction(o)?'“'+esc(o)+'”':esc(o)}</span></button>`).join('')}<div id="fb-${field}" class="inline-feedback" aria-live="polite" hidden></div><p id="pts-${field}" class="small"></p></fieldset>`;}
function scenario(i){const s=CONTENT.scenarios[i],e=state.entries[i];
 $('screen').innerHTML=`<section class="panel"><p class="step">Exchange ${i+1} of ${N}</p><h2 id="heading" tabindex="-1">${esc(s.title)}</h2>
 <div class="exchange" aria-label="Authored exchange">${s.turns.map(([who,txt])=>`<p class="turn ${who==='AI'?'ai':''}"><span class="who">${who} (authored example)</span>“${esc(txt)}”</p>`).join('')}</div>
 ${s.context?`<p class="context"><strong>What you know:</strong> ${esc(s.context)}</p>`:''}
 ${question('need',1,'What does the conversation need next?',s.needOptions,e.need,false)}
 ${question('next',2,'What would you say or do?',s.nextOptions,e.next,true)}
 <fieldset class="question" id="q-why"><legend>3. Why? — required, not scored</legend><p class="small" id="rhelp">Connect your choice to something specific in the exchange.</p><label class="sr-only" for="rationale">Your explanation</label><textarea id="rationale" aria-describedby="rhelp">${esc(e.rationale)}</textarea><p id="error-rationale" class="error"></p><div id="fb-why" class="inline-feedback" aria-live="polite" hidden></div></fieldset>
 <button id="compare">Compare with the example</button>
 <p id="points" class="small"></p>
 <div class="actions"><button id="back" class="secondary">${i===0?'Back to instructions':'Previous exchange'}</button><button id="nextpage" ${done(e)?'':'disabled'}>${i===N-1?'See summary':'Next exchange'}</button></div></section>`;
 document.querySelectorAll('[data-opt]').forEach(b=>b.onclick=()=>{const f=b.dataset.q,j=+b.dataset.opt;if(!e.tries[f].includes(j))e.tries[f].push(j);e[f]=j;showQ(i,f);upd(i);});
 $('rationale').oninput=()=>{e.rationale=$('rationale').value;if(e.rationale.trim())$('error-rationale').textContent='';upd(i);};
 $('compare').onclick=()=>{if(!e.rationale.trim()){$('error-rationale').textContent='Write a short explanation before comparing.';$('announcement').textContent='Write a short explanation before comparing.';return;}e.shown=true;showWhy(i);$('announcement').textContent='The example explanation now appears under yours.';};
 $('back').onclick=()=>go(i);$('nextpage').onclick=()=>go(i+2);
 for(const f of ['need','next'])if(e.tries[f].length)showQ(i,f,true);
 if(e.shown)showWhy(i);upd(i);}
function upd(i){const e=state.entries[i];$('nextpage').disabled=!done(e);
 $('points').textContent=(fnd(i,'need')&&fnd(i,'next'))?`Points for this exchange: ${fmt(pts(i))} of 2.`:'';nav();}
function showQ(i,f,quiet){const s=CONTENT.scenarios[i],e=state.entries[i],ans=s[ANS[f]],fb=f==='need'?s.needFeedback:s.nextFeedback,sel=e[f],right=sel===ans;
 const clean=t=>esc(String(t).replace(/^Correct\.\s*/,''));
 document.querySelectorAll(`[data-q="${f}"]`).forEach(b=>{const j=+b.dataset.opt,tried=e.tries[f].includes(j),best=j===ans;
  b.classList.toggle('tried',tried);b.classList.toggle('best',tried&&best);b.classList.toggle('chosen',j===sel);b.setAttribute('aria-pressed',j===sel?'true':'false');
  const t=b.querySelector('.tag');if(t)t.remove();
  if(tried)b.insertAdjacentHTML('beforeend',`<span class="tag ${best?'ok':'no'}">${best?'Best choice':'Not the best'}</span>`);});
 const n=(f==='need'?s.needOptions:s.nextOptions).length;
 const more=right?(e.tries[f].length<n?'<p class="small">You can click the other answers to read their feedback.</p>':''):(fnd(i,f)?`<p class="small">You already found the best choice (${L[ans]}). Your points for this question stay the same.</p>`:'<p class="small">Try another answer.</p>');
 const box=$('fb-'+f);box.hidden=false;box.className='inline-feedback '+(right?'ok':'no');
 box.innerHTML=`<p><strong>${L[sel]}: ${right?'Best choice.':'Not the best choice.'}</strong> ${clean(fb[sel])}</p>${more}`;
 $('pts-'+f).textContent=fnd(i,f)?`Points for this question: ${fmt(qp(i,f))} of 1.`:'';
 if(!quiet)$('announcement').textContent=(right?'Best choice. ':'Not the best choice. ')+String(fb[sel]).replace(/^Correct\.\s*/,'');}
function showWhy(i){const s=CONTENT.scenarios[i],w=$('fb-why');w.hidden=false;w.className='inline-feedback';
 w.innerHTML=`<p><strong>Example explanation — for comparison</strong></p><p>${esc(s.rationale)}</p><p class="small">Your explanation is not graded. Does it name what the exchange needed and why your next move helps?</p>`;}
const tl=(t,ans)=>{const x=t.indexOf(ans);return (x<0?t:t.slice(0,x+1)).map(j=>L[j]).join(', ');};
function summary(){setTimeout(lmsDone,0);$('screen').innerHTML=`<section class="panel"><p class="step">All five exchanges reviewed</p><h2 id="heading" tabindex="-1">Your next-move summary</h2><p class="score">Score: ${fmt(score())} / 10</p><p>First try: 1 point. Second try: half a point. Your explanations are not scored; completing the activity does not certify mastery.</p>${CONTENT.scenarios.map((s,i)=>{const e=state.entries[i];return `<section class="review-item"><h3>${i+1}. ${esc(s.title)}</h3><p><strong>What it needed:</strong> ${esc(s.needOptions[s.needAnswer])} <span class="small">(your tries: ${tl(e.tries.need,s.needAnswer)})</span><br><strong>Best next move:</strong> ${esc(s.nextOptions[s.nextAnswer])} <span class="small">(your tries: ${tl(e.tries.next,s.nextAnswer)})</span><br><strong>Points:</strong> ${fmt(pts(i))} / 2</p><p><strong>Your explanation:</strong> ${esc(e.rationale)}</p><p><strong>Example explanation:</strong> ${esc(s.rationale)}</p></section>`;}).join('')}<p class="next-note">Next: <strong>Guide a Conversation</strong>. Use an actual AI chat for an opening and at least two responsive follow-ups.</p></section>`;}

function lmsDone(){const el=document.getElementById('lms-status');let m;if(!window.LMS||!LMS.connected)m='Preview mode: no Canvas connection, so completion can’t be recorded.';else if(LMS.completed)m='Canvas shows this activity as complete.';else m=LMS.submit()?'Completion recorded in Canvas.':'Canvas didn’t confirm completion. Try relaunching the activity from Canvas.';if(el)el.textContent=m;}
(function(){const el=document.getElementById('lms-status');if(el)el.textContent=!window.LMS||!LMS.connected?'Preview mode: no Canvas connection, so completion can’t be recorded.':LMS.completed?'Canvas shows this activity as complete.':'Connected to Canvas. Completion is recorded when you finish every case. Your answers and notes are not sent.';})();
render();
