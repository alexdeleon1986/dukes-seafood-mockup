// Reads menu content from a Google Sheet so the office can update menus
// without touching code. Mirrors the service-account pattern used for the
// Tripleseat -> Sheets pipeline.
//
// One tab per menu. Tab name is the menu slug (e.g. "dinner-menu").
// Row 1 is a header row. Expected columns (header names, any order):
//   section | item | description | price | gf | active | sort | veg
//
// - section: the group heading the item sits under (e.g. "Champion Chowder")
// - item: dish name. A row with a section and a description but NO item is the
//   small line printed under that section's heading.
// - description: dish description (optional)
// - price: "24.90", "3 OFF" or "Market". For more than one size, name each one
//   and separate them with "|": "Small bowl 16.90 | Large bowl 21.90". Dollar signs
//   can stay in the sheet, but the site never prints them (lib/price.js).
// - gf: TRUE/FALSE/x/yes -> marks the item gluten free. Only when Duke's does.
// - active: FALSE hides the row without deleting it (blank = active)
// - sort: optional number to order items within a section
// - veg: TRUE marks the item vegetarian. Only when Duke's does.
//
// A "_menus" tab drives the hub list and per-menu intro text:
//   slug | name | blurb | note | hidden
//
// A "_notices" tab drives the line at the top of every page:
//   type | message | link_text | link_url | start | end | active
// - type: "hours" for holiday hours (shown first, and on location pages) or "promo"
// - start, end: dates, both included. A notice needs an end date to show at all,
//   so an old offer can't stay up by accident.
//
// Tabs whose names start with "_" or "#" are never treated as menus.
//
// Env vars (set in Vercel, same service account as the dashboard):
//   GOOGLE_SERVICE_ACCOUNT_EMAIL
//   GOOGLE_PRIVATE_KEY            (with literal \n escaped, unescaped below)
//   MENU_SHEET_ID                 (the spreadsheet ID)

const SHEET_ID = process.env.MENU_SHEET_ID;
const SA_EMAIL = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
const SA_KEY = (process.env.GOOGLE_PRIVATE_KEY || '').replace(/\\n/g, '\n');

const SHEETS_BASE = 'https://sheets.googleapis.com/v4/spreadsheets';
const TOKEN_URL = 'https://oauth2.googleapis.com/token';
const SCOPE = 'https://www.googleapis.com/auth/spreadsheets.readonly';

// --- service-account JWT -> access token (no googleapis dep, uses Web Crypto) ---

function b64url(input) {
  const bytes = typeof input === 'string' ? new TextEncoder().encode(input) : new Uint8Array(input);
  let bin = '';
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function pemToArrayBuffer(pem) {
  const body = pem
    .replace(/-----BEGIN PRIVATE KEY-----/, '')
    .replace(/-----END PRIVATE KEY-----/, '')
    .replace(/\s+/g, '');
  const bin = atob(body);
  const buf = new ArrayBuffer(bin.length);
  const view = new Uint8Array(buf);
  for (let i = 0; i < bin.length; i++) view[i] = bin.charCodeAt(i);
  return buf;
}

let cachedToken = null; // { token, exp }

async function getAccessToken() {
  if (cachedToken && cachedToken.exp - 60 > Math.floor(Date.now() / 1000)) {
    return cachedToken.token;
  }
  const now = Math.floor(Date.now() / 1000);
  const header = { alg: 'RS256', typ: 'JWT' };
  const claim = {
    iss: SA_EMAIL,
    scope: SCOPE,
    aud: TOKEN_URL,
    iat: now,
    exp: now + 3600,
  };
  const unsigned = `${b64url(JSON.stringify(header))}.${b64url(JSON.stringify(claim))}`;
  const key = await crypto.subtle.importKey(
    'pkcs8',
    pemToArrayBuffer(SA_KEY),
    { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sig = await crypto.subtle.sign(
    'RSASSA-PKCS1-v1_5',
    key,
    new TextEncoder().encode(unsigned)
  );
  const jwt = `${unsigned}.${b64url(sig)}`;

  const res = await fetch(TOKEN_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: jwt,
    }),
  });
  if (!res.ok) throw new Error(`token ${res.status}: ${await res.text()}`);
  const json = await res.json();
  cachedToken = { token: json.access_token, exp: now + (json.expires_in || 3600) };
  return cachedToken.token;
}

// --- sheet reads ---

// Every tab in one request. Tab names come from listTabs, so they all exist.
async function getTabs(titles, token) {
  const ranges = titles.map((t) => `ranges=${encodeURIComponent(`'${t.replace(/'/g, "''")}'!A:Z`)}`);
  const url = `${SHEETS_BASE}/${SHEET_ID}/values:batchGet?majorDimension=ROWS&${ranges.join('&')}`;
  const res = await fetch(url, { headers: { Authorization: `Bearer ${token}` } });
  if (!res.ok) throw new Error(`sheet ${res.status}: ${await res.text()}`);
  const json = await res.json();
  return new Map(titles.map((t, i) => [t, json.valueRanges?.[i]?.values || []]));
}

async function listTabs(token) {
  const url = `${SHEETS_BASE}/${SHEET_ID}?fields=sheets.properties.title`;
  const res = await fetch(url, { headers: { Authorization: `Bearer ${token}` } });
  if (!res.ok) throw new Error(`meta ${res.status}: ${await res.text()}`);
  const json = await res.json();
  return (json.sheets || []).map((s) => s.properties.title);
}

