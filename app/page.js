import Image from 'next/image';
import Link from 'next/link';
import HeroVideoBackground from '@/components/HeroVideoBackground';
import HeroVideoControls from '@/components/HeroVideoControls';
import NewsletterForm from '@/components/NewsletterForm';
import ReservationWidget from '@/components/ReservationWidget';
import { AWARDS, GUARANTEE } from '@/lib/awards';
import { HAPPY_HOUR } from '@/lib/hours';
import { LOCATION_LIST } from '@/lib/locations';
import { FOUNDATION_URL, YEARS, YEARS_START } from '@/lib/site';
import { Arrow } from '@/components/icons';

export const metadata = {
  title: "Duke's Seafood — Wild Pacific Seafood Since 1977",
  description: "Six family-owned Duke's Seafood restaurants across Western Washington. Wild Alaska salmon, sustainable Pacific seafood, and award-winning chowder since 1977.",
  alternates: { canonical: '/' },
};

// Seven sections, the house limit (file 05). Awards sit inside the hero, and
// the guarantee and the salmon foundation sit inside the story.
export default function Home() {
  return (
    <div className="page-home stack">
      <section className="hero-video">
        <div className="hv-stage">
          <HeroVideoBackground />
          <div className="hv-content">
            <h1 className="h-display">Pacific Northwest seafood, <em><span className="nowrap">family-run</span> since 1977</em></h1>
            <p className="lede">Wild Alaska salmon, Dungeness crab, and a clam chowder recipe from Duke&apos;s grandfather in New England, served in six dining rooms around Puget Sound.</p>
            <div className="hero-ctas">
              <a href="#reserve" className="btn btn-cream btn-lg">Reserve a table <Arrow /></a>
              <a href="#locations" className="btn btn-outline btn-lg">Find a location</a>
            </div>
          </div>
          <HeroVideoControls />
        </div>
        <ul className="hv-awards" aria-label="Awards voted by readers">
          {AWARDS.map((a) => (
            <li key={`${a.award} ${a.source}`}><b>{a.award}</b> <span>{a.source}, {a.year}</span></li>
          ))}
        </ul>
      </section>

      <section className="reserve" id="reserve">
        <div className="shell">
          <div>
            <h2 className="h-display">Reserve a table at <em>any of the six</em></h2>
            <p className="lede">Pick a dining room, a date, and a time. We&apos;ll hand you off to OpenTable to confirm.</p>
          </div>
          <ReservationWidget />
        </div>
      </section>

      <section className="sec" id="locations">
        <div className="shell">
          <div className="sec-head">
            <h2 className="h-display">One menu, served across <em>six dining rooms</em></h2>
            <p className="head-aside">From South Lake Union to Tacoma&apos;s Ruston Way, every Duke&apos;s serves the same menu and pours from the same wine list, and the Moscrip family still owns and runs the company. Pick the view that suits the night.</p>
          </div>
          <div className="locations-grid">
            {LOCATION_LIST.map((l) => (
              <Link key={l.slug} href={`/locations/${l.slug}/`} prefetch={false} className="location-card">
                <div className="photo"><Image src={l.photo} alt="" fill sizes="(max-width: 560px) 100vw, (max-width: 880px) 50vw, 33vw" /></div>
                <h3>{l.name}</h3>
                <p><strong>{l.card[0]}</strong> {l.card[1]}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" id="happy-hour">
        <div className="shell">
          <div className="feature-row flip">
            <div className="photo">
              <Image src="/images/happy-hour-table.jpg" alt="Two raised cocktails over a patio table of appetizers and bread" fill sizes="(max-width: 880px) 100vw, 50vw" />
            </div>
            <div>
              <h2 className="h-display">Happy hour comes around <em>twice a day</em>, and the plates never shrink</h2>
              <p>Happy hour runs {HAPPY_HOUR}, seven days a week, in the bar and out on the deck. The dishes come straight off the regular menu at happy hour prices, in full portions.</p>
              <p>Mondays are for wine. Every bottle on the list is half price.</p>
              <div className="actions">
                <Link href="/menus/happy-hour-menu/" prefetch={false} className="btn btn-primary">See the happy hour menu <Arrow /></Link>
                <Link href="/locations/" prefetch={false} className="btn btn-ghost">Find a table</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec" id="chowder">
        <div className="shell">
          <div className="feature-row">
            <div className="photo">
              <Image src="/images/chowder-hero.jpg" alt="Duke's clam chowder in a sourdough bread bowl on a blue-checked plate" fill sizes="(max-width: 880px) 100vw, 50vw" />
            </div>
            <div>
              <h2 className="h-display">Duke&apos;s grandfather&apos;s recipe won the <em><span className="nowrap">Cook-Off</span> three years running</em></h2>
              <p>It started as Duke&apos;s Grampa Cox&apos;s New England recipe, and it took a while to get right. The chef threatened to quit more than once. Then it won the Seattle Chowder Cook-Off three years running, and they asked us to stop entering so someone else could have a turn.</p>
              <p>The clam, lobster, and crab go home frozen now too, stocked in Puget Sound grocery freezers and delivered by Sound Bites.</p>
              <div className="actions">
                <Link href="/frozen-chowders/" prefetch={false} className="btn btn-primary">Take it home <Arrow /></Link>
                <Link href="/chowder/" prefetch={false} className="btn btn-ghost">The chowder story</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec home-story" id="story">
        <div className="shell">
          <div className="feature-row flip">
            <div className="photo">
              <Image src="/images/duke-net.jpg" alt="Duke Moscrip kneeling on a fishing boat beside a net full of fish" fill sizes="(max-width: 880px) 100vw, 50vw" />
            </div>
            <div>
              <h2 className="h-display">Seattle&apos;s been eating here <em>since 1977</em></h2>
              <p>Duke opened the first Duke&apos;s two blocks from the Seattle Center, with cigar boxes for a register because nobody had set up a real one yet. {YEARS_START} later his son John runs the company, and Duke has spent decades flying up to Alaska to see how his salmon and halibut are caught.</p>
              <blockquote>
                <p>&ldquo;{GUARANTEE.quote}&rdquo;</p>
                <footer>{GUARANTEE.attribution}</footer>
              </blockquote>
              <div className="actions">
                <Link href="/our-story/" prefetch={false} className="btn btn-ghost">Read our history</Link>
              </div>
            </div>
          </div>
          <div className="foundation-row">
            <div className="photo">
              <Image src="/images/damsel-on-a-train.webp" alt="Four people on a stage holding oversized plush salmon in front of the Duke's Damsel on a Train sign" fill sizes="(max-width: 880px) 100vw, 33vw" />
            </div>
            <div>
              <h3 className="h-display">We&apos;ve served wild salmon for {YEARS}, and we&apos;d like to <em>serve it for fifty more</em></h3>
              <p>Wild Pacific salmon are running out of clean, cold water to spawn in. In 2022 we started the Duke&apos;s Damsel on a Train Foundation, with Damsel Cellars and Pat Monahan of the band Train, to raise money for the nonprofits that protect them. Proceeds from Up River Red and Up River White, two wines made for the cause and poured at all six Duke&apos;s, go there too. <a href={FOUNDATION_URL}>Visit the foundation</a></p>
            </div>
          </div>
        </div>
      </section>

      <section className="newsletter">
        <div className="shell">
          <div>
            <h2 className="h-display">Join the club and dinner&apos;s <em>two-for-one</em></h2>
            <p>Join the club and a 2-for-1 dinner offer lands in your inbox. There&apos;s a free entree every birthday too, because Duke decided long ago that nobody pays for dinner on their birthday. Check in when you dine and the visit works for you: $10 off a bill of $50, $20 off a bill of $100.</p>
          </div>
          <NewsletterForm />
        </div>
      </section>
    </div>
  );
}
