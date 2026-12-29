// Checks every form post passes before a route does anything with it. Server only.
//
// The limit below is counted in each server instance's memory, so it slows one
// sender down but isn't exact. Before the forms are switched on, add a rate limit
// rule for /api/ in the Vercel firewall too, which counts across all of them.

const MAX_BYTES = 2048;
const WINDOW_MS = 10 * 60 * 1000;
// Guests may check in from the same restaurant Wi-Fi, so leave room for a few tables.
const MAX_PER_WINDOW = 12;
const MAX_TRACKED = 5000;
const hits = new Map();

const refuse = (status, error, headers) => ({ response: Response.json({ ok: false, error }, { status, headers }) });

function sameSite(request) {
  const site = request.headers.get('sec-fetch-site');
  if (site && site !== 'same-origin') return false;
  try {
    return new URL(request.headers.get('origin')).host === request.headers.get('host');
  } catch {
    return false; // Browsers always send Origin with a POST. Most scripts don't.
  }
}

function tooMany(request, now = Date.now()) {
  // Vercel sets x-forwarded-for itself, so a sender can't fake it there.
  const ip = (request.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'unknown';
  const seen = hits.get(ip);
  if (!seen || now - seen.start >= WINDOW_MS) {
    if (hits.size >= MAX_TRACKED) {
      for (const [k, v] of hits) if (now - v.start >= WINDOW_MS) hits.delete(k);
      if (hits.size >= MAX_TRACKED) hits.delete(hits.keys().next().value);
    }
    hits.set(ip, { start: now, count: 1 });
    return false;
  }
  seen.count += 1;
  return seen.count > MAX_PER_WINDOW;
}

// Resolves to { body } when the post looks fine, or { response } to send back.
export async function guardForm(request) {
  if (!sameSite(request)) return refuse(403, 'forbidden');
  if (tooMany(request)) return refuse(429, 'too_many_requests', { 'Retry-After': String(WINDOW_MS / 1000) });
  if (!(request.headers.get('content-type') || '').toLowerCase().startsWith('application/json')) return refuse(415, 'bad_request');
  if (Number(request.headers.get('content-length')) > MAX_BYTES) return refuse(413, 'too_large');

  let body;
  try {
    const text = await request.text();
    if (text.length > MAX_BYTES) return refuse(413, 'too_large');
    body = JSON.parse(text);
  } catch {
    return refuse(400, 'bad_request');
  }
  if (!body || typeof body !== 'object' || Array.isArray(body)) return refuse(400, 'bad_request');
  // The hidden field in components/Honeypot.jsx. People never see it, bots fill it in.
  if (body.hp) return refuse(400, 'bad_request');
  return { body };
}

// A trimmed string no longer than max, or null when the value isn't usable.
export function text(value, max) {
  if (value === undefined || value === null) return '';
  if (typeof value !== 'string') return null;
  const t = value.trim();
  return t.length <= max ? t : null;
}
