// "Try it yourself" screens on the app pages. All in this page: no request, no account, no real booking.
// Labels inside the screen are the app's own (French, or English on the English site); the guidance follows data-lang.
(function(){
  [].forEach.call(document.querySelectorAll('[data-try=otel]'),hotel);
  function hotel(root){
    var L=root.dataset.lang,EN=L==='en',X=function(f,e){return EN?e:f};
    var T={kr:{s:['Klike sou yon kare vid pou rezève yon chanm.','Chwazi kliyan an ak konbyen nwit, epi peze « Enregistrer ».','Kliyan an rive. Peze « Confirmer l\'enregistrement ».','Pran peman an: kach, kat oswa vireman.','Li peye. Lè l ap ale, peze « Confirmer le départ ».','Fini! Chanm nan lib ankò.'],st:['Rezève','Arive','Peye','Ale'],re:'Rekòmanse',cta:'Eseye ak pwòp otèl mwen',full:'Lòt nwit la gen yon lòt kliyan. BPRO pa kite ou rezève l de fwa.',end:'Ou fèk fè tout travay resepsyon an.',on:'Kontinye sou kalandriye a',lab:'Ekran otèl BPRO POS pou eseye'},
      fr:{s:['Cliquez sur une case vide pour réserver une chambre.','Choisissez le client et le nombre de nuits, puis « Enregistrer ».','Le client arrive. Cliquez sur « Confirmer l\'enregistrement ».','Prenez le paiement : espèces, carte ou virement.','C\'est payé. À son départ, cliquez sur « Confirmer le départ ».','Terminé ! La chambre est de nouveau libre.'],st:['Réserver','Arrivée','Paiement','Départ'],re:'Recommencer',cta:'Essayer avec mon hôtel',full:'La nuit suivante est prise par un autre client. BPRO empêche la double réservation.',end:'Vous venez de faire tout le travail de la réception.',on:'Revenir au calendrier',lab:'Écran hôtel BPRO POS à essayer'},
      en:{s:['Click an empty square to book a room.','Choose the guest and the nights, then press Save.','The guest arrives. Press Confirm check-in.','Take the payment: cash, card or bank transfer.','It\'s paid. When they leave, press Confirm check-out.','Done! The room is free again.'],st:['Book','Arrive','Pay','Leave'],re:'Start over',cta:'Try it with my hotel',full:'The next night belongs to another guest. BPRO stops a double booking.',end:'You just did the whole front desk job.',on:'Back to the calendar',lab:'BPRO POS hotel screen to try'}}[L];
    var R=[['101',0],['102',0],['103',0],['201',1],['202',1],['301',2]],K=[[X('Standard','Standard'),3500],[X('Deluxe','Deluxe'),5000],[X('Suite','Suite'),7500]];
    var N=['Fabienne Joseph','Wilson Estimé','Carline Baptiste','Ronald Michel'];
    var DAY=X(['DIM.','LUN.','MAR.','MER.','JEU.','VEN.','SAM.'],['SUN','MON','TUE','WED','THU','FRI','SAT']),LAST=13,B,now,draft,no,view=0,step,back;
    var G=function(n){return 'G '+n.toLocaleString('en-US',{minimumFractionDigits:2})},E=function(t){return String(t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
    var date=function(o){var d=new Date();d.setDate(d.getDate()+o);return d},dm=function(o){var d=date(o),a=('0'+d.getDate()).slice(-2),b=('0'+(d.getMonth()+1)).slice(-2);return X(a+'/'+b,b+'/'+a)};
    var total=function(b){return b.n*(K[R[b.r][1]][1]+(b.x?500*b.a:0))},at=function(r,d,not){return B.filter(function(b){return b!==not&&b.r===r&&d>=b.s&&d<b.s+b.n})[0]};
    var room=function(r,s){for(var n=0;n<7&&s+n<=LAST&&!at(r,s+n);)n++;return n};
    root.innerHTML='<div class="ty" role="group" aria-label="'+E(T.lab)+'"><div class="ty-g"><ol>'+T.st.map(function(t){return '<li>'+t+'</li>'}).join('')+'</ol><p aria-live="polite"></p><button type="button" class="ty-re" data-do="reset">↺ '+T.re+'</button></div>'+
      '<div class="ty-m"><div class="ty-h"><b>'+X('Calendrier','Calendar')+'</b><span class="ty-n"></span><span class="ty-nav"><button type="button" data-do="prev" aria-label="'+X('Jours précédents','Previous days')+'">‹</button><button type="button" data-do="next" aria-label="'+X('Jours suivants','Next days')+'">›</button></span></div><div class="ty-c"></div><p class="ty-k"><span>'+X('Réservé','Booked')+'</span><span class="in">'+X('Client arrivé','Checked in')+'</span></p><div class="ty-p" hidden></div></div></div>';
    var q=function(s){return root.querySelector(s)},cal=q('.ty-c'),pop=q('.ty-p'),cols=0;
    function reset(){B=[{r:0,s:-1,n:3,c:'Jean-Claude Désir',a:1,st:'in',paid:'cash'},{r:1,s:0,n:2,c:'Nadège Louis',a:2,st:'ok'},{r:3,s:-2,n:4,c:'Jean-Robert Pierre',a:2,st:'in'},{r:0,s:4,n:2,c:'Marie-Ange Toussaint',a:1,st:'ok'},{r:4,s:2,n:3,c:'Sandra Noël',a:2,st:'ok'},{r:5,s:1,n:2,c:'Patrick Augustin',a:2,st:'ok',paid:'card'}];B.forEach(function(b,i){b.id='BP-0'+(101+i)});no=107;view=0;now=draft=null;pop.hidden=true;pop.parentNode.style.minHeight='';go(0);paint()}
    function go(n){step=n;q('.ty-g p').textContent=T.s[n];[].forEach.call(root.querySelectorAll('.ty-g li'),function(l,i){var d=n<2?0:n-1;l.className=i<d?'ok':i===d?'on':''})}
    function paint(){
      cols=root.clientWidth<600?4:7;view=Math.max(0,Math.min(view,LAST+1-cols));var h='<div class="ty-r hd"><span></span>';
      for(var c=0;c<cols;c++){var d=date(view+c);h+='<span class="dy'+(view+c?'':' now')+'"><b>'+d.getDate()+'</b>'+DAY[d.getDay()]+'</span>'}h+='</div>';
      R.forEach(function(r,i){h+='<div class="ty-r"><span class="rm"><b>'+r[0]+'</b>'+K[r[1]][0]+'</span>';
        for(var c=0;c<cols;c++){var o=view+c;h+='<button type="button" class="cell" style="grid-column:'+(c+2)+'" data-r="'+i+'" data-d="'+o+'"'+(at(i,o)?' tabindex="-1" aria-hidden="true" disabled':' aria-label="'+X('Réserver la chambre ','Book room ')+r[0]+', '+dm(o)+'"')+'></button>'}
        B.forEach(function(b,k){if(b.r!==i)return;var a=Math.max(b.s,view),z=Math.min(b.s+b.n,view+cols);if(z<=a)return;h+='<button type="button" class="bar '+b.st+(b.paid?' paid':'')+(b===now?' me':'')+'" data-b="'+k+'" style="grid-column:'+(a-view+2)+'/'+(z-view+2)+'"><span>'+E(b.c)+'</span></button>'});h+='</div>'});
      cal.innerHTML=h;cal.style.setProperty('--c',cols);
      if(step===0){var f=cal.querySelector('[data-r="2"][data-d="'+view+'"]:not(:disabled)');if(f)f.classList.add('ty-tip')}
      var s=B.filter(function(b){return b.s<=0&&b.s+b.n>0}).length;q('.ty-n').textContent=X('Ce soir : ','Tonight: ')+s+X(' chambres prises, ',' rooms taken, ')+(R.length-s)+X(' libres',' free');
      q('[data-do=prev]').disabled=!view;q('[data-do=next]').disabled=view>=LAST+1-cols;
    }
    function open(html,label,wide){var was=!pop.hidden;pop.innerHTML='<div class="ty-w'+(was?'':' new')+(wide?' wide':'')+'" role="dialog" aria-label="'+E(label)+'">'+html+'</div>';pop.hidden=false;pop.scrollTop=0;pop.parentNode.style.minHeight=pop.firstChild.offsetHeight+28+'px'}
    var head=function(t){return '<div class="ty-t"><b>'+t+'</b><button type="button" data-do="close" aria-label="'+X('Fermer','Close')+'">×</button></div>'};
    var num=function(k,l,v,a,z){return '<div class="ty-xnb"><span>'+l+'</span><button type="button" data-n="'+k+'" data-v="-1" aria-label="'+l+' −"'+(v<=a?' disabled':'')+'>−</button><b>'+v+'</b><button type="button" data-n="'+k+'" data-v="1" aria-label="'+l+' +"'+(v>=z?' disabled':'')+'>+</button></div>'};
    function form(){var d=draft,k=K[R[d.r][1]],m=room(d.r,d.s);
      open(head(X('Nouvelle réservation','New booking'))+'<p class="ty-i">'+X('Chambre ','Room ')+R[d.r][0]+' · '+k[0]+' · '+G(k[1])+X(' / nuit',' / night')+'</p><div class="ty-f"><div><fieldset><legend>Client</legend>'.replace('Client',X('Client','Guest'))+N.map(function(n){return '<button type="button" class="ty-xch" data-c="'+n+'" aria-pressed="'+(n===d.c)+'">'+n+'</button>'}).join('')+'</fieldset>'+
        '<div class="ty-2">'+num('n',X('Nuits','Nights'),d.n,1,m)+num('a',X('Adultes','Adults'),d.a,1,R[d.r][1]===2?4:2)+'</div><p class="ty-xdt"><span>'+X('Arrivée ','Arrival ')+dm(d.s)+'</span><span>'+X('Départ ','Departure ')+dm(d.s+d.n)+'</span></p></div><div>'+(d.n>=m&&at(d.r,d.s+m)?'<p class="ty-xwn">'+T.full+'</p>':'')+
        '<button type="button" class="ty-xch ty-xex" data-do="extra" aria-pressed="'+!!d.x+'">'+X('Extra : petit déjeuner, G 500 par personne et par jour','Extra: breakfast, G 500 per person per day')+'</button><div class="ty-xtt"><span>'+X('Total','Total')+'</span><b>'+G(total(d))+'</b></div><button type="button" class="go" data-do="save">'+X('Enregistrer','Save')+'</button></div></div>',X('Nouvelle réservation','New booking'),1)}
    function show(){var b=now,i=b.st==='in';
      open(head(X('Réservation ','Booking ')+b.id)+'<p class="ty-i"><strong>'+E(b.c)+'</strong><br>'+X('Chambre ','Room ')+R[b.r][0]+' · '+dm(b.s)+' → '+dm(b.s+b.n)+' · '+b.n+X(b.n>1?' nuits':' nuit',b.n>1?' nights':' night')+'</p><p class="ty-xtg"><span class="g">'+X('Confirmé','Confirmed')+'</span>'+(i?'<span class="b">'+X('Enregistrement fait','Checked in')+'</span>':'')+'<span class="'+(b.paid?'g':'o')+'">'+(b.paid?X('Payé','Paid'):X('Dû','Due'))+'</span></p><div class="ty-xtt"><span>'+(b.paid?X('Total payé','Total paid'):X('Reste à payer','Left to pay'))+'</span><b>'+G(total(b))+'</b></div>'+
        (!i?'<button type="button" class="go" data-do="in">'+X('Confirmer l\'enregistrement','Confirm check-in')+'</button>':!b.paid?'<p class="ty-xlb">'+X('Paiement','Payment')+'</p><div class="ty-xpy">'+[['cash',X('Espèces','Cash')],['card',X('Carte','Card')],['bank',X('Virement','Transfer')]].map(function(p){return '<button type="button" data-pay="'+p[0]+'">'+p[1]+'</button>'}).join('')+'</div>':'<button type="button" class="go" data-do="out">'+X('Confirmer le départ','Confirm check-out')+'</button>'),X('Réservation','Booking'));
      go(!i?2:!b.paid?3:4)}
    function end(b){open('<div class="ty-xfi"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg><b>'+T.end+'</b><p>'+E(b.c)+' · '+X('chambre ','room ')+R[b.r][0]+' · '+G(total(b))+'</p><button type="button" class="go" data-do="reset">↺ '+T.re+'</button><a href="'+E(root.dataset.go)+'">'+T.cta+'</a><button type="button" class="tx" data-do="close">'+T.on+'</button></div>',T.end);go(5)}
    function focus(s){var e=root.querySelector(s);if(e)e.focus({preventScroll:true})}
    function close(){pop.hidden=true;pop.parentNode.style.minHeight='';draft=now=null;go(0);paint();if(back)focus(back)}
    root.addEventListener('click',function(e){var t=e.target.closest('button');if(!t||!root.contains(t)||t.disabled)return;var d=t.dataset,a=d.do;
      if(d.r!=null){back='[data-r="'+d.r+'"][data-d="'+d.d+'"]';draft={r:+d.r,s:+d.d,n:1,a:1,c:N[no%N.length]};draft.n=Math.min(2,room(draft.r,draft.s));go(1);form();focus('.ty-p .go')}
      else if(d.b!=null){now=B[+d.b];back='[data-b="'+d.b+'"]';show();focus('.ty-p .go,.ty-p .ty-xpy button')}
      else if(d.c){draft.c=d.c;form();focus('[data-c="'+d.c+'"]')}
      else if(d.n){draft[d.n]+=+d.v;form();focus('[data-n="'+d.n+'"][data-v="'+d.v+'"]:not(:disabled),[data-n="'+d.n+'"]:not(:disabled)')}
      else if(d.pay){now.paid=d.pay;paint();show();focus('.ty-p .go')}
      else if(a==='extra'){draft.x=!draft.x;form();focus('.ty-xex')}
      else if(a==='save'){draft.id='BP-0'+no++;draft.st='ok';B.push(draft);now=draft;draft=null;back='[data-b="'+(B.length-1)+'"]';paint();show();focus('.ty-p .go')}
      else if(a==='in'){now.st='in';paint();show();focus('.ty-p .go,.ty-p .ty-xpy button')}
      else if(a==='out'){var b=now;B.splice(B.indexOf(b),1);now=null;back=null;end(b);paint();focus('.ty-p .go')}
      else if(a==='close')close();
      else if(a==='reset'){back=null;reset();focus('.ty-tip')}
      else if(a==='prev'||a==='next'){view+=(a==='next'?1:-1)*Math.max(1,cols-1);paint()}});
    root.addEventListener('keydown',function(e){if(e.key==='Escape'&&!pop.hidden)close()});
    var tm;addEventListener('resize',function(){clearTimeout(tm);tm=setTimeout(function(){if((root.clientWidth<600?4:7)!==cols)paint()},150)});
    reset();
  }
})();
