// "Try the till" on the homepage. Everything stays in this page: no request, no account, no real sale.
// Labels inside the till are the app's own (French); the guidance around it follows data-lang.
(function(){
  var root=document.getElementById('till'); if(!root)return;
  var T={kr:{auto:'Gade kijan yon vant fèt',hint:'Kounya se vire pa w: klike sou yon pwodwi.',you:'Ou nan kès la. Ajoute pwodwi, epi peze Espèces.',pause:'Kanpe demo a',play:'Jwe demo a',done:'Vant lan anrejistre. Stock la desann poukont li.',cta:'Kreye kont mwen',fake:'Egzanp, se pa yon vrè resi',shop:'Boutik Demo',thanks:'Mèsi, n a wè pita!',label:'Kès BPRO POS pou eseye'},
         fr:{auto:'Regardez une vente se faire',hint:'À vous : cliquez sur un produit.',you:'Vous êtes à la caisse. Ajoutez des produits, puis Espèces.',pause:'Arrêter la démo',play:'Lancer la démo',done:'Vente enregistrée. Le stock a baissé tout seul.',cta:'Créer mon compte',fake:'Exemple, ce n’est pas un vrai reçu',shop:'Boutique Démo',thanks:'Merci, à bientôt !',label:'Caisse BPRO POS à essayer'},
         en:{auto:'Watch a sale happen',hint:'Your turn: click a product.',you:'You are at the checkout. Add products, then press Cash.',pause:'Stop the demo',play:'Play the demo',done:'Sale recorded. The stock went down by itself.',cta:'Create my account',fake:'Example, not a real receipt',shop:'Demo Shop',thanks:'Thank you, see you soon!',label:'BPRO POS checkout to try'}}[root.dataset.lang]||0;
  // The app itself runs in French or English.
  var EN=root.dataset.lang==='en',X=function(f,e){return EN?e:f};
  // name, price, stock, category, drawing, colour
  var P=(EN?[['Rice Bon Gou 5 lb',500,234,'Grocery','bag','#d9a441'],['Mazola oil 1 L',400,175,'Grocery','bot','#e6b422'],['Sugar 2 lb',180,373,'Grocery','bag','#8fb7d9'],['Carnation milk',125,445,'Grocery','can','#d4493f'],['Mamamia spaghetti',65,552,'Grocery','box','#3f7fbf'],['Lavi soap',75,96,'Grocery','soap','#6fb98f'],['Kola Couronne',100,60,'Drinks','bot','#e2662c'],['Grenadia juice',150,24,'Drinks','cup','#b83a6b'],['Water, case of 24',450,53,'Drinks','box','#4aa3c7'],['French bread',50,80,'Food','bread','#c98a3d'],['Akra (6 pieces)',150,200,'Food','plate','#c4762b'],['Vanilla cake',650,5,'Food','cake','#d98aa6']]:[['Diri Bon Gou 5 liv',500,234,'Makèt','bag','#d9a441'],['Lwil Mazola 1 lit',400,175,'Makèt','bot','#e6b422'],['Sik 2 liv',180,373,'Makèt','bag','#8fb7d9'],['Lèt Carnation',125,445,'Makèt','can','#d4493f'],
    ['Espageti Mamamia',65,552,'Makèt','box','#3f7fbf'],['Savon Lavi',75,96,'Makèt','soap','#6fb98f'],['Kola Couronne',100,60,'Bwason','bot','#e2662c'],['Ji grenadya',150,24,'Bwason','cup','#b83a6b'],
    ['Kès Dlo 24',450,53,'Bwason','box','#4aa3c7'],['Pen fransè',50,80,'Manje','bread','#c98a3d'],['Akra (6 moso)',150,200,'Manje','plate','#c4762b'],['Gato vanilye',650,5,'Manje','cake','#d98aa6']])
    .map(function(a,i){return{id:i,n:a[0],p:a[1],s:a[2],c:a[3],d:a[4],k:a[5]}});
  var D={bag:'<path fill="C" d="M13 15c0-3 2-4 3-6h16c1 2 3 3 3 6l2 22c0 3-2 4-4 4H15c-2 0-4-1-4-4z"/><path fill="#fff" opacity=".85" d="M16 21h16v11H16z"/><path fill="#0003" d="M16 9h16l1 4H15z"/>',
    bot:'<path fill="C" d="M20 6h8v7c0 3 6 5 6 11v15c0 2-1 3-3 3H17c-2 0-3-1-3-3V24c0-6 6-8 6-11z"/><path fill="#fff" opacity=".85" d="M14 26h20v9H14z"/><path fill="#0b5a2a" d="M19 4h10v5H19z"/>',
    can:'<path fill="C" d="M12 11h24v27c0 2-5 4-12 4s-12-2-12-4z"/><ellipse cx="24" cy="11" rx="12" ry="4" fill="#d6dde3"/><path fill="#fff" opacity=".9" d="M12 21c6 3 18 3 24 0v9c-6 3-18 3-24 0z"/>',
    box:'<path fill="C" d="M8 13h32v26H8z"/><path fill="#fff" opacity=".85" d="M13 20h22v11H13z"/><path fill="#0002" d="M8 13h32v4H8z"/>',
    soap:'<rect x="7" y="16" width="34" height="19" rx="8" fill="C"/><rect x="13" y="21" width="22" height="9" rx="4.5" fill="#fff" opacity=".7"/>',
    cup:'<path fill="C" d="M13 14h22l-3 26c0 1-1 2-2 2H18c-1 0-2-1-2-2z"/><path stroke="#64748b" stroke-width="2.5" d="M27 14l4-10"/><path fill="#fff" opacity=".6" d="M12 12h24v4H12z"/>',
    bread:'<path fill="C" d="M6 30c-2-8 24-20 34-15 6 4-3 20-23 21-6 0-10-2-11-6z"/><path stroke="#fff" stroke-opacity=".7" stroke-width="2.5" stroke-linecap="round" d="M16 25l4 6M24 20l4 6M32 17l3 5"/>',
    plate:'<ellipse cx="24" cy="30" rx="19" ry="9" fill="#dfe6ec"/><g fill="C"><circle cx="17" cy="26" r="6"/><circle cx="29" cy="26" r="6"/><circle cx="23" cy="19" r="6"/></g>',
    cake:'<path fill="C" d="M8 22h32v17H8z"/><path fill="#fff" d="M8 20c0-3 32-3 32 0v6c-3 4-5 0-8 3s-5-2-8 1-5-2-8 0-5-1-8-2z"/><path stroke="#b83a6b" stroke-width="2.5" d="M24 18V9"/>'};
  var draw=function(x){return '<svg viewBox="0 0 48 48" aria-hidden="true">'+D[x.d].replace(/"C"/g,'"'+x.k+'"')+'</svg>'};
  var num=function(n){return n.toLocaleString('en-US',{minimumFractionDigits:2})}, money=function(n){return 'G '+num(n)};
  var cart=[], cat='', method='', auto=false, run=0, no=1041;

  root.innerHTML='<div class="tl" role="group" aria-label="'+T.label+'">'+
    '<div class="tl-top"><span class="tl-date"></span><p class="tl-say" aria-live="polite"></p><button type="button" class="tl-auto"></button></div>'+
    '<div class="tl-main"><section class="tl-cart" aria-label="Panier"><div class="tl-cl"><span>'+X('Client de passage','Walk-in customer')+'</span></div>'+
      '<div class="tl-hd"><span>'+X('Produit','Product')+'</span><span>'+X('Quantité','Quantity')+'</span><span>'+X('Sous-total','Subtotal')+'</span></div><ul class="tl-list"></ul>'+
      '<dl class="tl-sum"><div><dt>'+X('Articles','Items')+'</dt><dd data-k="n"></dd></div><div class="t"><dt>'+X('Total à payer','Total to pay')+'</dt><dd data-k="t" aria-live="polite"></dd></div></dl></section>'+
    '<section class="tl-shop" aria-label="Produits"><input type="search" class="tl-q" placeholder="'+X('Produit, SKU ou code-barres','Product, SKU or barcode')+'" aria-label="'+X('Produit, SKU ou code-barres','Product, SKU or barcode')+'" autocomplete="off">'+
      '<div class="tl-cats">'+(EN?['','Grocery','Drinks','Food']:['','Makèt','Bwason','Manje']).map(function(c){return '<button type="button" data-cat="'+c+'">'+(c||X('Tous','All'))+'</button>'}).join('')+'</div>'+
      '<div class="tl-grid">'+P.map(function(x){return '<button type="button" data-add="'+x.id+'">'+draw(x)+'<b>'+x.n+'</b><small></small><em>'+money(x.p)+'</em></button>'}).join('')+'<p class="tl-none" hidden>'+X('Aucun produit','No product')+'</p></div></section></div>'+
    '<div class="tl-act"><button type="button" class="x" data-do="clear">'+X('Annuler','Cancel')+'</button><button type="button" class="p" data-do="pay">'+X('Payer','Pay')+'</button><button type="button" class="e" data-do="cash"><span>'+X('Espèces','Cash')+'</span><small></small></button></div>'+
    '<div class="tl-pop" hidden></div>'+
    '<svg class="tl-cur" viewBox="0 0 24 24" aria-hidden="true" hidden><path d="M5 2l14 11-6.5.7L16.5 21l-3 1.3-3.4-7.3L5 19z" fill="#111" stroke="#fff" stroke-width="1.5"/></svg></div>';
  var $=function(s){return root.querySelector(s)}, all=function(s){return [].slice.call(root.querySelectorAll(s))};
  var tl=$('.tl'),pop=$('.tl-pop'),list=$('.tl-list'),cur=$('.tl-cur'),say=$('.tl-say'),autoB=$('.tl-auto'),q=$('.tl-q');
  var d=new Date(),two=function(n){return ('0'+n).slice(-2)};
  $('.tl-date').textContent=two(d.getDate())+'/'+two(d.getMonth()+1)+'/'+d.getFullYear();

  var total=function(){return cart.reduce(function(s,l){return s+l.q*P[l.id].p},0)}, count=function(){return cart.reduce(function(s,l){return s+l.q},0)};
  var left=function(x){var l=cart.filter(function(l){return l.id===x.id})[0];return x.s-(l?l.q:0)};
  function paint(last){
    list.innerHTML=cart.length?cart.map(function(l){var x=P[l.id];return '<li'+(x.id===last?' class="new"':'')+'>'+draw(x)+'<span class="nm">'+x.n+'<small>'+money(x.p)+'</small></span><span class="qt"><button type="button" data-less="'+x.id+'" aria-label="'+X('Moins','Less')+' : '+x.n+'">−</button><b>'+l.q+'</b><button type="button" data-more="'+x.id+'" aria-label="'+X('Plus','More')+' : '+x.n+'">+</button></span><span class="st">'+money(l.q*x.p)+'</span></li>'}).join(''):'<li class="void"><b>'+X('Votre panier est vide','Your cart is empty')+'</b><span>'+T.hint+'</span></li>';
    $('[data-k=n]').textContent=count(); $('[data-k=t]').textContent=num(total()); $('.tl-act .e small').textContent=cart.length?money(total()):'';
    all('.tl-act button').forEach(function(b){b.disabled=!cart.length});
    all('[data-add]').forEach(function(b){var x=P[b.dataset.add],n=left(x);b.querySelector('small').textContent=n+X(' en stock',' in stock');b.classList.toggle('low',n<=5);b.disabled=n<=0});
  }
  function add(id,by){
    var l=cart.filter(function(l){return l.id===id})[0];
    if(by>0&&left(P[id])<=0)return;
    if(!l){if(by<0)return;cart.push(l={id:id,q:0})}
    l.q+=by; if(l.q<=0)cart=cart.filter(function(x){return x!==l});
    paint(id); var li=list.querySelector('.new'); if(li)list.scrollTop=li.offsetTop-list.clientHeight+li.offsetHeight+8;
  }
  function filter(){
    var s=q.value.trim().toLowerCase(),n=0;
    all('[data-add]').forEach(function(b){var x=P[b.dataset.add],ok=(!cat||x.c===cat)&&(!s||x.n.toLowerCase().indexOf(s)>=0);b.hidden=!ok;if(ok)n++});
    all('[data-cat]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.cat===cat)}); $('.tl-none').hidden=n>0;
  }
  function open(html,focus){pop.innerHTML='<div class="tl-box" role="dialog" aria-label="'+X('Paiement','Payment')+'">'+html+'</div>';pop.hidden=false;if(focus&&!auto){var b=pop.querySelector(focus);if(b)b.focus({preventScroll:true})}}
  function close(){pop.hidden=true;pop.innerHTML=''}
  function choose(){open('<h3>'+X('Payer ','Pay ')+''+money(total())+'</h3><div class="tl-ways">'+['Espèces','MonCash','NatCash','Carte'].map(function(m){return '<button type="button" data-way="'+m+'">'+(m==='Espèces'?X(m,'Cash'):m==='Carte'?X(m,'Card'):m)+'</button>'}).join('')+'</div><button type="button" class="tl-back" data-do="close">'+X('Retour','Back')+'</button>','[data-way]')}
  function cash(){
    var t=total(),opts=[t]; [500,1000,2500,5000].forEach(function(n){var v=Math.ceil(t/n)*n;if(opts.indexOf(v)<0&&opts.length<4)opts.push(v)}); method='Espèces';
    open('<h3>'+X('Espèces','Cash')+'</h3><p class="tl-due">'+X('À payer ','To pay ')+'<b>'+money(t)+'</b></p><p>'+X('Montant reçu','Amount received')+'</p><div class="tl-ways">'+opts.map(function(v){return '<button type="button" data-got="'+v+'">'+money(v)+'</button>'}).join('')+'</div><button type="button" class="tl-back" data-do="close">'+X('Retour','Back')+'</button>','[data-got]');
  }
  function finish(got){
    var t=total(),rows=cart.map(function(l){return '<li><span>'+l.q+' × '+P[l.id].n+'</span><span>'+num(l.q*P[l.id].p)+'</span></li>'}).join('');
    cart.forEach(function(l){P[l.id].s-=l.q}); no++;
    open('<div class="tl-rec"><div class="tl-slip"><b>'+T.shop+'</b><small>'+X('Reçu n° ','Receipt no. ')+''+no+'</small><ul>'+rows+'</ul><p class="t"><span>Total</span><span>'+money(t)+'</span></p><p><span>'+(method==='Espèces'?X(method,'Cash'):method==='Carte'?X(method,'Card'):method)+'</span><span>'+num(got)+'</span></p>'+(got>t?'<p class="ch"><span>'+X('Monnaie à rendre','Change to give')+'</span><span>'+money(got-t)+'</span></p>':'')+'<small>'+T.thanks+'</small><small>'+T.fake+'</small></div></div><p class="tl-ok">'+T.done+'</p><div class="tl-end"><button type="button" data-do="new">'+X('Nouvelle vente','New sale')+'</button><a href="'+(root.dataset.href||'/eseye/')+'">'+T.cta+'</a></div>','[data-do=new]');
    cart=[]; paint();
  }
  function reset(){close();cart=[];cat='';q.value='';filter();paint()}

  root.addEventListener('click',function(e){
    var b=e.target.closest('button'); if(!b||b.disabled||b===autoB)return; var s=b.dataset;
    if(s.add)add(+s.add,1); else if(s.more)again(s.more,1,'more'); else if(s.less)again(s.less,-1,'less');
    else if('cat' in s){cat=s.cat;filter()} else if(s.got)finish(+s.got);
    else if(s.way){if(s.way==='Espèces')cash();else{method=s.way;finish(total())}}
    else if(s.do==='clear'||s.do==='new')reset(); else if(s.do==='pay')choose(); else if(s.do==='cash')cash();
    else if(s.do==='close'){close();$('.tl-act .e').focus({preventScroll:true})}
  });
  // Repainting the list removes the pressed button: give the focus back to its twin.
  function again(id,by,k){var had=list.contains(document.activeElement);add(+id,by);if(had){var b=list.querySelector('[data-'+k+'="'+id+'"]')||q;b.focus({preventScroll:true})}}
  q.addEventListener('input',filter);
  q.addEventListener('keydown',function(e){if(e.key!=='Enter')return;e.preventDefault();var b=all('[data-add]').filter(function(b){return !b.hidden&&!b.disabled})[0];if(b&&q.value.trim()){add(+b.dataset.add,1);q.value='';filter()}});
  root.addEventListener('keydown',function(e){if(e.key==='Escape'&&!pop.hidden){close();if(!cart.length)q.focus({preventScroll:true})}});

  // ---- self-playing sale, until the visitor touches the till ----
  var wait=function(ms,me){return new Promise(function(ok,no){setTimeout(function(){me===run?ok():no()},ms)})};
  function press(sel,me){
    var el=$(sel); if(!el)return Promise.reject();
    var a=tl.getBoundingClientRect(),r=el.getBoundingClientRect();
    cur.style.transform='translate('+(r.left-a.left+r.width*.55)+'px,'+(r.top-a.top+r.height*.6)+'px)';
    return wait(750,me).then(function(){el.classList.add('tap');cur.classList.add('dn');return wait(170,me)}).then(function(){el.classList.remove('tap');cur.classList.remove('dn');el.click();return wait(420,me)});
  }
  function loop(me){
    var steps=['[data-add="0"]','[data-add="1"]','[data-add="3"]','[data-more="0"]','[data-add="2"]','[data-do=cash]','.tl-ways button:last-child'];
    reset();
    steps.reduce(function(p,s){return p.then(function(){return press(s,me)})},wait(700,me)).then(function(){return wait(4200,me)}).then(function(){P[0].s+=2;P[1].s++;P[2].s++;P[3].s++;loop(me)}).catch(function(){});
  }
  function start(){if(auto)return;auto=true;cur.removeAttribute('hidden');say.textContent=T.auto;autoB.textContent=T.pause;tl.classList.add('is-auto');loop(++run)}
  function stop(mine){if(!auto)return;auto=false;run++;cur.setAttribute('hidden','');all('.tap').forEach(function(x){x.classList.remove('tap')});tl.classList.remove('is-auto');autoB.textContent=T.play;say.textContent=mine?T.you:T.hint;reset()}
  autoB.addEventListener('click',function(){touched=true;auto?stop(false):start()});
  var touched=false;
  function take(e){if(e.isTrusted&&!autoB.contains(e.target)&&!touched){touched=true;stop(true)}else if(e.isTrusted&&auto&&!autoB.contains(e.target))stop(true)}
  root.addEventListener('pointerdown',take,true); root.addEventListener('keydown',take,true);
  filter();paint();autoB.textContent=T.play;say.textContent=T.hint;
  if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion:reduce)').matches)
    new IntersectionObserver(function(es){var on=es[0].isIntersecting;if(touched)return;if(on)start();else if(auto)stop(false)},{threshold:.35}).observe(root);
})();
