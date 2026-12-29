// Sent with every response. No page can be shown inside another site's frame, so
// nobody can lay a fake button over ours. This isn't a full content policy: one that
// lists allowed scripts has to wait until the tag container is settled.
const SECURITY_HEADERS = [
  { key: 'Content-Security-Policy', value: "frame-ancestors 'none'; base-uri 'self'; object-src 'none'" },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  // 2.1 — Every indexed WordPress URL ends in '/'. Match that so cutover URLs
  // don't each eat a 308 redirect hop.
  trailingSlash: true,

  // Don't announce the framework in every response.
  poweredByHeader: false,

  // Any address other than dukesseafood.com stays out of search, including the
  // public vercel.app copy of the production build. It goes by the address, so
  // the real domain is indexable the moment it points here. app/robots.js
  // follows the same rule.
  async headers() {
    return [
      { source: '/:path*', headers: SECURITY_HEADERS },
      {
        source: '/:path*',
        missing: [{ type: 'host', value: '(www\\.)?dukesseafood\\.com' }],
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
    ];
  },

  // 2.5 — Blog/recipes content paths. UNCOMMENT once WordPress is moved to
  // wp.dukesseafood.com (SiteGround) and subdomain SSL is confirmed. Until then,
  // /blog and /recipes still resolve on the current WP apex; do NOT enable these
  // rewrites before the subdomain exists or the paths will 502.
  // This is a JM/JT decision (Phase 2.5 A vs B) — see handoff doc.
  //
  // async rewrites() {
  //   return [
  //     { source: '/blog/:path*', destination: 'https://wp.dukesseafood.com/blog/:path*' },
  //     { source: '/recipes/:path*', destination: 'https://wp.dukesseafood.com/recipes/:path*' },
  //     { source: '/wp-content/:path*', destination: 'https://wp.dukesseafood.com/wp-content/:path*' },
  //   ];
  // },

  // 2.6 — 301s live here once the redirect map (migration/redirect-map.csv) is
  // finalized from the Redirection-plugin export + Screaming Frog crawl.
  // async redirects() {
  //   return [
  //     // { source: '/menus-dukes/', destination: '/menus/', permanent: true },
  //   ];
  // },
};

export default nextConfig;
