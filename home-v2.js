// Homepage v2: top menu dropdowns and business tabs.
(function(){
  var dds=[].slice.call(document.querySelectorAll('.n2 .dd')), hover=matchMedia('(hover:hover) and (pointer:fine)');
  function set(d,on){d.classList.toggle('open',on);d.querySelector('button').setAttribute('aria-expanded',on)}
  function only(d){dds.forEach(function(x){set(x,x===d)})}
  dds.forEach(function(d){
    var b=d.querySelector('button'),byHover=0;
    d.addEventListener('mouseenter',function(){if(hover.matches&&!d.classList.contains('open')){byHover=Date.now();only(d)}});
    d.addEventListener('mouseleave',function(){if(hover.matches)set(d,false)});
    // A click right after the pointer opened it must not close it again.
    b.addEventListener('click',function(){if(Date.now()-byHover<400)return;d.classList.contains('open')?set(d,false):only(d)});
    d.addEventListener('focusout',function(e){if(e.relatedTarget&&!d.contains(e.relatedTarget))set(d,false)});
    d.addEventListener('keydown',function(e){if(e.key==='Escape'){set(d,false);b.focus()}});
  });
  document.addEventListener('click',function(e){if(e.isTrusted&&!e.target.closest('.n2 .dd'))only(null) /* the self-playing till clicks too */});

  var m=document.getElementById('mnav'),burger=document.querySelector('.burger');
  m.addEventListener('click',function(e){if(e.target.closest('a')){m.classList.remove('open');burger.setAttribute('aria-expanded','false')}});

  var tabs=[].slice.call(document.querySelectorAll('.bt [role=tab]'));
  function pick(t,focus){
    tabs.forEach(function(x){var on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;document.getElementById(x.getAttribute('aria-controls')).hidden=!on});
    if(focus)t.focus();
    var l=t.parentNode;if(l.scrollWidth>l.clientWidth)l.scrollLeft=t.offsetLeft-(l.clientWidth-t.offsetWidth)/2;
  }
  tabs.forEach(function(t,i){
    t.addEventListener('click',function(){pick(t)});
    t.addEventListener('keydown',function(e){
      var n={ArrowRight:i+1,ArrowLeft:i-1,Home:0,End:tabs.length-1}[e.key];
      if(n===undefined)return;e.preventDefault();pick(tabs[(n+tabs.length)%tabs.length],true);
    });
  });
})();
