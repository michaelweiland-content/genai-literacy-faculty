
document.querySelectorAll('.player').forEach(function(p){
  var v=p.querySelector('video'), b=p.querySelector('.play');
  b.addEventListener('click',function(){
    document.querySelectorAll('.player video').forEach(function(o){if(o!==v)o.pause();});
    v.controls=true; b.hidden=true; v.play(); v.focus();
  });
  v.addEventListener('play',function(){b.hidden=true; v.controls=true;});
  var d=p.closest('details');
  if(d) d.addEventListener('toggle',function(){ if(!d.open) v.pause(); });
});
