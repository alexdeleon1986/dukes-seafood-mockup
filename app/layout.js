import { Newsreader, Geist, JetBrains_Mono } from 'next/font/google';
import Script from 'next/script';
import './globals.css';
import './edge-options.css';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import SiteNotices from '@/components/SiteNotices';
import EdgeSwitch from '@/components/EdgeSwitch';
import { getNotices } from '@/lib/menus';
import { pacificNow } from '@/lib/hours';
import { jsonLd } from '@/lib/site';

// Every page re-reads the sheet at most once an hour, because the header line
// (promo, holiday hours) and the footer's menu list come from it.
export const revalidate = 3600;

const serif = Newsreader({ subsets: ['latin'], weight: ['400','500'], style: ['normal','italic'], variable: '--font-serif', display: 'swap' });
const sans = Geist({ subsets: ['latin'], weight: ['400','500'], variable: '--font-sans', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], weight: '400', variable: '--font-mono', display: 'swap' });

export const viewport = { themeColor: '#f2ebdf' };

export function generateMetadata() {
  // Keeps Vercel preview deploys out of the index. The production build is also
  // served at a public vercel.app address, which next.config.mjs marks noindex.
  const isProd = process.env.VERCEL_ENV === 'production';
  return {
    metadataBase: new URL('https://dukesseafood.com'),
    title: {
      default: "Duke's Seafood — Wild Pacific Seafood Since 1977",
      // Page titles already carry the brand; a suffix here doubled it.
      template: '%s',
    },
    description: "Six family-owned restaurants across Western Washington serving sustainable wild Pacific seafood, grass-fed burgers, and award-winning chowder since 1977.",
    alternates: { canonical: '/' },
    openGraph: {
      siteName: "Duke's Seafood",
      type: 'website',
      url: '/',
      title: "Duke's Seafood — Wild Pacific Seafood Since 1977",
      description: "Sustainable wild Pacific seafood, grass-fed burgers, and award-winning chowder. Six family-owned restaurants across Western Washington since 1977.",
      images: ['/images/dukes-sign.jpg'],
    },
    twitter: { card: 'summary_large_image' },
    icons: {
      icon: [
        { url: '/favicon.ico', sizes: 'any' },
        { url: '/icon-32.png', type: 'image/png', sizes: '32x32' },
        { url: '/icon-192.png', type: 'image/png', sizes: '192x192' },
      ],
      apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
    },
    ...(isProd ? {} : { robots: { index: false, follow: false } }),
  };
}

export default async function RootLayout({ children }) {
  const notices = await getNotices();
  // GA4: set NEXT_PUBLIC_GA_ID (G-XXXXXXX) in Vercel env to enable. Inert until then.
  const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
  const orgLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': 'https://dukesseafood.com/#organization',
    name: "Duke's Seafood",
    url: 'https://dukesseafood.com',
    logo: 'https://dukesseafood.com/images/dukes-logo.png',
    image: 'https://dukesseafood.com/images/dukes-sign.jpg',
    description: "Family-owned Pacific Northwest seafood restaurants since 1977. Sustainable wild seafood, grass-fed burgers, and award-winning chowder across six Western Washington locations.",
    foundingDate: '1977',
    sameAs: [
      'https://www.instagram.com/dukesseafood/',
      'https://www.facebook.com/DukesSeafood/',
    ],
  };
  const siteLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': 'https://dukesseafood.com/#website',
    url: 'https://dukesseafood.com',
    name: "Duke's Seafood",
    publisher: { '@id': 'https://dukesseafood.com/#organization' },
  };
  return (
    <html lang="en" data-edge="1" suppressHydrationWarning className={`${serif.variable} ${sans.variable} ${mono.variable}`}>
      <body>
        {GA_ID && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}');`}
            </Script>
          </>
        )}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(orgLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(siteLd) }} />
        <a href="#content" className="skip-link">Skip to content</a>
        <SiteNotices notices={notices} today={pacificNow().ymd} />
        <Nav />
        {/* Not "main": menu sections use their titles as ids, and Kids has a "Main". */}
        <main id="content" tabIndex={-1}>{children}</main>
        <Footer />
        <EdgeSwitch />
      </body>
    </html>
  );
}
