// Visitor alert endpoint. Secrets are read only from server environment variables:
// TELEGRAM_BOT_TOKEN + TELEGRAM_CHAT_ID, or VISITOR_WEBHOOK_URL.
// If neither is configured, returns 501 so the frontend shows email/X fallback.
const hits = new Map();

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'method not allowed' });
  const ip = String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || 'unknown').split(',')[0].trim();
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  if (recent.length >= 5) return res.status(429).json({ ok: false, error: 'rate limited' });
  recent.push(now);
  hits.set(ip, recent);

  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch { body = {}; }
  }
  body = body || {};
  if (body.website) return res.status(200).json({ ok: true }); // honeypot: silently accept bots
  const visitor = String(body.visitor || '').trim().slice(0, 120);
  if (!visitor) return res.status(400).json({ ok: false, error: 'visitor required' });
  const page = String(body.page || '/').slice(0, 200);
  const referrer = String(body.referrer || '').slice(0, 300);
  const text = `Portfolio visitor: ${visitor}\nPage: ${page}\nReferrer: ${referrer || 'direct'}\nTime: ${new Date().toISOString()}`;

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  const webhook = process.env.VISITOR_WEBHOOK_URL;
  try {
    if (token && chatId) {
      const r = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ chat_id: chatId, text }),
      });
      if (!r.ok) throw new Error('telegram failed');
      return res.status(200).json({ ok: true });
    }
    if (webhook) {
      const r = await fetch(webhook, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ visitor, page, referrer, text }),
      });
      if (!r.ok) throw new Error('webhook failed');
      return res.status(200).json({ ok: true });
    }
  } catch {
    return res.status(502).json({ ok: false, error: 'alert failed' });
  }
  return res.status(501).json({ ok: false, error: 'alert not configured' });
}
