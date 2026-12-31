import Image from 'next/image';
import { GIFT_CARDS } from '@/lib/site';
import { Arrow } from '@/components/icons';

export const metadata = {
  title: "Gift Cards — Duke's Seafood",
  description: "Give the gift of great food with a Duke's Seafood gift card. E-gift cards for instant delivery, physical cards by mail, good at any location for dining in or takeout. They never expire.",
  alternates: { canonical: '/gift-cards/' },
};

export default function GiftCards() {
  return (
    <div className="page-simple stack">
      <section className="hero">
        <div className="shell">
          <div>
            <h1 className="h-display">The gift of a <em>good table</em></h1>
            <p className="lede">It works for a birthday, a thank-you, or the friend who always orders the salmon. A Duke&apos;s gift card is good for dining in or takeout at all six restaurants, and it never expires. Yes, really.</p>
            <div className="hero-ctas">
              <a href={GIFT_CARDS.digital} className="btn btn-primary btn-lg" target="_blank" rel="noopener noreferrer">Buy an e-gift card <Arrow /></a>
              <a href={GIFT_CARDS.physical} className="btn btn-ghost btn-lg" target="_blank" rel="noopener noreferrer">Buy a physical card</a>
            </div>
          </div>
          <div className="photo">
            <Image src="/images/chowder-bowl-sign.jpg" alt="The Duke's Seafood sign at Green Lake, with a giant bowl of chowder mounted above it" fill sizes="(max-width: 880px) 100vw, 50vw" preload fetchPriority="high" />
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="shell gift-notes">
          <div>
            <h2 className="h-display">E-gift card</h2>
            <p className="body">It goes out by email the moment you buy it, so nobody has to know you left it to the last minute.</p>
          </div>
          <div>
            <h2 className="h-display">Physical card</h2>
            <p className="body">We&apos;ll mail a classic card to you or straight to the recipient, for people who like having something to unwrap.</p>
          </div>
          <div>
            <h2 className="h-display">Already have one?</h2>
            <p className="body"><a href={GIFT_CARDS.balance} target="_blank" rel="noopener noreferrer">Check your balance</a> any time.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
