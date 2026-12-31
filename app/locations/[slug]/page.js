import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { LOCATION_LIST, LOCATION_SLUGS, directionsUrl, getLocation } from '@/lib/locations';
import { getMenuHub } from '@/lib/menus';
import { CLOSES, HAPPY_HOUR, OPENS, clock } from '@/lib/hours';
import { jsonLd } from '@/lib/site';
import EventRooms, { EventContact } from '@/components/EventRooms';
import LocationFacts from '@/components/LocationFacts';
import MapToggle from '@/components/MapToggle';
import ReservationWidget from '@/components/ReservationWidget';
import ReserveModal from '@/components/ReserveModal';
import { Arrow } from '@/components/icons';

export function generateStaticParams() {
  return LOCATION_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const loc = getLocation(slug);
  if (!loc) return {};
  return {
    title: loc.title,
    description: loc.metaDescription,
    alternates: { canonical: `/locations/${slug}/` },
    openGraph: {
      title: loc.title,
      description: loc.metaDescription,
      url: `/locations/${slug}/`,
      type: 'website',
      images: [loc.photo],
    },
  };
}

// Restaurant JSON-LD. Address and geo use the GBP-verified nap block.
function restaurantLd(loc) {
  const { nap } = loc;
  const open = (days, closes) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: days, opens: OPENS, closes });
  return {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: loc.schemaName || `Duke's Seafood ${loc.name}`,
    parentOrganization: { '@id': 'https://dukesseafood.com/#organization' },
    servesCuisine: 'Seafood',
    priceRange: '$$',
    image: `https://dukesseafood.com${loc.photo}`,
    url: `https://dukesseafood.com/locations/${loc.slug}/`,
    telephone: loc.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: nap.street,
      addressLocality: nap.city,
      addressRegion: nap.state,
      postalCode: nap.zip,
      addressCountry: 'US',
    },
    // Lunch, happy hour and dinner are continuous service.
    openingHoursSpecification: [
      open(['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'], CLOSES),
      open(['Friday', 'Saturday'], loc.weekendClose),
    ],
    acceptsReservations: `https://www.opentable.com/r/${loc.otSlug}`,
    hasMenu: 'https://dukesseafood.com/menus/lunch-dinner-menu/',
    sameAs: [`https://www.opentable.com/r/${loc.otSlug}`],
    // GBP returned no coordinates for South Lake Union, so geo is left out there.
    ...(nap.geo ? { geo: { '@type': 'GeoCoordinates', latitude: nap.geo.lat, longitude: nap.geo.lng } } : {}),
  };
}

export default async function LocationPage({ params }) {
  const { slug } = await params;
  const loc = getLocation(slug);
  if (!loc) notFound();

  const siblings = LOCATION_LIST.filter((l) => l.slug !== loc.slug);
  const menuHub = await getMenuHub();
  const sameClose = loc.weekendClose === CLOSES;

  return (
    <div className="page-loc stack">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(restaurantLd(loc)) }} />

      <section className="loc-hero">
        <div className="shell">
          <div className="loc-hero-text">
            <h1 className="h-display">Duke&apos;s Seafood <em>{loc.name}</em></h1>
            <p className="loc-line">{loc.line}</p>
            <LocationFacts loc={loc} />
            <div className="hero-ctas">
              <ReserveModal defaultSlug={loc.slug} triggerClassName="btn btn-primary btn-lg" triggerLabel="Reserve a table" />
              <a href="#menus" className="btn btn-ghost btn-lg">Menus</a>
              <a href={loc.orderUrl} className="btn btn-ghost btn-lg">Order online</a>
            </div>
          </div>
          <div className="photo">
            <Image src={loc.photo} alt={loc.photoAlt} fill sizes="(max-width: 880px) 100vw, 50vw" preload fetchPriority="high" />
          </div>
        </div>
      </section>

      <section className="sec about">
        <div className="shell">
          <h2 className="h-display">{loc.about.heading[0]}<em>{loc.about.heading[1]}</em></h2>
          <div>
            <p>{loc.lede}</p>
            {loc.about.paras.map((p) => <p key={p}>{p}</p>)}
          </div>
          {loc.shots && (
            <div className="loc-shots">
              {loc.shots.map((s) => (
                <div key={s.src} className="photo" style={{ '--ratio': s.ratio }}>
                  <Image src={s.src} alt={s.alt} fill sizes="(max-width: 700px) 100vw, 50vw" />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="sec menus" id="menus">
        <div className="shell">
          <div className="photo">
            <Image src={loc.menuPhoto} alt={loc.menuPhotoAlt} fill sizes="(max-width: 880px) 100vw, 50vw" />
          </div>
          <div>
            <h2 className="h-display">Menus &amp; <em>specials</em></h2>
            <div className="menus-list">
              {menuHub.map((m) => (
                <Link key={m.slug} href={`/menus/${m.slug}/`} prefetch={false}>
                  <span className="name">{m.name}</span>
                  <Arrow />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="reserve" id="reserve">
        <div className="shell">
          <div>
            <h2 className="h-display">Reserve at <em>{loc.name}</em></h2>
            <p className="lede">No reservation? Come on in. We seat walk-ins in the bar and the dining room, though a reservation is the safer bet on Friday and Saturday nights. The bar serves the full menu and happy hour every day of the week.</p>
          </div>
          <ReservationWidget slug={loc.slug} />
        </div>
      </section>

      <section className="sec" id="events">
        <div className="shell">
          <div className="sec-head">
            <h2 className="h-display">Private &amp; group <em>dining</em></h2>
            <p className="head-aside">{loc.events.intro.join(' ')}</p>
          </div>
          <EventRooms loc={loc} />
          <EventContact loc={loc} />
        </div>
      </section>

      <section className="sec visit" id="visit">
        <div className="shell">
          <div>
            <h2 className="h-display">Visit <em>{loc.name}</em></h2>
            <address className="address-block">
              {loc.address.map((line) => <span key={line}>{line}</span>)}
              <a href={`tel:${loc.phoneHref}`}>{loc.phone}</a>
            </address>
            <p className="visit-notes">{loc.parking}. {loc.gettingHere}.</p>
            <MapToggle query={loc.mapsQuery} name={loc.name}>
              <a href={directionsUrl(loc)} className="btn btn-ghost btn-sm">Get directions</a>
            </MapToggle>
          </div>
          <div>
            <h3 className="h-display">Hours</h3>
            <dl className="hours-block">
              <div><dt>Lunch, daily</dt><dd>{clock(OPENS)} to 3pm</dd></div>
              <div><dt>Happy hour, daily</dt><dd>{HAPPY_HOUR}</dd></div>
              <div><dt>Dinner, {sameClose ? 'daily' : 'Sunday to Thursday'}</dt><dd>3 to {clock(CLOSES)}</dd></div>
              {!sameClose && <div><dt>Dinner, Friday and Saturday</dt><dd>3 to {clock(loc.weekendClose)}</dd></div>}
            </dl>
            <p className="location-perk"><strong>Wine Down Monday:</strong> every bottle of wine is half price.</p>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="shell">
          <h2 className="h-display">Visit another <em>Duke&apos;s</em></h2>
          <div className="menus-list">
            {siblings.map((s) => (
              <Link key={s.slug} href={`/locations/${s.slug}/`} prefetch={false}>
                <span className="name">{s.name}</span>
                <Arrow />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
