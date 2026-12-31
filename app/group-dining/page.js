import Image from 'next/image';
import EventRooms, { EventContact } from '@/components/EventRooms';
import { LOCATION_LIST } from '@/lib/locations';
import { DOCKSIDE_URL } from '@/lib/site';

export const metadata = {
  title: "Private & Group Dining — Duke's Seafood",
  description: "Group dining at all six Duke's Seafood restaurants, from a 12-guest table to a 50-guest semi-private room, with a direct contact at each one.",
  alternates: { canonical: '/group-dining/' },
  openGraph: {
    title: "Private & Group Dining — Duke's Seafood",
    description: "Group dining at all six Duke's Seafood restaurants, from a 12-guest table to a 50-guest semi-private room.",
    url: '/group-dining/',
    type: 'website',
    images: ['/images/dukes-sign.jpg'],
  },
};

export default function GroupDining() {
  return (
    <div className="page-groups">
      <section className="groups-head">
        <div className="shell">
          <div>
            <h1 className="h-display">Your party, <em>Duke&apos;s style</em></h1>
            <p className="lede">Every Duke&apos;s takes groups, and our biggest room holds fifty. Bellevue, South Lake Union, and Southcenter have private or semi-private rooms, too. Pick a restaurant to see its spaces and who to call.</p>
            <nav aria-label="Restaurants on this page">
              <ul className="groups-jump">
                {LOCATION_LIST.map((l) => <li key={l.slug}><a href={`#${l.slug}`}>{l.name}</a></li>)}
              </ul>
            </nav>
          </div>
          <div className="photo">
            <Image src="/images/filet.jpg" alt="Filet mignon with peppercorn sauce, potatoes and vegetables" fill sizes="40vw" />
          </div>
        </div>
      </section>

      <section className="groups" aria-label="Rooms and contacts by restaurant">
        <div className="shell">
          {LOCATION_LIST.map((loc) => (
            <article className="group" key={loc.slug} id={loc.slug}>
              <div className="group-head">
                <h2 className="h-display">{loc.name}</h2>
                <p>{loc.events.aside}</p>
                <EventContact loc={loc} />
              </div>
              <EventRooms loc={loc} />
            </article>
          ))}
          {/* A labeled link and nothing more until the Dockside decision is
              recorded (project file 02, section 2.2). */}
          <p className="groups-more">Planning something bigger? <a href={DOCKSIDE_URL}>Dockside at Duke&apos;s</a>, our event space on South Lake Union, has its own site.</p>
        </div>
      </section>
    </div>
  );
}
