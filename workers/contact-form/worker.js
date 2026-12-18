/**
 * Modulo contatti di veronicatresoldi.it → email tramite Resend.
 *
 * Il sito è statico (GitHub Pages) e non può custodire la chiave segreta di Resend:
 * questa piccola funzione (Cloudflare Worker) riceve i dati del modulo e invia l'email.
 *
 * Impostazioni (dashboard Cloudflare → Worker → Settings → Variables and Secrets):
 *   RESEND_API_KEY  (Secret)  chiave API di Resend, MAI nel repository
 *   TO_EMAIL        (Text)    casella che riceve i messaggi
 *   FROM_EMAIL      (Text)    mittente su dominio verificato in Resend,
 *                             es. "Sito Veronica Tresoldi <modulo@veronicatresoldi.it>"
 *   ALLOWED_ORIGIN  (Text)    https://veronicatresoldi.it
 */

const SERVICES = {
  valutazione: 'Valutazione neuropsicomotoria',
  trattamento: 'Trattamento neuropsicomotorio',
  supporto: 'Supporto genitoriale / Parent Coaching',
  altro: 'Altro',
};

const escapeHtml = (value) =>
  String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// Niente a capo nei campi che finiscono nelle intestazioni dell'email
const oneLine = (value, max) => String(value ?? '').replace(/[\r\n]+/g, ' ').trim().slice(0, max);

export default {
  async fetch(request, env) {
    const allowedOrigin = env.ALLOWED_ORIGIN || 'https://veronicatresoldi.it';
    const cors = {
      'Access-Control-Allow-Origin': allowedOrigin,
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Access-Control-Max-Age': '86400',
      Vary: 'Origin',
    };
    const reply = (status, body) =>
      new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } });

    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    if (request.method !== 'POST') return reply(405, { ok: false, error: 'Metodo non consentito' });
    if (request.headers.get('Origin') !== allowedOrigin) return reply(403, { ok: false, error: 'Origine non consentita' });

    let data;
    try {
      const raw = await request.text();
      if (raw.length > 20000) return reply(413, { ok: false, error: 'Messaggio troppo lungo' });
      data = JSON.parse(raw);
    } catch {
      return reply(400, { ok: false, error: 'Dati non validi' });
    }

    // Campo trappola compilato: è un bot. Rispondiamo "ok" senza inviare nulla.
    if (data.website) return reply(200, { ok: true });

    const name = oneLine(data.name, 100);
    const email = oneLine(data.email, 200);
    const phone = oneLine(data.phone, 40);
    const service = SERVICES[data.service] || SERVICES.altro;
    const message = String(data.message ?? '').trim().slice(0, 5000);

    if (!name || !message || !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email)) {
      return reply(400, { ok: false, error: 'Compila nome, email e messaggio' });
    }
    if (!data.privacy_consent) return reply(400, { ok: false, error: 'Serve il consenso privacy' });

    const rows = [
      ['Nome', name],
      ['Email', email],
      ['Telefono', phone || 'non indicato'],
      ['Servizio', service],
    ];
    const html =
      '<h2 style="font-family:sans-serif">Nuovo messaggio dal sito</h2>' +
      '<table style="font-family:sans-serif;border-collapse:collapse">' +
      rows.map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0"><strong>${k}</strong></td><td>${escapeHtml(v)}</td></tr>`).join('') +
      '</table>' +
      `<p style="font-family:sans-serif;white-space:pre-wrap">${escapeHtml(message)}</p>` +
      '<p style="font-family:sans-serif;color:#666;font-size:12px">Rispondi a questa email per scrivere direttamente alla persona.</p>';
    const text = rows.map(([k, v]) => `${k}: ${v}`).join('\n') + `\n\n${message}`;

    const resend = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: env.FROM_EMAIL,
        to: [env.TO_EMAIL],
        reply_to: email,
        subject: `Nuovo messaggio dal sito: ${name} (${service})`,
        html,
        text,
      }),
    });

    if (!resend.ok) {
      console.error('Resend ha risposto', resend.status, await resend.text());
      return reply(502, { ok: false, error: 'Invio non riuscito' });
    }
    return reply(200, { ok: true });
  },
};
