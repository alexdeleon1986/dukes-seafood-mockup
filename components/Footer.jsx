import Link from 'next/link';
import Image from 'next/image';
import { getMenuHub } from '@/lib/menus';
import { LOCATION_LIST } from '@/lib/locations';
import { HEAD_OFFICE, WP } from '@/lib/site';

export default async function Footer() {
  const menuHub = await getMenuHub();
  return (
    <footer className="footer">
      <div className="check-band check-arc" aria-hidden="true" />
      <div className="shell">
        <div className="footer-grid">
          <div className="footer-brand">
            <Image src="/images/dukes-logo.png" alt="Duke's Seafood" width={200} height={69} />
            <p>Six family-owned restaurants across Western Washington, serving wild Pacific seafood since 1977.</p>
            <p>
              <a href={`tel:${HEAD_OFFICE.phoneHref}`}>{HEAD_OFFICE.phone}</a>
              <a href={WP.contact}>Contact us</a>
            </p>
            <p>
              <a href="https://www.instagram.com/dukesseafood/">Instagram</a>
              <a href="https://www.facebook.com/DukesSeafood/">Facebook</a>
            </p>
          </div>

          <div className="footer-locations">
            <h2>Restaurants</h2>
            <ul>
              {LOCATION_LIST.map((l) => (
                <li key={l.slug}>
                  <Link href={`/locations/${l.slug}/`} prefetch={false}>{l.name}</Link>
                  <a href={`tel:${l.phoneHref}`} aria-label={`Call ${l.name}, ${l.phone}`}>{l.phone}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2>Menus</h2>
            <ul>
              {menuHub.map((m) => (
                <li key={m.slug}><Link href={`/menus/${m.slug}/`} prefetch={false}>{m.name}</Link></li>
              ))}
              <li><Link href="/nutritional-information/" prefetch={false}>Nutrition</Link></li>
            </ul>
          </div>

          <div>
            <h2>More from Duke&apos;s</h2>
            <ul>
              <li><Link href="/group-dining/" prefetch={false}>Private dining</Link></li>
              <li><Link href="/gift-cards/" prefetch={false}>Gift cards</Link></li>
              <li><Link href="/frozen-chowders/" prefetch={false}>Frozen chowders</Link></li>
              <li><Link href="/dukes-vip/" prefetch={false}>VIP Email Club</Link></li>
              <li><a href={WP.recipes}>Recipes</a></li>
              <li><a href={WP.blog}>Blog</a></li>
              <li><Link href="/employment/" prefetch={false}>Careers</Link></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Duke&apos;s Seafood</span>
          <ul>
            <li><a href={WP.privacy}>Privacy</a></li>
            <li><a href={WP.accessibility}>Accessibility</a></li>
            <li><a href={WP.terms}>Terms</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
