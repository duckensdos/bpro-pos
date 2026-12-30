/* /demo/ : 3 questions, then the sample shop of the visitor's trade. The answers go to /api/demo-lead/ (CRM of Brullend Solutions) when the visitor asks for the demo.
   Link for an ad: /demo/?metye=restaurant opens the last question with the trade already chosen. */
(function () {
  var D = window.DEMO, f = document.getElementById('f'), root = document.documentElement;
  var secs = f.querySelectorAll('[data-s]'), dots = f.querySelector('.dots'), er = document.getElementById('er');
  var nx = document.getElementById('nx'), bk = document.getElementById('bk'), sk = document.getElementById('sk'), imgs = document.querySelectorAll('.bg img'), at = 1, cur = 0, shown = 'boutique';
  function val(n) { var e = f.querySelector('input[name=' + n + ']:checked'); return e ? e.value : ''; }
  function biz() { return f.b.value.trim(); }
  function telOk() { var n = f.tel.value.replace(/\D/g, '').length; return n >= 8 && n <= 15; }
  var sent = '', got = '';
  function lead() { // once per set of answers; a failure never blocks the demo
    var k = val('t'), o = { name: biz(), phone: f.tel.value.trim(), key: k, trade: D.shops[k][2], locations: f.n.value, lang: root.lang, site: f.site.value }, j = JSON.stringify(o);
    if (j === sent) return;
    try { // the ad this visitor came from
      var ad = new URLSearchParams(decodeURIComponent((document.cookie.match(/(?:^|; )bpro_ad=([^;]*)/) || [])[1] || ''));
      o.utm_campaign = ad.get('utm_campaign') || ''; o.utm_content = ad.get('utm_content') || '';
    } catch (e) {}
    o.ref = Date.now().toString(36) + Math.random().toString(36).slice(2, 12); o.at = new Date().toISOString();
    sent = j;
    fetch('/api/demo-lead/', { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(o) }).then(function (r) { if (r.ok) got = j; else sent = ''; }).catch(function () { sent = ''; });
  }
  function fill(s, o) { return s.replace(/\{(\w)\}/g, function (_, k) { return o[k]; }); }
  function bg(k) {
    if (k === shown) return;
    shown = k;
    var i = new Image();
    i.onload = function () { if (shown !== k) return; cur = 1 - cur; imgs[cur].src = i.src; imgs[cur].classList.remove('off'); imgs[1 - cur].classList.add('off'); };
    i.src = '/assets/demo/' + k + '.jpg';
  }
  function trades() { var g = val('g'); f.querySelectorAll('.tr').forEach(function (e) { e.hidden = e.dataset.g !== g; }); }
  function show(n, focus) {
    at = n; er.textContent = '';
    if (n === 2) trades();
    secs.forEach(function (s) { s.hidden = +s.dataset.s !== n; });
    root.classList.toggle('fin', n === 4);
    [].forEach.call(dots.children, function (d, i) { d.className = i + 1 === n ? 'on' : i + 1 < n ? 'dn' : ''; });
    dots.setAttribute('aria-label', fill(D.step, { n: Math.min(n, 3) }));
    nx.hidden = n === 4; nx.textContent = n === 3 ? D.see : D.next;
    sk.hidden = n !== 3; bk.hidden = n === 1; bk.textContent = n === 4 ? bk.dataset.again : bk.dataset.back;
    if (n === 4) {
      var k = val('t'), s = D.shops[k];
      document.getElementById('q4').textContent = fill(D.done, { b: biz() });
      f.querySelector('.sub').textContent = fill(D.sub, { s: s[1] });
      document.getElementById('op').href = 'https://demo.pointofsales.fr/demo/' + k;
      document.getElementById('wa').href = 'https://wa.me/50943830148?text=' + encodeURIComponent([D.m[0], '', D.m[1] + ': ' + biz(), D.m[2] + ': ' + s[2], D.m[3] + ': ' + f.n.value].join('\n'));
    }
    if (focus) { var t = n === 3 ? f.b : document.getElementById('q' + n); t.focus({ preventScroll: true }); window.scrollTo(0, 0); }
  }
  // What a step needs before it can open; also keeps the browser's own back and forward buttons safe.
  function ready(n) { return n < 2 || (val('g') && (n < 3 || (val('t') && (n < 4 || (biz() && telOk()))))); }
  function go(n) { history.pushState({ s: n }, ''); show(n, true); }
  f.addEventListener('change', function (e) {
    er.textContent = '';
    if (e.target.name === 'g') {
      var t = f.querySelector('input[name=t]:checked');
      if (t && D.shops[t.value][0] !== e.target.value) t.checked = false;
      for (var k in D.shops) if (D.shops[k][0] === e.target.value) { bg(k); break; }
    }
    if (e.target.name === 't') bg(e.target.value);
  });
  f.addEventListener('input', function () { er.textContent = ''; });
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    if (at > 3) return;
    if (!ready(at + 1)) { er.textContent = at < 3 ? D.e1 : biz() ? D.et : D.e3; if (at === 3) (biz() ? f.tel : f.b).focus(); return; }
    if (at === 3) lead();
    go(at + 1);
  });
  // The demo asks everybody for the same form: these answers are handed over, so nothing is asked twice and the shop of the chosen trade opens.
  function open(v) {
    var o = document.createElement('form');
    o.method = 'POST'; o.action = 'https://demo.pointofsales.fr/demo/' + val('t'); o.hidden = true;
    for (var k in v) { var i = document.createElement('input'); i.type = 'hidden'; i.name = k; i.value = v[k]; o.appendChild(i); }
    document.body.appendChild(o); o.submit(); o.remove();
  }
  document.getElementById('op').addEventListener('click', function (e) {
    e.preventDefault();
    open({ name: biz(), phone: f.tel.value.trim(), locations: f.n.value, lang: root.lang, via: got && got === sent ? 'site' : 'demo' }); // not received by the CRM: the demo sends it
  });
  // « Passer cette étape » (2026-12-30): straight to the sample shop, nothing saved and nothing sent to the CRM
  sk.addEventListener('click', function () { if (val('t')) open({ passer: '1' }); });
  bk.addEventListener('click', function () { go(at === 4 ? 1 : at - 1); });
  window.addEventListener('popstate', function (e) { var n = (e.state && e.state.s) || 1; while (!ready(n)) n--; show(n, true); });
  var q = new URLSearchParams(location.search).get('metye'), first = 1;
  if (q && Object.prototype.hasOwnProperty.call(D.shops, q)) {
    f.querySelector('input[name=g][value=' + D.shops[q][0] + ']').checked = true;
    f.querySelector('input[name=t][value=' + q + ']').checked = true;
    bg(q); first = 3;
  }
  history.replaceState({ s: first }, '');
  show(first, false);
})();

