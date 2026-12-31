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
  { name: 'Duke Moscrip', role: 'Founder', photo: '/images/duke-moscrip-2026.jpg', bio: 'Duke set out to be a doctor, became a stockbroker, and opened the original Duke\u2019s on Queen Anne in 1977. He sources the ingredients with John and Chef Bill, and he\u2019s been out on the Alaska boats and docks himself.', pos: '46% center' },
  { name: 'John Moscrip', role: 'CEO, partner, and Duke\u2019s son', photo: '/images/john-moscrip-2026.jpg', bio: 'John runs the company day to day and looks after our relationships with the people we buy from. He and Duke also help run the Duke\u2019s Damsel on a Train Foundation. (As a teenager, he once tied Tiger Woods in a golf tournament.)', pos: '54% center' },
  { name: 'Alan Caraco', role: 'Director of Culinary', photo: '/images/alan-caraco-2026.jpg', bio: 'Alan runs the kitchens at all six restaurants, and he develops the seasonal menu alongside Chef Bill\u2019s specials.', pos: '45% center' },
];

// Dates and facts follow Duke's own timeline at dukesseafood.com/history/
// (read December 24, 2026); the foundation's from dukesdamselonatrain.com.
const TIMELINE = [
  ['1977', 'Duke\u2019s Bar & Grill opens on Queen Anne.', 'Two blocks from the Seattle Center, with a chalkboard menu, eclectic food, and cigar boxes for a register.'],
  ['1978', 'The original Duke\u2019s Bellevue follows.', 'Guests across the lake are already asking for the clam chowder. It runs until we lose the lease in 1994.'],
  ['1987', 'Duke wants to buy the Mariners.', 'He floats the idea, and the fans rally behind it. (He stays in the restaurant business.)'],
  ['1989', 'The first Chowder House opens on South Lake Union.', 'Views up the lake, a dock for guests who come by boat, and chowder at the center of the menu.'],
  ['1990', 'Duke\u2019s Green Lake opens.', 'Across from the lake, with an umbrella-covered patio facing the walkers and the bikers.'],
  ['1990', 'Duke tries fancy.', 'Duke\u2019s Yacht Club has white tablecloths and a spot just down the lake from the Chowder House. Guests make it clear which of the two they like better.'],
  ['2005', 'Kent Station opens.', 'It\u2019s near the Green River campus and the ShoWare Center, with a patio and free parking.'],
  ['2006', 'Tacoma Waterfront opens on Ruston Way.', 'It\u2019s built on pilings over Puget Sound. Duke runs a letter to guests in the Tacoma newspaper, and so many people come to dinner that we can\u2019t keep up.'],
  ['2008', 'Southcenter opens at Westfield Mall.', 'Weary shoppers get a full bar, a big patio, and somewhere to put the bags down.'],
  ['2017', 'Duke\u2019s returns to Bellevue.', 'We open a showpiece room in Lincoln Square South, twenty-three years after the first one closed.'],
  ['2019', 'South Lake Union moves up the lake.', 'We go back to the old Yacht Club building and take the second floor, with Dockside at Duke\u2019s below us as our first event venue.'],
  ['2022', 'The Duke\u2019s Damsel on a Train Foundation starts.', 'We start it with Damsel Cellars and Pat Monahan of the band Train, to raise money for wild salmon in the Pacific Northwest.'],
  ['2023', 'Up River Red goes on the wine list.', 'A Candy Mountain red whose proceeds go to wild salmon. Up River White joins it a year later.'],
];

export default function OurStory() {
  return (
    <div className="page-story stack">
      <section className="hero">
        <div className="shell">
          <div>
            <h1 className="h-display">The register was a cigar box, and <em>the family still runs the place</em></h1>
            <p className="lede">Duke Moscrip opened the first Duke&apos;s in 1977. His son John runs the company now, there are six of us around Puget Sound, and we did eventually get a cash register.</p>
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
            <p>Duke was a stockbroker who liked taking clients to lunch so much that he fell in love with restaurants. On opening night at his first one, his family and friends weren&apos;t getting good service, so he got up from the table, put on an apron, and went to work.</p>
            <p>That was Ray&apos;s Boathouse. In 1977 he broke away from the partnership there and opened a place of his own, Duke&apos;s Bar &amp; Grill, on Queen Anne, two blocks from the Seattle Center. It was about as informal as a restaurant gets: the crew was paid in cash every night, and the money lived in cigar boxes because there wasn&apos;t a register.</p>
            <p>He&apos;d wanted a hangout with good food and no fuss. Once the ad agencies on lower Queen Anne found the place, it was packed, and he had his hangout.</p>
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
            <p>In the mid-1980s Duke was invited to Alaska to see how fish were handled. He watched a catch being unloaded at a processing plant and realized he didn&apos;t know how any of it had been caught, so he started going out on the boats to find out. He&apos;s been making the trip for decades.</p>
            <p>On one of those trips, his favorite captain held up a halibut that was too small, called it &ldquo;not Dukeworthy,&rdquo; and said to toss it back. The word stuck, and we still use it for the fishermen and farmers we buy from.</p>
            <p>Alaska&apos;s constitution has required sustainable fisheries since statehood in 1959, and that&apos;s the law our Alaska suppliers fish under.</p>
            <div className="photo fillets">
              <Image src="/images/salmon-sides.jpg" alt="Sides of salmon at the seafood counter" fill sizes="(max-width: 880px) 100vw, 40vw" />
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="shell">
          <h2 className="h-display">Three Moscrips, two chefs, and a COO <em>walk into a bar</em></h2>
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
            <p className="lede">That only works if there are still wild salmon to serve. So in 2022 we started the Duke&apos;s Damsel on a Train Foundation with Damsel Cellars and Pat Monahan of the band Train, to raise money for the nonprofits that protect them. Two of the wines we pour, Up River Red and Up River White, help pay for it.</p>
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
