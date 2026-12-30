import Image from 'next/image';
import { GUARANTEE } from '@/lib/awards';
import { FOUNDATION_URL, YEARS } from '@/lib/site';
import { Arrow } from '@/components/icons';

export const metadata = {
  title: "Our Story — Duke's Seafood",
  description: "Duke Moscrip opened the first Duke's on Queen Anne in 1977 with cigar boxes for a register. His son John runs the company now. The story so far, year by year.",
  alternates: { canonical: '/our-story/' },
};

const PEOPLE = [
  { name: 'Duke Moscrip', role: 'Founder', photo: '/images/duke-moscrip-2026.jpg', bio: 'Opened the original Duke\u2019s on Queen Anne in 1977. Sources the ingredients with John and Chef Bill, and has been out on the Alaska boats and docks himself.', pos: '46% center' },
  { name: 'John Moscrip', role: 'CEO, partner, and Duke\u2019s son', photo: '/images/john-moscrip-2026.jpg', bio: 'Runs the day-to-day operations and the sourcing relationships. He and Duke help run the Duke\u2019s Damsel on a Train Foundation.', pos: '54% center' },
  { name: 'Alan Caraco', role: 'Director of Culinary', photo: '/images/alan-caraco-2026.jpg', bio: 'Runs the kitchens across all six restaurants. Develops the seasonal menu alongside Chef Bill\u2019s specials.', pos: '45% center' },
];

// Dates and facts follow Duke's own timeline at dukesseafood.com/history/
// (read December 24, 2026); the foundation's from dukesdamselonatrain.com.
const TIMELINE = [
  ['1977', 'Duke\u2019s Bar & Grill opens on Queen Anne.', 'Two blocks from the Seattle Center. Chalkboard menu, eclectic food, cigar boxes for a register.'],
  ['1978', 'The original Duke\u2019s Bellevue follows.', 'Guests across the lake are already asking for the clam chowder. It runs until the lease is lost in 1994.'],
  ['1987', 'Duke wants to buy the Mariners.', 'He floats the idea and the fans rally behind it. He stays in the restaurant business.'],
  ['1989', 'The first Chowder House opens on South Lake Union.', 'Views up the lake, a dock for guests who come by boat, and chowder at the center of the menu.'],
  ['1990', 'Duke\u2019s Green Lake opens.', 'Across from the lake, with an umbrella-covered patio facing the walkers and the bikers.'],
  ['1990', 'Duke tries fancy.', 'Duke\u2019s Yacht Club has white tablecloths and a spot just down the lake from the Chowder House. Guests let him know they\u2019d rather have the Chowder House.'],
  ['2005', 'Kent Station opens.', 'Inside the Kent Station center, with a patio and free parking.'],
  ['2006', 'Tacoma Waterfront opens on Ruston Way.', 'Built on pilings over Puget Sound. The water at your shoulder, Mount Rainier in the window.'],
  ['2008', 'Southcenter opens at Westfield Mall.', 'Full menu, full bar, a big patio, easy to reach from anywhere south of Seattle.'],
  ['2017', 'Duke\u2019s returns to Bellevue.', 'A showpiece room in Lincoln Square South, twenty-three years after the first one closed.'],
  ['2019', 'South Lake Union moves up the lake.', 'Into the old Yacht Club building, on the second floor, with Dockside at Duke\u2019s below it as the first event venue.'],
  ['2022', 'The Duke\u2019s Damsel on a Train Foundation starts.', 'With Damsel Cellars and Pat Monahan of the band Train, to raise money for wild salmon in the Pacific Northwest.'],
  ['2023', 'Up River Red goes on the wine list.', 'A Candy Mountain red whose proceeds go to wild salmon. Up River White joins it a year later.'],
];

