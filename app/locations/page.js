import Image from 'next/image';
import Link from 'next/link';
import { LOCATION_LIST, directionsUrl } from '@/lib/locations';
import { HAPPY_HOUR, weekSummary } from '@/lib/hours';
import ReserveModal from '@/components/ReserveModal';

export const metadata = {
  title: "Locations — Duke's Seafood",
  description: "Six Duke's Seafood restaurants across Western Washington: Bellevue, Tacoma Waterfront, South Lake Union, Green Lake, Southcenter, and Kent Station. Find hours, addresses, and reservations.",
  alternates: { canonical: '/locations/' },
};

export default function LocationsIndex() {
  return (
    <div className="page-locs">
      <section className="page-head">
        <div className="shell">
          <h1 className="h-display">Six dining rooms, <em>one family</em></h1>
          <p className="lede">The Moscrip family still owns and runs every one, and the menu&apos;s the same at all six, so pick by the view or by whichever you can get to first. Happy hour is {HAPPY_HOUR}, every day, at all of them.</p>
          <ReserveModal triggerClassName="btn btn-primary btn-lg" triggerLabel="Reserve a table" />
        </div>
      </section>

      <section className="locs">
        <div className="shell">
          {LOCATION_LIST.map((l, i) => (
            <article key={l.slug} className="loc-card">
              <div className="photo">
                <Image src={l.photo} alt="" fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw" loading={i < 3 ? 'eager' : 'lazy'} />
              </div>
              <div className="loc-card-body">
                <h2 className="h-display"><Link href={`/locations/${l.slug}/`} prefetch={false}>{l.name}</Link></h2>
                <p>{l.line}</p>
                <dl>
                  <div><dt>Address</dt><dd><a href={directionsUrl(l)} aria-label={`Directions to ${l.name}, ${l.address.join(', ')}`}>{l.address[0]}, <span className="nowrap">{l.address[1]}</span></a></dd></div>
                  <div><dt>Hours</dt><dd>{weekSummary(l.weekendClose)}</dd></div>
                  <div><dt>Phone</dt><dd><a href={`tel:${l.phoneHref}`}>{l.phone}</a></dd></div>
                </dl>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
