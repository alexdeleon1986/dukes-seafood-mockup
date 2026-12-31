import Image from 'next/image';
import Link from 'next/link';
import { getMenu } from '@/lib/menus';
import { Arrow } from '@/components/icons';

export const metadata = {
  title: "The Chowder — Duke's Seafood",
  description: "Duke's award-winning clam chowder started as his grandfather's New England recipe and won the Seattle Chowder Cook-Off three years running. Four chowders and a vegan stew, all gluten free.",
  alternates: { canonical: '/chowder/' },
};

// The recipe story follows Duke's own telling at dukesseafood.com
// (award-winning-clam-chowder-story and history pages, read December 24, 2026).
// It used to say the recipe never changed; the kitchen has changed it over the years.
// Chef Bill Ranniger has died. Write about him in the past tense.
export default async function Chowder() {
  const menu = await getMenu('lunch-dinner-menu');
  const chowders = menu.groups.find((g) => /chowder/i.test(g.title))?.items.filter((it) => it.gf && !/sampler/i.test(it.name)) || [];
  return (
    <div className="page-chowder stack">
      <section className="hero">
        <div className="shell">
          <div>
          <h1 className="h-display">The chowder that <em>started it all</em></h1>
          <p className="lede">It won the Seattle Chowder Cook-Off three years in a row, and we still make it fresh every day at every Duke&apos;s.</p>
          <div className="hero-ctas">
            <Link href="/frozen-chowders/" prefetch={false} className="btn btn-primary btn-lg">Take it home <Arrow /></Link>
            <Link href="/locations/" prefetch={false} className="btn btn-ghost btn-lg">Find a location</Link>
          </div>
          </div>
          <div className="photo">
            <Image src="/images/dukes-chowder.jpg" alt="Four Duke's chowders on blue-checked plates, one in a sourdough bread bowl" fill sizes="(max-width: 880px) 100vw, 58vw" preload fetchPriority="high" />
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="shell">
          <div className="feature-row">
            <div className="photo">
              <Image src="/images/chowder-bowl.jpg" alt="Clam chowder spilling over a sourdough bread bowl, with a margarita behind it" fill sizes="(max-width: 880px) 100vw, 50vw" />
            </div>
            <div>
              <h2 className="h-display">From New England, by way of <em>South Lake Union</em></h2>
              <p>Duke&apos;s grandfather, John Fitzgerald Cox, claimed he made the best clam chowder in New England. Duke remembered the recipe when he opened his own place, though getting it right took a while, and the chef threatened to quit more than once.</p>
              <p>By 1978, guests at the first Bellevue Duke&apos;s were asking for it, and in 1989 it got a restaurant of its own, the first Chowder House, on South Lake Union. It also won both the judges&apos; vote and the people&apos;s choice at the Seattle Chowder Cook-Off three years straight. In year four, with other restaurants threatening to stay home, the organizers asked Duke to quit entering and be a judge instead. They gave him a Golden Ladle for his trouble.</p>
              <p>Chef &ldquo;Wild&rdquo; Bill Ranniger kept working on the recipe over the years, and the chowder we serve today is all natural.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="shell">
          <div className="sec-head">
            <h2 className="h-display">Four chowders and <em>a stew</em></h2>
            <p className="head-aside">Every one of these is gluten free, but the sourdough bread bowl is not. If you can&apos;t decide, we don&apos;t blame you; the dinghy-sized samplers come one to four at a time.</p>
          </div>
          <ul className="chowder-list">
            {chowders.map((c) => (
              <li key={c.name}>
                <h3>{c.name}</h3>
                {c.desc && <p>{c.desc}</p>}
              </li>
            ))}
          </ul>
          <Link href="/menus/lunch-dinner-menu/#champion-chowders" prefetch={false} className="btn btn-ghost">See sizes and prices</Link>
        </div>
      </section>

      <section className="reserve chowder-home">
        <div className="shell">
          <div>
            <h2 className="h-display">Take it <em>home</em></h2>
            <p className="lede">The clam, the Lobster Mobster, and the crab bisque all come frozen. You&apos;ll find them in grocery freezers around Puget Sound, or Sound Bites can bring them to your door.</p>
          </div>
          <Link href="/frozen-chowders/" prefetch={false} className="btn btn-cream btn-lg">Find it in stores <Arrow /></Link>
        </div>
      </section>
    </div>
  );
}
