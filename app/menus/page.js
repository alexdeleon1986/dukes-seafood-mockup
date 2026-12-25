import Image from 'next/image';
import Link from 'next/link';
import { getMenuHub } from '@/lib/menus';
import { ORDER_URL } from '@/lib/site';
import ReserveModal from '@/components/ReserveModal';
import { Arrow } from '@/components/icons';

export const metadata = {
  title: "Menus — Duke's Seafood",
  description: "Lunch, dinner, happy hour, drinks, gluten-free, kids, and dessert menus at Duke's Seafood. Sustainable seafood, grass-fed beef, and award-winning chowder.",
  alternates: { canonical: '/menus/' },
};

export default async function MenusHub() {
  const hub = await getMenuHub();
  return (
    <div className="page-menus">
      <section className="menus-hub">
        <div className="shell">
          <div>
            <h1 className="h-display">Menus &amp; <em>specials</em></h1>
            <div className="menus-list">
              {hub.map((m) => (
                <Link key={m.slug} href={`/menus/${m.slug}/`} prefetch={false}>
                  <span>
                    <span className="name">{m.name}</span>
                    {m.blurb && <span className="blurb">{m.blurb}</span>}
                  </span>
                  <Arrow />
                </Link>
              ))}
            </div>
            <div className="hero-ctas">
              <ReserveModal triggerClassName="btn btn-primary btn-lg" triggerLabel="Reserve a table" />
              <a href={ORDER_URL} className="btn btn-ghost btn-lg">Order online</a>
            </div>
            <p className="menus-note">Prices may vary by location.</p>
          </div>
          <div className="photo">
            <Image src="/images/menu-table-spread.jpg" alt="A table of Duke's dishes from above, with fish tacos, salad, skewers and cocktails" fill sizes="(max-width: 880px) 100vw, 45vw" fetchPriority="high" />
          </div>
        </div>
      </section>
    </div>
  );
}