// --- parsing ---

const truthy = (v) => /^(true|x|yes|y|1|gf)$/i.test(String(v || '').trim());

function headerIndex(headerRow) {
  const idx = {};
  headerRow.forEach((h, i) => {
    idx[String(h || '').trim().toLowerCase()] = i;
  });
  return idx;
}

function rowsToGroups(rows) {
  if (!rows || rows.length < 2) return [];
  const idx = headerIndex(rows[0]);
  const col = (name) => idx[name];
  const get = (row, name) => {
    const i = col(name);
    return i == null ? '' : String(row[i] ?? '').trim();
  };

  const groupOrder = [];
  const groupMap = new Map();
  const notes = new Map();

  rows.slice(1).forEach((row) => {
    if (!row || row.every((c) => String(c || '').trim() === '')) return;
    const active = get(row, 'active');
    if (active !== '' && !truthy(active)) return; // explicitly inactive

    const section = get(row, 'section') || 'Menu';
    const name = get(row, 'item');
    const desc = get(row, 'description') || get(row, 'desc');
    if (!name) {
      if (get(row, 'section') && desc) notes.set(section, desc);
      return;
    }

    if (!groupMap.has(section)) {
      groupMap.set(section, []);
      groupOrder.push(section);
    }
    groupMap.get(section).push({
      name,
      price: get(row, 'price'),
      desc,
      gf: truthy(get(row, 'gf')),
      veg: truthy(get(row, 'veg')),
      sort: Number(get(row, 'sort')) || 0,
    });
  });

  return groupOrder.map((title) => ({
    title,
    note: notes.get(title) || '',
    items: groupMap
      .get(title)
      .sort((a, b) => a.sort - b.sort)
      .map(({ sort, ...rest }) => rest),
  }));
}

// '2026-12-30' or '12/30/2026' (how Sheets shows a typed date) -> '2026-12-30'
function toYmd(v) {
  const iso = v.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
  const us = v.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  const [y, m, d] = iso ? iso.slice(1) : us ? [us[3], us[1], us[2]] : [];
  return y ? `${y}-${m.padStart(2, '0')}-${d.padStart(2, '0')}` : '';
}

function rowsToNotices(rows) {
  if (!rows || rows.length < 2) return [];
  const idx = headerIndex(rows[0]);
  const g = (row, n) => (idx[n] == null ? '' : String(row[idx[n]] ?? '').trim());
  return rows.slice(1).flatMap((row) => {
    const active = g(row, 'active');
    const message = g(row, 'message');
    const end = toYmd(g(row, 'end'));
    if (!message || !end || (active !== '' && !truthy(active))) return [];
    const url = g(row, 'link_url');
    return [{
      type: g(row, 'type').toLowerCase() === 'hours' ? 'hours' : 'promo',
      message,
      // Only real web addresses and pages on this site become links.
      link: /^(https:\/\/|\/)/.test(url) ? { text: g(row, 'link_text') || 'See details', url } : null,
      start: toYmd(g(row, 'start')),
      end,
    }];
  });
}

// --- public API ---

export function sheetConfigured() {
  return Boolean(SHEET_ID && SA_EMAIL && SA_KEY);
}

// Returns { hub: [...], menus: { slug: {...} }, notices: [...] } from the sheet,
// or null on any failure so callers can fall back to the static file.
export async function fetchMenusFromSheet() {
  if (!sheetConfigured()) return null;
  try {
    const token = await getAccessToken();

    const titles = (await listTabs(token)).filter((t) => t && !t.startsWith('#'));
    const tabs = await getTabs(titles, token);

    // Hub / metadata tab
    const metaRows = tabs.get('_menus');
    const metaBySlug = {};
    let hub = [];
    if (metaRows && metaRows.length > 1) {
      const idx = headerIndex(metaRows[0]);
      const g = (row, n) => (idx[n] == null ? '' : String(row[idx[n]] ?? '').trim());
      metaRows.slice(1).forEach((row) => {
        const slug = g(row, 'slug');
        if (!slug) return;
        const hidden = truthy(g(row, 'hidden'));
        const entry = { slug, name: g(row, 'name') || slug, blurb: g(row, 'blurb'), note: g(row, 'note') };
        metaBySlug[slug] = entry;
        if (!hidden) hub.push({ slug, name: entry.name, blurb: entry.blurb });
      });
    }

    // Each remaining tab is a menu, named with its slug
    const menus = {};
    for (const [slug, rows] of tabs) {
      if (slug.startsWith('_')) continue;
      const groups = rowsToGroups(rows);
      if (!groups.length) continue;
      const meta = metaBySlug[slug] || {};
      menus[slug] = {
        name: meta.name || slug,
        note: meta.note || '',
        groups,
      };
    }

    if (!Object.keys(menus).length) return null;
    if (!hub.length) {
      hub = Object.keys(menus).map((slug) => ({
        slug,
        name: menus[slug].name,
        blurb: metaBySlug[slug]?.blurb || '',
      }));
    }
    return { hub, menus, notices: rowsToNotices(tabs.get('_notices')) };
  } catch (err) {
    console.error('[menuSheet] falling back to static menus:', err.message);
    return null;
  }
}
