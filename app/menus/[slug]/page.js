import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getAllMenuSlugs, getMenu, getMenuHub } from '@/lib/menus';
import { parsePrice, priceOffers } from '@/lib/price';
import { jsonLd } from '@/lib/site';
import MenuJump from '@/components/MenuJump';
import ReserveModal from '@/components/ReserveModal';
import { Arrow } from '@/components/icons';

// Each menu's photo shows something from that menu. The gluten free page has
// none on purpose: the only candidates sit next to bread.
const MENU_IMAGES = {
  'lunch-dinner-menu': { src: '/images/menu-fish-and-chips.jpg', alt: "Duke's fish and chips with fries, slaw and dipping sauces" },
  'happy-hour-menu': { src: '/images/salmon-bites.jpg', alt: 'A bowl of fried salmon bites with two dipping sauces and a pink cocktail' },
  'drinks-menu': { src: '/images/bartender.jpg', alt: 'A bartender stirring a cocktail at the Bellevue bar', pos: '50% 20%' },
  'dessert-menu': { src: '/images/menu-dessert-pie.jpg', alt: 'A slice of layered chocolate and espresso ice cream pie with whipped cream' },
  'kids-menu': { src: '/images/menu-kids-plate.jpg', alt: 'Kids fish and chips plate with fries, slaw and dipping sauces' },
  'specials': { src: '/images/prawn-tagliatelle.jpg', alt: 'Tagliatelle with prawns, peas and shaved cheese in a blue-patterned bowl' },
};

export async function generateStaticParams() {
  const slugs = await getAllMenuSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const menu = await getMenu(slug);
  if (!menu) return {};
  return {
    title: `${menu.name} Menu \u2014 Duke's Seafood`,
    description: `${menu.name} at Duke's Seafood. ${menu.note}`.slice(0, 155),
    alternates: { canonical: `/menus/${slug}/` },
  };
}

// JSON-LD so menu updates also refresh the structured data Google and AI
// assistants read. Built from the same sheet data that renders the page.
function menuLd(menu) {
  const diet = (it) => [
    ...(it.gf ? ['https://schema.org/GlutenFreeDiet'] : []),
    ...(it.veg ? ['https://schema.org/VegetarianDiet'] : []),
  ];
  return {
    '@context': 'https://schema.org',
    '@type': 'Menu',
    name: `${menu.name} Menu`,
    hasMenuSection: menu.groups.map((g) => ({
      '@type': 'MenuSection',
      name: g.title,
      ...(g.note ? { description: g.note } : {}),
      hasMenuItem: g.items.map((it) => {
        const offers = priceOffers(it.price);
        return {
          '@type': 'MenuItem',
          name: it.name,
          ...(it.desc ? { description: it.desc } : {}),
          ...(offers ? { offers } : {}),
          ...(diet(it).length ? { suitableForDiet: diet(it) } : {}),
        };
      }),
    })),
  };
}

function Mark({ short, long }) {
  return (
    <span className="menu-mark">
      <span aria-hidden="true">{short}</span><span className="sr-only">, {long}</span>
    </span>
  );
}

function MenuItem({ item }) {
  const price = parsePrice(item.price);
  const one = price && (price.text || (price.sizes.length === 1 && [price.sizes[0].label, price.sizes[0].amount].filter(Boolean).join(' ')));
  return (
    <li className="menu-item">
      <h3>
        {item.name}
        {item.gf && <Mark short="GF" long="gluten free" />}
        {item.veg && <Mark short="V" long="vegetarian" />}
      </h3>
      {one && <span className="menu-price">{one}</span>}
      {item.desc && <p>{item.desc}</p>}
      {price && !one && (
        <ul className="menu-sizes">
          {price.sizes.map((s, i) => (
            <li key={i}>{s.label && <span>{s.label}</span>} <b>{s.amount}</b></li>
          ))}
        </ul>
      )}
    </li>
  );
}

