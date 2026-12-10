/* Completion-only SCORM adapter. No learner writing or numeric score is sent. */
'use strict';
window.LMS = (() => {
  let api=null, version='', active=false, ended=false, complete=false;
  function find(start){let w=start;for(let i=0;i<30&&w;i++){try{if(w.API){version='1.2';return w.API;}if(w.API_1484_11){version='2004';return w.API_1484_11;}if(w.parent===w)break;w=w.parent;}catch(e){break;}}return null;}
  try {api=find(window);if(!api&&window.opener)api=find(window.opener);}catch(e){}
  const names={init:['LMSInitialize','Initialize'],get:['LMSGetValue','GetValue'],set:['LMSSetValue','SetValue'],commit:['LMSCommit','Commit'],finish:['LMSFinish','Terminate']};
  function call(method,...args){try{return api[names[method][version==='1.2'?0:1]](...args);}catch(e){return 'false';}}
  const ok=v=>v===true||v==='true';
  const statusKey=()=>version==='1.2'?'cmi.core.lesson_status':'cmi.completion_status';
  if(api){active=ok(call('init',''));if(active){const s=call('get',statusKey());complete=s==='completed'||s==='passed';if(!complete){call('set',statusKey(),'incomplete');call('commit','');}}}
  function submit(){if(!active||ended)return false;const set=ok(call('set',statusKey(),'completed'));const saved=set&&ok(call('commit',''));if(saved)complete=true;return saved;}
  function finish(){if(active&&!ended){call('set',version==='1.2'?'cmi.core.exit':'cmi.exit',complete?'':'suspend');call('commit','');call('finish','');ended=true;}}
  window.addEventListener('pagehide',finish);
  return {get connected(){return active;},get completed(){return complete;},get version(){return version;},get learner(){if(!active)return '';const id=call('get',version==='1.2'?'cmi.core.student_id':'cmi.learner_id');return id&&id!=='false'?id:'';},submit};
})();