// Someone who came from a Facebook ad (?fbclid=…): remembered 90 days in Meta's own cookie, shared with app.pointofsales.fr,
// so a sign-up there can be linked to the ad. Nothing is sent from here. (2026-12-30)
(function(){
  try{
    // The ad itself (?utm_campaign=…): same 90 days, same reader. The last ad clicked wins.
    var p=new URLSearchParams(location.search),k=['utm_source','utm_medium','utm_campaign','utm_content','utm_term'],u=[];
    k.forEach(function(n){var v=(p.get(n)||'').replace(/[\u0000-\u001f\u007f]+/g,' ').trim().slice(0,150); if(v)u.push(n+'='+encodeURIComponent(v));});
    var ours=/(^|\.)pointofsales\.fr$/.test(location.hostname),tail='; path=/; max-age=7776000; samesite=lax'+(ours?'; domain=.pointofsales.fr':'')+(location.protocol==='https:'?'; secure':'');
    if(u.length)document.cookie='bpro_ad='+encodeURIComponent(u.join('&'))+tail;
    var id=new URLSearchParams(location.search).get('fbclid'); if(!id||!/^[A-Za-z0-9_.-]{5,500}$/.test(id))return;
    var had=(document.cookie.match(/(?:^|; )_fbc=([^;]*)/)||[])[1]||''; if(had.slice(-id.length-1)==='.'+id)return;
    document.cookie='_fbc=fb.1.'+Date.now()+'.'+id+tail;
  }catch(e){}
})();
