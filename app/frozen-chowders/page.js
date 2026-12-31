import Image from 'next/image';
import Link from 'next/link';
import Icon, { Arrow } from '@/components/icons';

export const metadata = {
  title: "Frozen Chowders — Duke's Seafood",
  description: "Duke's award-winning chowders and bisque at home, any day of the week. Seattle's Best Clam Chowder, Lobster Mobster Pernod Chowder, and Dungeness Crab Bisque. In the frozen aisle at Puget Sound grocers and delivered through Sound Bites.",
  alternates: { canonical: '/frozen-chowders/' },
};

const SOUND_BITES = 'https://www.soundbitesdelivers.com/dukes';

// Names, quotes, serving size and "gluten free" come from the boxes themselves.
const PRODUCTS = [
  {
    name: "Seattle's Best Clam Chowder",
    img: '/images/frozen-clam.jpg',
    made: 'Made with sustainable clams',
    quote: 'This chowder won the Seattle Chowder Cook-Off so often, they asked us to stop entering.',
    features: ['Rich & creamy', 'Three-time Cook-Off champion', 'Gluten free'],
  },
  {
    name: 'Lobster Mobster Pernod Chowder',
    img: '/images/frozen-lobster.jpg',
    made: 'Made with Argentinian Red Shrimp',
    quote: 'This chowder is so delicious, you will want to lick the bowl.',
    features: ['Rich & creamy', 'Fragrant Pernod', 'Gluten free'],
  },
  {
    name: 'Dungeness Crab Bisque',
    img: '/images/frozen-crab.jpg',
    made: 'Made with Tillamook Extra Sharp White Cheddar',
    quote: 'The marriage of the best crab in the world with the best cheese in the world created a bisque unlike any other.',
    features: ['Rich & creamy', 'Dungeness crab', 'Gluten free'],
  },
];

const RETAILERS = [
  'Metropolitan Market',
  'Haggen Northwest Fresh',
  'Town & Country Markets',
  'Thriftway West Seattle',
  'PCC Community Markets',
  'QFC',
];

export default function FrozenChowders() {
  return (
    <div className="page-simple stack">
      <section className="hero">
        <div className="shell">
          <div>
            <h1 className="h-display">Duke&apos;s chowder, <em>at home</em></h1>
            <p className="lede">Keep a box in the freezer and you&apos;re only a pot of boiling water away from Duke&apos;s chowder, any night of the week. Leave it frozen until you&apos;re ready, then boil the pouch. Each one serves one to two, and all three are gluten free.</p>
            <div className="hero-ctas">
              <a href={SOUND_BITES} className="btn btn-primary btn-lg" target="_blank" rel="noopener noreferrer">Order from Sound Bites <Arrow /></a>
              <Link href="/chowder/" prefetch={false} className="btn btn-ghost btn-lg">About the chowder</Link>
            </div>
          </div>
          <div className="photo">
            <Image src="/images/chowder-hero.jpg" alt="Duke's clam chowder in a sourdough bread bowl on a blue-checked plate" fill sizes="(max-width: 880px) 100vw, 50vw" preload fetchPriority="high" />
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="shell shell-products">
          <h2 className="h-display">Three to <em>choose from</em></h2>
          <div className="product-grid">
            {PRODUCTS.map((p) => (
              <article className="product-card" key={p.name}>
                <div className="product-photo photo"><Image src={p.img} alt={`A box of Duke's ${p.name}`} fill sizes="(max-width: 900px) 460px, 33vw" /></div>
                <div className="product-body">
                  <h3 className="h-display">{p.name}</h3>
                  <p className="product-made">{p.made}</p>
                  <p className="product-quote">&ldquo;{p.quote}&rdquo;</p>
                  <ul className="product-features">
                    {p.features.map((f) => (
                      <li key={f}>
                        <Icon name="check" size={18} />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="shell-narrow">
          <h2 className="h-display">Find it <em>near you</em></h2>
          <p className="body">These grocers around Puget Sound keep our chowders and bisque in the freezer aisle:</p>
          <ul className="plain-list">
            {RETAILERS.map((r) => <li key={r}>{r}</li>)}
          </ul>
          <p className="body">Not up for a trip to the store? <a href={SOUND_BITES} target="_blank" rel="noopener noreferrer">Sound Bites</a> will bring them to your door.</p>
        </div>
      </section>
    </div>
  );
}