export default function OurStory() {
  return (
    <div className="page-story stack">
      <section className="hero">
        <div className="shell">
          <div>
            <h1 className="h-display">The register was a cigar box, and <em>the family still runs the place</em></h1>
            <p className="lede">Duke Moscrip opened the first restaurant in 1977. His son John runs the company now, and there are six Duke&apos;s around Puget Sound.</p>
          </div>
          <div className="photo">
            <Image src="/images/amy-duke-john-2026.jpg" alt="Amy, Duke and John Moscrip in a Duke&apos;s dining room, with Duke in the middle pointing a thumb at each of them" fill sizes="(max-width: 880px) 100vw, 50vw" preload fetchPriority="high" />
          </div>
        </div>
      </section>

      <section className="sec story-start">
        <div className="shell">
          <div>
            <h2 className="h-display">Duke wanted somewhere <em>less formal</em>, so in 1977 he went and opened it</h2>
            <p>Duke Moscrip broke away from a partnership at Ray&apos;s Boathouse and opened the first Duke&apos;s Bar &amp; Grill on Queen Anne, two blocks from the Seattle Center. Cigar boxes stood in for a register because nobody had time to set up a real one yet.</p>
            <p>He wanted a hangout. Quality, but no fuss. That tension between casual and serious has run through every Duke&apos;s since.</p>
          </div>
          <div className="story-photos">
            <figure>
              <Image src="/images/dukes-storefront-crew.jpg" alt="The first Duke's, with a blue checked awning reading Dining and Drinking and a camera crew on the sidewalk" width={528} height={350} sizes="(max-width: 880px) 100vw, 528px" />
              <figcaption>The first Duke&apos;s, on Queen Anne. The check was already on the awning.</figcaption>
            </figure>
            <figure>
              <Image src="/images/duke-vintage.jpg" alt="An early black and white portrait of Duke Moscrip in a shirt and tie" width={777} height={1103} sizes="(max-width: 880px) 40vw, 220px" />
              <figcaption>Duke, early on.</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="story-quote">
        <div className="check-band check-arc" aria-hidden="true" />
        <div className="shell">
          <blockquote>
            <p>{GUARANTEE.quote}</p>
            <footer>Duke Moscrip, founder</footer>
          </blockquote>
        </div>
      </section>

      <section className="sec story-source">
        <div className="shell">
          <div className="photo">
            <Image src="/images/duke-net.jpg" alt="Duke Moscrip kneeling on a fishing boat beside a net full of fish" fill sizes="(max-width: 880px) 100vw, 60vw" />
          </div>
          <div>
            <h2 className="h-display">Duke goes up to Alaska to <em>meet the boats himself</em></h2>
            <p>He has spent decades making the trip to see how his salmon and halibut are caught and handled. On one of them, years back, his favorite captain held up a halibut that was too small, called it &ldquo;not Dukeworthy,&rdquo; and said to toss it back. The word stuck. Duke&apos;s still uses it for the fishermen and farmers it buys from.</p>
            <p>Alaska&apos;s constitution has required sustainable fisheries since statehood in 1959. That&apos;s the law our Alaska suppliers fish under.</p>
            <div className="photo fillets">
              <Image src="/images/salmon-sides.jpg" alt="Sides of salmon at the seafood counter" fill sizes="(max-width: 880px) 100vw, 40vw" />
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="shell">
          <h2 className="h-display">Duke, John, and the man <em>running the kitchens</em></h2>
          <figure className="team">
            <div className="photo team-photo">
              <Image src="/images/leadership-2026.jpg" alt="The Duke&apos;s leadership team smiling beside the bar, with Duke Moscrip in front" fill sizes="(max-width: 1240px) 100vw, 1240px" />
            </div>
            <figcaption>From left: Amy Moscrip, John Moscrip, Duke Moscrip, Alan Caraco, John Thelen (COO) and Patricio Lormendez (Regional Chef).</figcaption>
          </figure>
          <ul className="people">
            {PEOPLE.map((p) => (
              <li key={p.name}>
                <div className="photo"><Image src={p.photo} alt={p.name} fill sizes="(max-width: 700px) 100vw, 33vw" style={{ objectPosition: p.pos }} /></div>
                <h3 className="h-display">{p.name}</h3>
                <p className="role">{p.role}</p>
                <p>{p.bio}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec story-years">
        <div className="shell">
          <div className="story-years-side">
            <h2 className="h-display">Fifty years, <em>give or take</em></h2>
            <figure>
              <Image src="/images/duke-hero.jpg" alt="Duke Moscrip on a dock holding a large salmon, with fishing boats behind him" width={652} height={489} sizes="(max-width: 880px) 100vw, 380px" />
              <figcaption>Duke on the dock.</figcaption>
            </figure>
          </div>
          <ol className="timeline">
            {TIMELINE.map(([year, title, body]) => (
              <li key={title}>
                <span className="year">{year}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="reserve story-foundation">
        <div className="shell">
          <div>
            <h2 className="h-display">We&apos;ve served wild salmon for {YEARS}, and we&apos;d like to <em>serve it for fifty more</em></h2>
            <p className="lede">In 2022 we started the Duke&apos;s Damsel on a Train Foundation with Damsel Cellars and Pat Monahan of the band Train. It raises money for nonprofits that protect wild salmon, partly through two wines we pour, Up River Red and Up River White.</p>
            <a href={FOUNDATION_URL} className="btn btn-cream btn-lg">Visit the foundation <Arrow /></a>
          </div>
          <div className="photo">
            <Image src="/images/up-river-wines.jpg" alt="A salmon burger in front of bottles of Up River Red and Up River White" fill sizes="(max-width: 960px) 100vw, 40vw" />
          </div>
        </div>
      </section>
    </div>
  );
}
