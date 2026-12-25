// Shared by the newsletter, VIP sign-up and VIP check-in forms.

// Set NEXT_PUBLIC_FORMS_ENABLED=true in Vercel once the Gravity Forms bridge
// (app/api/vip-*) has its credentials. Until then the forms send nothing, say
// so, and point to the same form on the current Duke's site.
export const FORMS_ENABLED = process.env.NEXT_PUBLIC_FORMS_ENABLED === 'true';

export const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

// The site's names, paired with the values the live Gravity Forms expect.
export const FORM_LOCATIONS = [
  ['South Lake Union', 'Lake Union'],
  ['Bellevue', 'Bellevue'],
  ['Green Lake', 'Green Lake'],
  ['Tacoma Waterfront', 'Tacoma Ruston Way'],
  ['Southcenter', 'Southcenter'],
  ['Kent Station', 'Kent'],
];

// Resolves to true only when the server says the entry was accepted.
export async function submitForm(path, values) {
  const res = await fetch(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(values),
  });
  const data = await res.json().catch(() => ({}));
  return res.ok && data.ok === true;
}
