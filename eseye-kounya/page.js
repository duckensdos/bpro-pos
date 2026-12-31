// /eseye-kounya/ : trade picker, payment tabs, message after the visitor's own sale. Nothing is sent from here.
(function(){
  var $=function(s){return document.querySelector(s)},all=function(s){return [].slice.call(document.querySelectorAll(s))};
  var APP='https://app.pointofsales.fr/eseye';
  // name, sign-up key (?type=), demo key, price shown on the live sign-up (all 15,000 since 2026-12-30)
  var T=[['Boutik','rad-tenis','boutique',15000],['Market','boutik-market','market',15000],['Famasi','famasi','pharmacie',15000],['Restoran','restoran','restaurant',15000],
    ['Quincaillerie','quincaillerie','quincaillerie',15000],['Pyès machin','auto-parts','autoparts',15000],['Garaj','garaj-repair','garage',15000],['Salon ak barbershop','barbershop-salon','beaute',15000],
    ['Gym','gym','gym',15000],['Patisri','patisri','patisserie',15000],['Depo','depo','depot',15000],['Lòt biznis','other','services',15000]];
  // what the owner gets, per trade
  var R={"boutique": "Konnen sou ki pwodwi ou fè pwofi.", "market": "Achte anvan etajè a vid.", "pharmacie": "Vann medikaman yo anvan yo ekspire.", "restaurant": "Voye kòmand yo dirèk nan kizin nan.", "quincaillerie": "Jwenn pri chak atik touswit.", "autoparts": "Jwenn pyès la touswit nan depo a.", "garage": "Fakti chak pyès ak tout mendèv ou.", "beaute": "Konnen konbyen chak moun nan ekip la fè.", "gym": "Wè ki manm ki peye, ki manm ki poko.", "patisserie": "Konnen konbyen chak gato koute w.", "depot": "Vann pa kès oswa pa boutèy. Stock la swiv.", "services": "Swiv vant, kredi ak depans yon sèl kote."};
  var fmt=function(n){return n.toLocaleString('en-US')};
  function link(url){all('[data-go]').forEach(function(a){a.href=url});var t=$('#till');if(t)t.dataset.href=url;var e=$('.tl-end a');if(e)e.href=url}
  $('#pick').insertAdjacentHTML('beforeend',T.map(function(t,i){return '<label><input type="radio" name="biz" value="'+i+'"><span>'+t[0]+'</span></label>'}).join(''));
  $('#bz').insertAdjacentHTML('beforeend',T.map(function(t,i){return '<option value="'+i+'">'+t[0]+'</option>'}).join(''));
  $('#pick').addEventListener('change',function(e){$('#bz').value=e.target.value;choose(+e.target.value)});
  $('#bz').addEventListener('change',function(e){if(e.target.value==='')return;$('#pick').querySelectorAll('input')[+e.target.value].checked=true;choose(+e.target.value)});
  function choose(i){
    var t=T[i]; link(APP+'?type='+t[1]);
    $('#shot').src='/assets/demo/'+t[2]+'.jpg'; $('#shot').alt='Tablo bò BPRO POS pou '+t[0].toLowerCase()+', ak done egzanp';
    all('[data-demo]').forEach(function(a){a.href='https://demo.pointofsales.fr/demo/'+t[2]});
    $('#res').textContent=R[t[2]]; $('#tn').textContent=t[0]; $('#tp').textContent=$('#dp').textContent=fmt(t[3]); all('.pr').forEach(function(x){x.textContent=fmt(t[3])}); all('.prf').forEach(function(x){x.textContent=fmt(t[3]).replace(',',' ')}); all('.pd').forEach(function(x){x.textContent=Math.round(t[3]/365)}); day=Math.round(t[3]/365); slide();
  }
  // What forgotten credit costs in a year, from the visitor's own number
  var day=41,sl=$('#sl');
  function slide(){var m=+sl.value;$('#so').textContent=fmt(m)+' goud';$('#s1').textContent=fmt(m*12)+' goud';$('#cd').textContent=fmt(Math.floor(m*12/day));sl.style.setProperty('--p',(m-sl.min)/(sl.max-sl.min)*100+'%')}
  sl.addEventListener('input',slide); slide();
  var tabs=all('.ways [role=tab]');
  function pick(b,focus){
    tabs.forEach(function(x){var on=x===b;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;$('#'+x.getAttribute('aria-controls')).hidden=!on});
    var m=b.id.slice(2); all('.ph-c[data-m]').forEach(function(c){c.classList.toggle('on',c.dataset.m===m);c.classList.toggle('off',c.dataset.m!==m)});
    if(focus)b.focus();
  }
  tabs.forEach(function(b,i){
    b.addEventListener('click',function(){pick(b)});
    b.addEventListener('keydown',function(e){var d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();pick(tabs[(i+d+tabs.length)%tabs.length],true)}});
  });
  // The visitor's own sale (not the self-playing one) opens the next step.
  var till=$('#till'),after=$('#after');
  if(till&&window.MutationObserver)new MutationObserver(function(){if(till.querySelector('.tl-rec')&&!till.querySelector('.is-auto'))after.hidden=false;var a=till.querySelector('.tl-end a');if(a&&a.textContent!=='Louvri kès mwen')a.textContent='Louvri kès mwen'}).observe(till,{childList:true,subtree:true});
  // Phone: the button bar is there whenever the first button is out of view.
  if('IntersectionObserver' in window)new IntersectionObserver(function(es){$('#bar').classList.toggle('show',!es[0].isIntersecting)}).observe($('.buy .btn-go'));
  // Hero lines: they start at both edges and meet at the box
  var calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  function flow(){
    var f=$('#flow'),h=$('#top').getBoundingClientRect(),b=$('#buy').getBoundingClientRect(),W=h.width,H=h.height; if(W<760){f.innerHTML='';return}
    f.setAttribute('viewBox','0 0 '+W+' '+H); var y=b.top-h.top+b.height/2,o='',n=8;
    for(var k=0;k<n*2;k++){var L=k<n,i=k%n,y0=H*(.16+.78*i/(n-1)),x0=L?0:W,x1=L?b.left-h.left:b.right-h.left,d=x1-x0,p='M'+x0+' '+y0.toFixed(1)+'C'+(x0+d*.45).toFixed(1)+' '+y0.toFixed(1)+' '+(x0+d*.55).toFixed(1)+' '+y.toFixed(1)+' '+x1.toFixed(1)+' '+y.toFixed(1);
      o+='<path d="'+p+'"/>'; if(!calm)for(var q=0;q<3;q++)o+='<rect x="-1.5" y="-1.5" width="3" height="3" class="'+((k+q)%4?'':'g')+'"><animateMotion dur="'+(9+(k*7+q*5)%8)+'s" begin="-'+(q*4+k*1.3).toFixed(1)+'s" repeatCount="indefinite" path="'+p+'"/></rect>'}
    f.innerHTML=o;
  }
  flow(); addEventListener('resize',flow); if(document.fonts&&document.fonts.ready)document.fonts.ready.then(flow);
  // Stacked cards: the ones behind get a little narrower
  var sk=all('.sk'),wide=matchMedia('(min-width:901px) and (min-height:620px)'),tick=0;
  function stack(){tick=0;sk.forEach(function(c,i){var n=0;if(wide.matches&&!calm)for(var k=i+1;k<sk.length;k++){var gap=sk[k].getBoundingClientRect().top-(170+k*14);n+=Math.max(0,Math.min(1,1-gap/260))}c.style.transform=n?'scale('+(1-n*.02).toFixed(4)+')':''})}
  addEventListener('scroll',function(){if(!tick)tick=requestAnimationFrame(stack)},{passive:true}); stack();
  // Computer only: one message when the mouse leaves toward the tabs, once per visit, never in the first 8 seconds.
  var ex=$('#exit'),t0=Date.now(),seen=false; try{seen=sessionStorage.getItem('ek_exit')==='1'}catch(e){}
  if(ex&&ex.showModal&&matchMedia('(hover:hover) and (pointer:fine)').matches){
    document.documentElement.addEventListener('mouseleave',function(e){
      if(seen||e.clientY>0||Date.now()-t0<8000||$('dialog[open]'))return;
      seen=true; try{sessionStorage.setItem('ek_exit','1')}catch(x){} ex.showModal();
    });
    $('#exNo').addEventListener('click',function(){ex.close()});
    ex.addEventListener('click',function(e){if(e.target===ex)ex.close()});
  }
})();
