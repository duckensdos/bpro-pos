// "Try it yourself" screens for each trade: checkout, tables, agenda, or a board of jobs. All in this page: no request, no account, no real sale.
// Labels inside the screen are the app's own (French, or English on the English site); the guidance follows the page language.
(function(){
  var E=function(t){return String(t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
  var G=function(n){return 'G '+n.toLocaleString('en-US',{minimumFractionDigits:2})},OK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var IC={bag:'M14 16c0-3 2-4 3-7h14c1 3 3 4 3 7l2 21c0 3-2 4-4 4H16c-2 0-4-1-4-4z',bot:'M20 5h8v8c0 3 6 5 6 11v15c0 2-1 3-3 3H17c-2 0-3-1-3-3V24c0-6 6-8 6-11z',can:'M12 10h24v29c-6 4-18 4-24 0z',box:'M8 13h32v26H8z',soap:'M15 16h18a9 9 0 010 19H15a9 9 0 010-19z',cup:'M12 13h24l-3 28H15z',plate:'M5 27h38c0 8-9 12-19 12S5 35 5 27zM13 24a11 8 0 0122 0z',shirt:'M17 8l7 4 7-4 11 8-5 8-4-2v19H15V22l-4 2-5-8z',shoe:'M6 17l9-3 5 8 17 6c4 1 5 4 5 8H6z',phone:'M15 5h18c2 0 3 1 3 3v32c0 2-1 3-3 3H15c-2 0-3-1-3-3V8c0-2 1-3 3-3z',pill:'M12 27l15-15a8 8 0 0111 11L23 38a8 8 0 01-11-11z',tool:'M8 10h22v10h-7v21h-7V20H8z',gem:'M14 9h20l8 11-18 21L6 20z',ball:'M24 6a18 18 0 100 36 18 18 0 000-36z',paw:'M24 22c6 0 11 6 11 12s-6 6-11 6-11 0-11-6 5-12 11-12zM12 13a4 5 0 110 10 4 5 0 010-10zM36 13a4 5 0 110 10 4 5 0 010-10zM19 6a4 5 0 110 10 4 5 0 010-10zM29 6a4 5 0 110 10 4 5 0 010-10z',meat:'M9 20c0-7 8-12 17-12s14 6 13 13-7 9-12 12-9 7-14 4-4-9-4-17z',sofa:'M9 20h6v7h18v-7h6v17H9zM14 11h20v13H14z',tv:'M5 10h38v24H5zM17 37h14v4H17z',book:'M10 8h13v32H10zM25 8h13v32H25z',gear:'M20 6h8l1 6 6 3 6-2 3 7-5 4v5l4 4-5 6-6-2-5 3-2 5h-7l-2-6-5-3-6 2-4-7 5-4v-5l-4-4 4-6 6 1 5-3zM24 18a6 6 0 100 12 6 6 0 000-12z',bar:'M7 21h34v7H7z'};
  var HU=['#c98a3d','#3f7fbf','#4d9e6d','#b8506b','#7a6bb5','#c4672b','#3c97a8','#8a7a52'];
  var pic=function(k,i){return '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="'+HU[i%HU.length]+'" fill-rule="evenodd" d="'+(IC[k]||IC.box)+'"/></svg>'};
  [].forEach.call(document.querySelectorAll('[data-try=trade]'),function(root){
    var s=root.querySelector('script');if(!s)return;var C=JSON.parse(s.textContent);
    // ---- shell shared by every screen ----
    var EN=C.l==='en',X=function(f,e){return EN?e:f},T=C.t,step=0,H={};
    root.innerHTML='<div class="ty tt" role="group" aria-label="'+E(T.lab)+'"><div class="ty-g"><ol>'+C.ch.map(function(t){return '<li>'+E(t)+'</li>'}).join('')+'</ol><p aria-live="polite"></p><button type="button" class="ty-re" data-do="reset">↺ '+E(T.re)+'</button></div><div class="ty-m"><div class="ty-h"><b>'+E(C.ti)+'</b><span class="ty-n"></span>'+(C.nw?'<button type="button" class="tt-nw" data-do="new">+ '+E(C.nw)+'</button>':'')+'</div><div class="tt-b"></div><div class="ty-p" hidden></div></div></div>';
    var q=function(x){return root.querySelector(x)},B=q('.tt-b'),pop=q('.ty-p');
    H.go=function(n){step=n;q('.ty-g p').textContent=C.say[Math.min(n,C.say.length-1)];[].forEach.call(root.querySelectorAll('.ty-g li'),function(l,i){var d=C.cm[Math.min(n,C.cm.length-1)];l.className=i<d?'ok':i===d?'on':''})};
    H.open=function(h,l,w){var was=!pop.hidden;pop.innerHTML='<div class="ty-w'+(was?'':' new')+(w?' wide':'')+'" role="dialog" aria-label="'+E(l)+'">'+h+'</div>';pop.hidden=false;pop.scrollTop=0;pop.parentNode.style.minHeight=pop.firstChild.offsetHeight+28+'px'};
    H.shut=function(){pop.hidden=true;pop.parentNode.style.minHeight=''};
    var focus=function(x){var e=root.querySelector(x);if(e)e.focus({preventScroll:true})};
    var head=function(t){return '<div class="ty-t"><b>'+E(t)+'</b><button type="button" data-do="close" aria-label="'+X('Fermer','Close')+'">×</button></div>'};
    var end=function(line){H.open('<div class="ty-xfi">'+OK+'<b>'+E(T.end)+'</b><p>'+E(line)+'</p><button type="button" class="go" data-do="reset">↺ '+E(T.re)+'</button><a href="'+E(C.go)+'">'+E(T.cta)+'</a><button type="button" class="tx" data-do="close">'+E(T.on)+'</button></div>',T.end);H.go(99);focus('.ty-p .go')};
    var PAY=[['cash',X('Espèces','Cash')],['mon','MonCash'],['card',X('Carte','Card')]];
    root.addEventListener('keydown',function(e){if(e.key==='Escape'&&!pop.hidden)M.close()});
    var M=C.m==='till'?till():jobs();
    root.addEventListener('click',function(e){var t=e.target.closest('button');if(!t||!root.contains(t)||t.disabled)return;var a=t.dataset.do;if(a==='reset')M.reset(),focus('.ty-tip,.tt-tip');else if(a==='close')M.close();else M.on(t,t.dataset)});
    M.reset();

    // ---- checkout ----
    function till(){
      var P,cart,big,v;
      function reset(){P=C.it.map(function(a,i){return{i:i,n:a[0],p:a[1],s:a[2],k:a[3],t:a[4]||'',g:a[5]||0}});cart=[];big=false;H.shut();H.go(0);paint()}
      var price=function(x){return big&&x.g?x.g:x.p},tot=function(){return cart.reduce(function(a,l){return a+l.q*price(P[l.i])},0)},st=C.st||1,n=function(x){return x.toLocaleString('en-US')};
      function paint(){var t=tot();
        B.innerHTML='<div class="tt-t"><section class="tt-c"><div class="tt-cl"><span>'+X('Client de passage','Walk-in customer')+'</span>'+(C.gr?'<span class="tt-sg"><button type="button" data-g="0" aria-pressed="'+!big+'">'+X('Détail','Retail')+'</button><button type="button" data-g="1" aria-pressed="'+big+'">'+X('Gros','Wholesale')+'</button></span>':'')+'</div>'+
          (cart.length?'<ul>'+cart.map(function(l,k){var x=P[l.i];return '<li><span class="nm"><b>'+E(x.n)+'</b><small>'+E(l.v||G(price(x))+(C.u?' / '+C.u:''))+'</small></span><span class="qt"><button type="button" data-q="'+k+'" data-v="-1" aria-label="−1 '+E(x.n)+'">−</button><b>'+n(l.q)+'</b><button type="button" data-q="'+k+'" data-v="1" aria-label="+1 '+E(x.n)+'"'+(l.q+st>x.s?' disabled':'')+'>+</button></span><span class="lt">'+G(l.q*price(x))+'</span></li>'}).join('')+'</ul>':'<p class="tt-e"><b>'+X('Votre panier est vide','Your cart is empty')+'</b>'+X('Touchez un produit.','Tap a product.')+'</p>')+
          '<div class="tt-to"><span>'+X('Total à payer','Total to pay')+'</span><b>'+G(t)+'</b></div></section><section class="tt-p">'+P.map(function(x){return '<button type="button" data-i="'+x.i+'" class="tt-i'+(!cart.length&&!x.i?' tt-tip':'')+'"'+(x.s<st?' disabled':'')+'>'+pic(x.k,x.i)+'<b>'+E(x.n)+'</b>'+(x.t?'<em>'+E(x.t)+'</em>':'')+'<small>'+n(x.s)+(C.u?' '+C.u:'')+X(' en stock',' in stock')+'</small><i>'+G(price(x))+'</i></button>'}).join('')+'</section></div>'+
          '<div class="tt-f"><button type="button" class="no" data-do="reset">'+X('Annuler','Cancel')+'</button><button type="button" class="mo" data-pay="mon"'+(t?'':' disabled')+'>MonCash</button><button type="button" class="ca'+(t?' tt-tip':'')+'" data-pay="cash"'+(t?'':' disabled')+'>'+X('Espèces','Cash')+(t?'<small>'+G(t)+'</small>':'')+'</button></div>';
        q('.ty-n').textContent=C.nt||''}
      function add(i,o){var l=cart.filter(function(c){return c.i===i&&c.v===o})[0];if(l)l.q=Math.min(P[i].s,l.q+st);else cart.push({i:i,q:C.q1||1,v:o});H.shut();H.go(1);paint()}
      function done(m,given){var t=tot(),l=cart[0],x=P[l.i],b=x.s;cart.forEach(function(c){P[c.i].s=Math.max(0,P[c.i].s-c.q)});var a=x.s;cart=[];paint();
        end((given?X('Monnaie à rendre : ','Change: ')+G(given-t)+'. ':'')+x.n+' : '+n(b)+' → '+n(a)+(C.u?' '+C.u:'')+X(' en stock.',' in stock.')+(C.fin?' '+C.fin:''))}
      function on(t,d){
        if(d.i!=null&&!d.o){if(C.va){v=+d.i;H.open(head(P[v].n)+'<fieldset><legend>'+E(C.va[0])+'</legend>'+C.va[1].map(function(o){return '<button type="button" class="ty-xch" data-o="'+E(o)+'" data-i="'+v+'">'+E(o)+'</button>'}).join('')+'</fieldset>',P[v].n);focus('.ty-p .ty-xch')}else{add(+d.i);focus('[data-i="'+d.i+'"]')}}
        else if(d.o)add(+d.i,C.va[0]+' '+d.o);
        else if(d.q!=null){var l=cart[+d.q];l.q+=st*+d.v;if(l.q<=0)cart.splice(+d.q,1);else l.q=Math.min(l.q,P[l.i].s);if(!cart.length)H.go(0);paint();focus('[data-q="'+d.q+'"][data-v="'+d.v+'"]')}
        else if(d.g!=null){big=d.g==='1';paint();focus('[data-g="'+d.g+'"]')}
        else if(d.pay==='mon')done('mon');
        else if(d.pay==='cash'){var to=tot(),op=[to];[50,100,250,500,1000,5000,10000,50000,100000].forEach(function(b){var r=Math.ceil(to/b)*b;if(r>to&&op.indexOf(r)<0&&op.length<4)op.push(r)});
          H.go(2);H.open(head(X('Encaisser en espèces','Cash payment'))+'<div class="ty-xtt"><span>'+X('Total à payer','Total to pay')+'</span><b>'+G(to)+'</b></div><p class="ty-xlb">'+X('Montant reçu','Amount received')+'</p><div class="tt-ca">'+op.map(function(o){return '<button type="button" data-cash="'+o+'">'+G(o)+'</button>'}).join('')+'</div>',X('Encaisser','Payment'));focus('.ty-p .tt-ca button:last-child')}
        else if(d.cash)done('cash',+d.cash)}
      return{reset:reset,on:on,close:function(){H.shut();H.go(cart.length?1:0);paint()}}}

    // ---- jobs: board, tables or agenda ----
    function jobs(){
      var J,no,D,now,slot,L=C.co.length;
      var sum=function(j){return j.it.reduce(function(a,x){return a+x[1]*C.it[x[0]][1]},0)},due=function(j){return C.pay.length?sum(j)/C.pay.length:0},isPay=function(j){return C.pay.indexOf(j.st)>=0&&!(j.pd>j.st)};
      var lines=function(j){return j.it.map(function(x){return (x[1]>1||C.m==='tables'?x[1]+' × ':'')+C.it[x[0]][0]}).join(', ')};
      function reset(){no=C.no||41;J=C.se.map(function(a){return{id:no++,st:a[0],c:a[1],o:a[2],w:a[3],it:a[4],s:a[5],pd:a[0]}});D=now=slot=null;H.shut();H.go(0);paint()}
      var btn=function(j,c){return '<button type="button" class="tt-a'+(j===now?' tt-tip':'')+(isPay(j)?' pay':'')+(c||'')+'" data-a="'+j.id+'">'+E(C.ac[j.st])+'</button>'};
      var tag=function(j){if(!C.pay.length)return '';var p=C.pay.filter(function(x){return x<j.st}).length,all=p>=C.pay.length;return '<span class="'+(all?'g':'o')+'">'+(all?X('Payé','Paid'):(p?X('Reste ','Left '):X('Dû ','Due '))+G(sum(j)-p*due(j)))+'</span>'};
      function card(j,b){return '<article class="tt-k'+(j===now?' me':'')+'"><div class="hd"><b>'+E((C.px||'#')+j.id)+'</b>'+tag(j)+'</div><p><strong>'+E(j.c)+'</strong>'+(j.o?'<br>'+E(j.o):'')+'</p><p class="li">'+E(lines(j))+(j.w?'<br>'+E(C.wl)+' : '+E(j.w):'')+'</p>'+(b===false?'':btn(j))+'</article>'}
      function paint(){var h='';
        if(C.m==='board'){h='<div class="tt-cols" style="--n:'+L+'">'+C.co.map(function(c,i){var l=J.filter(function(j){return j.st===i});return '<section class="k'+i+'"><h4>'+E(c)+'<span>'+l.length+'</span></h4>'+(l.length?l.slice().sort(function(a,b){return (b===now)-(a===now)}).map(function(j){return card(j)}).join(''):'<p class="mt">'+X('Rien ici','Nothing here')+'</p>')+'</section>'}).join('')+'</div>';if(step===0){var w=q('.tt-nw');if(w)w.classList.add('tt-tip')}else{w=q('.tt-nw');if(w)w.classList.remove('tt-tip')}}
        else if(C.m==='tables'){h='<div class="tt-tb">'+C.sl.map(function(n,i){var j=J.filter(function(x){return x.s===i})[0];return j?'<article class="tt-tl s'+j.st+(j===now?' me':'')+'"><b>'+E(n)+'</b><span>'+E(C.co[j.st])+'</span><small>'+E(j.w||'')+' · '+G(sum(j))+'</small>'+(j.st?btn(j):'')+'</article>':'<button type="button" class="tt-tl fr'+(step===0&&i===2?' tt-tip':'')+'" data-s="'+i+'"><b>'+E(n)+'</b><span>'+X('Libre','Free')+'</span></button>'}).join('')+'</div>';
          var k=J.filter(function(j){return !j.st});h+='<div class="tt-ki"><h4>'+E(C.kt)+'<span>'+k.length+'</span></h4><div>'+(k.length?k.map(function(j){return '<article class="tt-k'+(j===now?' me':'')+'"><div class="hd"><b>#0'+(200+j.id)+'</b><span class="b">'+X('Reçu','Received')+'</span></div><p><strong>'+E(C.sl[j.s])+'</strong> · '+E(j.w||'')+'</p><p class="li">'+j.it.map(function(x){return x[1]+' × '+E(C.it[x[0]][0])}).join('<br>')+'</p>'+btn(j,' ck')+'</article>'}).join(''):'<p class="mt">'+X('Aucune commande en cuisine','No order in the kitchen')+'</p>')+'</div></div>'}
        else{h='<div class="ty-c" style="--c:'+C.hr.length+'"><div class="ty-r hd"><span></span>'+C.hr.map(function(x){return '<span><b>'+E(x)+'</b></span>'}).join('')+'</div>'+C.sl.map(function(n,r){return '<div class="ty-r"><span class="rm"><b>'+E(n)+'</b></span>'+C.hr.map(function(x,c){var k=r*10+c,j=J.filter(function(z){return z.s===k})[0];return j?'<button type="button" class="bar '+(j.st?'in':'')+(j===now?' me':'')+'" style="grid-column:'+(c+2)+'" data-j="'+j.id+'"><span>'+E(j.c)+'</span></button>':'<button type="button" class="cell'+(step===0&&k===C.tp?' ty-tip':'')+'" style="grid-column:'+(c+2)+'" data-s="'+k+'" aria-label="'+E(X('Ajouter : ','Add: ')+n+', '+x)+'"></button>'}).join('')+'</div>'}).join('')+'</div><p class="ty-k"><span>'+E(C.co[0])+'</span><span class="in">'+E(C.co[1])+'</span></p>'}
        B.innerHTML=h;q('.ty-n').textContent=C.nt||''}
      var ch=function(k,l,a){return a&&a.length?'<fieldset><legend>'+E(l)+'</legend>'+a.map(function(o){return '<button type="button" class="ty-xch" data-f="'+k+'" data-o="'+E(o)+'" aria-pressed="'+(D[k]===o)+'">'+E(o)+'</button>'}).join('')+'</fieldset>':''};
      function form(){var t=sum(D);H.open(head(C.fo+(slot!=null&&C.m!=='board'?' · '+(C.m==='tables'?C.sl[slot]:C.sl[Math.floor(slot/10)]+', '+C.hr[slot%10]):''))+'<div class="ty-f"><div>'+(C.cl&&C.cl.length<2?'':ch('c',X('Client','Customer'),C.cl))+ch('o',C.ol,C.ob)+(C.m==='agenda'?'':ch('w',C.wl,C.wh))+'</div><div><fieldset class="tt-it"><legend>'+E(C.il)+'</legend>'+C.it.map(function(x,i){var l=D.it.filter(function(z){return z[0]===i})[0],n=l?l[1]:0;return '<div class="'+(n?'on':'')+'"><button type="button" class="ad" data-p="'+i+'" data-v="1" aria-pressed="'+!!n+'"><span>'+E(x[0])+'</span><b>'+(x[1]?G(x[1]):E(x[2]||''))+'</b></button>'+(n&&!C.one?'<button type="button" class="mi" data-p="'+i+'" data-v="-1" aria-label="−1 '+E(x[0])+'">−</button><i>'+n+'</i>':'')+'</div>'}).join('')+'</fieldset>'+(C.tl===''?'':'<div class="ty-xtt"><span>'+E(C.tl||X('Total','Total'))+'</span><b>'+G(t)+'</b></div>')+'<button type="button" class="go" data-do="save"'+(D.it.length?'':' disabled')+'>'+E(C.sv)+'</button></div></div>',C.fo,1)}
      function money(j){now=j;H.go(j.st+2);var d=due(j);H.open(head(C.ac[j.st])+'<p class="ty-i"><strong>'+E(C.m==='tables'?C.sl[j.s]:j.c)+'</strong><br>'+E(lines(j))+'</p><div class="ty-xtt"><span>'+E(C.pay.length>1?(C.pay.indexOf(j.st)?X('Reste à payer','Left to pay'):X('Acompte (50 %)','Deposit (50%)')):X('Total à payer','Total to pay'))+'</span><b>'+G(d)+'</b></div><p class="ty-xlb">'+X('Paiement','Payment')+'</p><div class="ty-xpy">'+PAY.map(function(p){return '<button type="button" data-pay="'+j.id+'">'+p[1]+'</button>'}).join('')+'</div>',C.ac[j.st]);focus('.ty-p .ty-xpy button')}
      function view(j){now=j;H.go(j.st+2);if(isPay(j))return money(j);H.open(head(C.fo)+'<p class="ty-i"><strong>'+E(j.c)+'</strong><br>'+E(lines(j))+'<br>'+E(C.sl[Math.floor(j.s/10)]+', '+C.hr[j.s%10])+'</p><p class="ty-xtg"><span class="b">'+E(C.co[j.st])+'</span>'+tag(j)+'</p><button type="button" class="go" data-a="'+j.id+'">'+E(C.ac[j.st])+'</button>',C.fo);focus('.ty-p .go')}
      function next(j){j.st++;j.pd=j.st;if(j.st>=L||(C.stay&&j.st===L-1)){if(j.st>=L)J.splice(J.indexOf(j),1);now=null;paint();var x=(j.o?j.o+' · ':'')+(C.m==='tables'?C.sl[j.s]:j.c)+(C.tl===''?'':' · '+G(sum(j)));end(x+(C.fin?'. '+C.fin:''));return}
        now=j;H.go(j.st+2);H.shut();paint();if(C.m==='agenda')view(j);else focus('.tt-a.tt-tip')}
      function add(s){slot=s;D={c:C.cl?C.cl[no%C.cl.length]:'',o:C.ob?C.ob[0]:'',w:C.wh?C.wh[0]:'',it:C.df.map(function(x){return x.slice()}),s:s,st:0,pd:0};H.go(1);form();focus('.ty-p .go')}
      function on(t,d){
        if(d.do==='new')add(null);
        else if(d.s!=null)add(+d.s);
        else if(d.f){D[d.f]=d.o;form();focus('[data-f="'+d.f+'"][data-o="'+d.o+'"]')}
        else if(d.p!=null){var i=+d.p,l=D.it.filter(function(z){return z[0]===i})[0];if(C.one)D.it=[[i,1]];else if(l){l[1]+=+d.v;if(l[1]<1)D.it.splice(D.it.indexOf(l),1)}else D.it.push([i,1]);form();focus('[data-p="'+i+'"][data-v="1"]')}
        else if(d.do==='save'){D.id=no++;if(C.m==='agenda')D.w='';J.push(D);now=D;D=null;H.go(2);H.shut();paint();if(C.m==='agenda')view(now);else focus('.tt-a.tt-tip')}
        else if(d.j){view(J.filter(function(j){return j.id===+d.j})[0])}
        else if(d.a){var j=J.filter(function(z){return z.id===+d.a})[0];if(isPay(j))money(j);else next(j)}
        else if(d.pay)next(J.filter(function(z){return z.id===+d.pay})[0])}
      return{reset:reset,on:on,close:function(){H.shut();D=null;H.go(now&&J.indexOf(now)>=0?now.st+2:0);paint()}}}
  });
})();