const sectionId = (title) => title.toLowerCase().replace(/&/g, 'and').replace(/['\u2019]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export default async function MenuPage({ params }) {
  const { slug } = await params;
  const menu = await getMenu(slug);
  if (!menu) notFound();

  const hub = await getMenuHub();
  const others = hub.filter((m) => m.slug !== slug);
  const img = MENU_IMAGES[slug];
  const sections = menu.groups.map((g) => ({ id: sectionId(g.title), title: g.title }));
  const has = (key) => menu.groups.some((g) => g.items.some((it) => it[key]));
  const jump = sections.length > 2;

  return (
    <div className={`page-menu${jump ? ' has-jump' : ''}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(menuLd(menu)) }} />

      <section className={`menu-head${img ? '' : ' no-photo'}`}>
        <div className="shell">
          <div>
            <h1 className="h-display">{menu.name} <em>menu</em></h1>
            <p className="lede">{menu.note}</p>
            {slug === 'drinks-menu' && <p className="menu-deal"><strong>Every Monday,</strong> bottles of wine are half price.</p>}
            <div className="hero-ctas">
              <ReserveModal triggerClassName="btn btn-primary" triggerLabel="Reserve a table" />
              <Link href="/menus/" prefetch={false} className="btn btn-ghost">All menus</Link>
            </div>
          </div>
          {/* Hidden on small screens, and lazy so phones never download it. */}
          {img && (
            <div className="photo">
              <Image src={img.src} alt={img.alt} fill sizes="45vw" style={img.pos ? { objectPosition: img.pos } : undefined} />
            </div>
          )}
        </div>
      </section>

      <div className="check-band" aria-hidden="true" />

      <section className="menu-body">
        <div className="shell">
          {jump && <MenuJump sections={sections} />}
          <div className="menu-list">
            {(has('gf') || has('veg')) && (
              <p className="menu-key">
                {has('gf') && <span><b>GF</b> Gluten free</span>}
                {has('veg') && <span><b>V</b> Vegetarian</span>}
                <a href="#menu-notices">About GF and * items</a>
              </p>
            )}
            {menu.groups.map((g, i) => (
              <section key={g.title} id={sections[i].id} className="menu-group" aria-labelledby={`${sections[i].id}-h`}>
                <h2 className="h-display" id={`${sections[i].id}-h`}>{g.title}</h2>
                {g.note && <p className="menu-group-note">{g.note}</p>}
                <ul>{g.items.map((it, n) => <MenuItem key={n} item={it} />)}</ul>
              </section>
            ))}

            {/* Required on every menu. Wording copied verbatim from the live
                dukesseafood.com menus (Dec 2026); do not paraphrase. Kept in the
                template, not the sheet, so a sheet edit can never drop them. The
                asterisk matches the ones on dishes. */}
            <aside className="menu-notices" id="menu-notices" aria-label="Menu notices">
              <p>Prices may vary by location.</p>
              <p>
                <strong>GF</strong> Gluten Free Selection - GF menu items were developed for the purpose of accommodating people who have a desire to avoid gluten in food products. Please note our kitchen is not gluten free and we cannot guarantee that menu items have not come in contact with gluten products during the preparation in our kitchen.
              </p>
              <p>
                <strong>* Notice Required by the County:</strong> Consuming raw or undercooked meats, poultry, seafood, shellfish or eggs under cooked to your specification may increase your risk of foodborne illness, especially if you have certain medical conditions.
              </p>
            </aside>

            <nav className="menu-more" aria-labelledby="menu-more-h">
              <h2 className="h-display" id="menu-more-h">More <em>menus</em></h2>
              <div className="menus-list">
                {others.map((m) => (
                  <Link key={m.slug} href={`/menus/${m.slug}/`} prefetch={false}>
                    <span className="name">{m.name}</span><Arrow />
                  </Link>
                ))}
              </div>
            </nav>
          </div>
        </div>
      </section>
    </div>
  );
}
