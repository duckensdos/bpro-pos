/* /demo/ : 3 questions, then the sample shop of the visitor's trade. Nothing is stored or sent by this page.
   Link for an ad: /demo/?metye=restaurant opens the last question with the trade already chosen. */
(function () {
  var D = window.DEMO, f = document.getElementById('f'), root = document.documentElement;
  var secs = f.querySelectorAll('[data-s]'), dots = f.querySelector('.dots'), er = document.getElementById('er');
  var nx = document.getElementById('nx'), bk = document.getElementById('bk'), imgs = document.querySelectorAll('.bg img'), at = 1, cur = 0, shown = 'boutique';
  function val(n) { var e = f.querySelector('input[name=' + n + ']:checked'); return e ? e.value : ''; }
  function biz() { return f.b.value.trim(); }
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
    bk.hidden = n === 1; bk.textContent = n === 4 ? bk.dataset.again : bk.dataset.back;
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
  function ready(n) { return n < 2 || (val('g') && (n < 3 || (val('t') && (n < 4 || biz())))); }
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
  f.b.addEventListener('input', function () { er.textContent = ''; });
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    if (at > 3) return;
    if (!ready(at + 1)) { er.textContent = at === 3 ? D.e3 : D.e1; if (at === 3) f.b.focus(); return; }
    go(at + 1);
  });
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
