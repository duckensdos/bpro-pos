// POST /api/demo-lead/ : answers of the demo page -> prospect + opportunity in the CRM of Brullend Solutions (BPRO POS).
// The CRM link is a secret: it lives only in the Vercel setting BPRO_CRM_WEBHOOK, never in this repository or in the page.
const { TR, HOSTS } = { TR: /^[a-z]{3,20}$/, HOSTS: ['www.pointofsales.fr', 'pointofsales.fr'] };
const clean = (v, n) => String(v == null ? '' : v).replace(/[\u0000-\u001f\u007f]+/g, ' ').trim().slice(0, n);

module.exports = async function (req, res) {
  res.setHeader('Cache-Control', 'no-store');
  const end = (code, ok) => res.status(code).json({ ok });
  if (req.method !== 'POST') return end(405, false);
  let host = '';
  try { host = new URL(req.headers.origin).host; } catch (e) { /* no origin: refused below */ }
  if (!HOSTS.includes(host) && host !== process.env.VERCEL_URL) return end(403, false);
  let b;
  try { b = typeof req.body === 'string' ? JSON.parse(req.body) : req.body; } catch (e) { return end(400, false); }
  if (!b || typeof b !== 'object') return end(400, false);
  if (b.site) return end(200, true); // hidden field filled: a robot
  const name = clean(b.name, 60), phone = clean(b.phone, 25), digits = phone.replace(/\D/g, '');
  const trade = clean(b.trade, 60), key = clean(b.key, 20), locations = clean(b.locations, 10), lang = clean(b.lang, 2);
  if (!name || digits.length < 8 || digits.length > 15 || !TR.test(key)) return end(422, false);
  const campaign = clean(b.utm_campaign, 150), content = clean(b.utm_content, 150), at = clean(b.at, 40);
  const ref = /^[a-z0-9]{8,40}$/i.test(b.ref) ? String(b.ref) : require('crypto').randomUUID();
  const url = process.env.BPRO_CRM_WEBHOOK || '';
  if (!/^https:\/\/app\.pointofsales\.fr\/crm\/webhook\/in\/[A-Za-z0-9]{40,64}$/.test(url)) return end(503, false);
  try {
    const r = await fetch(url, {
      method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, signal: AbortSignal.timeout(8000),
      body: JSON.stringify({ name, phone, title: `Démo ${trade} : ${name}`, source: 'Page démo pointofsales.fr',
        notes: `Métier : ${trade}${locations ? `\nPoints de vente : ${locations}` : ''}\nLangue de la page : ${lang}\nDémo ouverte : https://demo.pointofsales.fr/demo/${key}${campaign ? `\nCampagne : ${campaign}` : ''}${content ? `\nAnnonce : ${content}` : ''}`,
        demo: { ref, at, trade, utm_campaign: campaign, utm_content: content } }), // list in Superadmin > Contacts démo
    });
    if (!r.ok) console.error('CRM answered', r.status);
    return end(r.ok ? 200 : 502, r.ok);
  } catch (e) { console.error('CRM not reached:', e.name); return end(502, false); }
};
