// The examples on the app pages build themselves when they come into view.
(function(){
  var v=[].slice.call(document.querySelectorAll('.vz')); if(!v.length||!('IntersectionObserver' in window))return;
  document.documentElement.classList.add('js');
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('go');io.unobserve(e.target)}})},{threshold:.3});
  v.forEach(function(x){io.observe(x)});
})();

// Real screens: the whole screen stays still; at the click it zooms in place on that spot, zooms back, then the next screen shows.
(function(){
  var calm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  [].forEach.call(document.querySelectorAll('.bx'),function(b){
    var im=[].slice.call(b.querySelectorAll('.bx-s img')),bt=[].slice.call(b.querySelectorAll('.bx-l button')),st=b.querySelector('.bx-s'),v=b.querySelector('.bx-v'),ring=b.querySelector('.bx-c'),pp=b.querySelector('.bx-p');
    var at=0,tm=[],on=!calm,seen=false;
    function clear(){tm.forEach(clearTimeout);tm=[]}
    function hot(i){var h=im[i].dataset.hot;return h?h.split(',').map(Number):null}
    function whole(){st.style.transform='';ring.classList.remove('hit')}
    function show(i){at=i;im.forEach(function(e,n){e.classList.toggle('on',n===i)});bt.forEach(function(e,n){e.setAttribute('aria-current',n===i?'true':'false')})}
    function step(i){clear();whole();show(i);var h=hot(i),d=h?4600:3800;b.style.setProperty('--d',d+'ms');var run=on&&seen;b.classList.remove('play');if(!run)return;void b.offsetWidth;b.classList.add('play');
      if(h)tm.push(setTimeout(function(){st.style.transformOrigin=h[0]+'% '+h[1]+'%';ring.style.left=h[0]+'%';ring.style.top=h[1]+'%';void st.offsetWidth;st.style.transform='scale('+(v.clientWidth<600?2.4:1.7)+')';ring.classList.add('hit')},1400),setTimeout(whole,3500));
      tm.push(setTimeout(function(){step((i+1)%im.length)},d))}
    bt.forEach(function(e,n){e.addEventListener('click',function(){on=false;lab();step(n)})});
    function lab(){pp.textContent=on?pp.dataset.stop:pp.dataset.play}
    pp.addEventListener('click',function(){on=!on;lab();step(at)});lab();
    if('IntersectionObserver' in window)new IntersectionObserver(function(es){var s=es[es.length-1].isIntersecting;if(s!==seen){seen=s;step(at)}},{threshold:.25}).observe(b);else{seen=true;step(0)}
    show(0);
  });
})();
