import Link from 'next/link';
import { Arrow } from '@/components/icons';

export const metadata = {
  title: 'Page not found — Duke\u2019s Seafood',
  description: 'The page you were looking for isn\u2019t here. Find Duke\u2019s menus, locations, and reservations.',
};

export default function NotFound() {
  return (
    <div className="page-simple">
      <section className="hero hero-text">
        <div className="shell">
          <div>
            <h1 className="h-display">This page isn&apos;t on the <em>menu</em></h1>
            <p className="lede">We rebuilt the site, and this link may have gone overboard. The chowder, happily, is right where it&apos;s always been.</p>
            <div className="hero-ctas">
              <Link href="/menus/" prefetch={false} className="btn btn-primary btn-lg">See the menus <Arrow /></Link>
              <Link href="/locations/" prefetch={false} className="btn btn-ghost btn-lg">Find a restaurant</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
