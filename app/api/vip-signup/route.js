// 3.4 — Bridge to the live WordPress Gravity Forms REST API so signups keep
// flowing into the existing ActiveCampaign automation. Keeps the GF key
// server-side. INERT until the env vars below are set in Vercel:
//   GF_API_BASE      e.g. https://dukesseafood.com/wp-json/gf/v2
//   GF_VIP_FORM_ID   the live VIP signup form's numeric ID
//   GF_CONSUMER_KEY / GF_CONSUMER_SECRET  (GF Settings -> REST API)
// Field-ID mapping (input_N) must match the live form — pull from the GF admin.

import { FORM_LOCATIONS, isEmail } from '@/lib/forms';
import { guardForm, text } from '@/lib/formGuard';

const LOCATIONS = FORM_LOCATIONS.map(([, value]) => value);
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export async function POST(request) {
  const { body, response } = await guardForm(request);
  if (response) return response;

  const base = process.env.GF_API_BASE;
  const formId = process.env.GF_VIP_FORM_ID;
  const key = process.env.GF_CONSUMER_KEY;
  const secret = process.env.GF_CONSUMER_SECRET;

  if (!base || !formId || !key || !secret) {
    return Response.json(
      { ok: false, error: 'forms_not_configured' },
      { status: 503 }
    );
  }

  const first = text(body.first, 60);
  const email = text(body.email, 254);
  const month = text(body.month, 9);
  const day = text(body.day, 2);
  const loc = text(body.loc, 40);
  const optionalOk =
    (month === '' || MONTHS.includes(month)) &&
    (day === '' || /^([1-9]|[12]\d|3[01])$/.test(day)) &&
    (loc === '' || LOCATIONS.includes(loc));
  if (!first || !email || !isEmail(email) || !optionalOk) {
    return Response.json({ ok: false, error: 'invalid_input' }, { status: 422 });
  }

  // TODO: confirm these input_N IDs against the live VIP form in GF admin.
  // Birth year isn't collected (nobody needs it to send a birthday entree), so
  // input_5 is left out. If the live form requires it, make it optional there.
  const payload = {
    input_1: first,
    input_2: email,
    input_3: month,
    input_4: day,
    input_6: loc,
  };

  const auth = Buffer.from(`${key}:${secret}`).toString('base64');
  try {
    const res = await fetch(`${base}/forms/${formId}/submissions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Basic ${auth}`,
      },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      return Response.json({ ok: false, error: 'gf_rejected' }, { status: 502 });
    }
    return Response.json({ ok: true });
  } catch {
    return Response.json({ ok: false, error: 'gf_unreachable' }, { status: 502 });
  }
}
