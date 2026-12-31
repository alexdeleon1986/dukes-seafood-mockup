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
            <p className="lede">Wild Alaska salmon, Dungeness crab, and a clam chowder that started with Duke&apos;s grandfather in New England, at six restaurants around Puget Sound.</p>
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
            <p className="lede">Pick a restaurant, a date, and a time, and we&apos;ll hand you off to OpenTable to confirm. (You can also just walk in.)</p>
          </div>
          <ReservationWidget />
        </div>
      </section>

      <section className="sec" id="locations">
        <div className="shell">
          <div className="sec-head">
            <h2 className="h-display">One menu, served across <em>six dining rooms</em></h2>
            <p className="head-aside">Every Duke&apos;s serves the same menu and pours from the same wine list, and the Moscrip family still owns and runs all six. So the hard part is choosing between a lake, a bay, a long bar in downtown Bellevue, and a patio or two.</p>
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
              <p>Join us {HAPPY_HOUR}, seven days a week, in the bar or out on the deck. The dishes come straight off the regular menu in full portions, so the only thing that gets smaller is the price.</p>
              <p>Come in on a Monday and every bottle on the wine list is half price, too, which makes it a good night to order the one you&apos;ve been eyeing.</p>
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
              <p>Duke&apos;s Grampa Cox claimed he made the best clam chowder in New England. It took us a while to do right by his recipe, and the chef threatened to quit more than once along the way. Then it won the Seattle Chowder Cook-Off three years running, at which point the organizers asked Duke to stop entering and come be a judge instead.</p>
              <p>The clam, lobster, and crab go home frozen now, too. Look for them in grocery freezers around Puget Sound, or have Sound Bites bring them to your door.</p>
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
              <p>The first Duke&apos;s opened two blocks from the Seattle Center, with cigar boxes for a cash register and a crew that got paid in cash every night. {YEARS_START} later, Duke&apos;s son John runs the company, and Duke has spent decades flying up to Alaska to see for himself how his salmon and halibut are caught.</p>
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
              <p>Wild Pacific salmon are running out of clean, cold water to spawn in, and we&apos;d miss them for more reasons than dinner. So in 2022 we started the Duke&apos;s Damsel on a Train Foundation with Damsel Cellars and Pat Monahan (yes, the one from the band Train) to raise money for the nonprofits that protect them. Proceeds from Up River Red and Up River White, two wines made for the cause and poured at all six Duke&apos;s, go there too. <a href={FOUNDATION_URL}>Visit the foundation</a></p>
            </div>
          </div>
        </div>
      </section>

      <section className="newsletter">
        <div className="shell">
          <div>
            <h2 className="h-display">Join the club and dinner&apos;s <em>two-for-one</em></h2>
            <p>Sign up and we&apos;ll send you a 2-for-1 dinner offer. There&apos;s a free entree every birthday, too, because Duke decided long ago that nobody pays for dinner on their birthday. And if you check in after you dine, your next visit gets $10 off a bill of $50 or $20 off a bill of $100.</p>
          </div>
          <NewsletterForm />
        </div>
      </section>
    </div>
  );
}
