import { headers } from 'next/headers';

const LIVE_HOST = /^(www\.)?dukesseafood\.com$/i;

// Only dukesseafood.com lets search engines in. The same build also answers at
// a public vercel.app address, so this looks at the address being asked for
// instead of the environment. Nothing has to be switched on launch day.
export default async function robots() {
  const host = ((await headers()).get('host') || '').split(':')[0];
  if (process.env.VERCEL_ENV !== 'production' || !LIVE_HOST.test(host)) {
    return { rules: [{ userAgent: '*', disallow: '/' }] };
  }
  return {
    rules: [{ userAgent: '*', allow: '/' }],
    sitemap: 'https://dukesseafood.com/sitemap.xml',
    host: 'https://dukesseafood.com',
  };
}
