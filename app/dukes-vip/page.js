import Link from 'next/link';
import { YEARS } from '@/lib/site';
import { Arrow } from '@/components/icons';

export const metadata = {
  title: "Duke's VIP Email Club — Duke's Seafood",
  description: "Join Duke's Seafood Email Club for a 2-for-1 entree, a birthday entree every year, and up to $20 off your next meal. Already a member? Check in after you dine.",
  alternates: { canonical: '/dukes-vip/' },
};

export default function DukesVip() {
  return (
    <div className="page-simple stack">
      <section className="hero hero-text">
        <div className="shell">
          <div>
            <h1 className="h-display">Duke&apos;s <em>Email Club</em></h1>
            <p className="lede">A 2-for-1 entree when you join, a free entree every birthday, and up to $20 off your next meal each time you dine and check in.</p>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="shell">
          <div className="vip-card">
            <h2 className="h-display">Join the club</h2>
            <p className="body">It takes about a minute to sign up, and then a 2-for-1 dinner offer lands in your inbox automatically.</p>
            <Link href="/vip-club-sign-up/" prefetch={false} className="btn btn-primary btn-lg">Join the email club <Arrow /></Link>
          </div>
          <div className="vip-card">
            <h2 className="h-display">Welcome back</h2>
            <p className="body">Just finished a meal with us? Check in with your email and location, and we&apos;ll send a Frequent Diner offer worth up to $20 off your next visit. Every visit qualifies.</p>
            <Link href="/dukes-vip-guest-check-in/" prefetch={false} className="btn btn-primary btn-lg">Check in now <Arrow /></Link>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="shell-narrow">
          <h2 className="h-display">What members <em>get</em></h2>
          <div className="benefit">
            <h3>A 2-for-1 entree to start</h3>
            <p className="body">Sign up and we send a 2-for-1 entree offer right away. Buy one entree at full price, get one of our five top choices free.</p>
          </div>
          <div className="benefit">
            <h3>A free entree on your birthday</h3>
            <p className="body">Duke decided long ago that nobody pays for dinner on their birthday, so every year on your birthday we treat you to a free entree. Celebrating with a crowd? You can choose a special party option for your entire group instead.</p>
          </div>
          <div className="benefit">
            <h3>Up to $20 off, every time you dine</h3>
            <p className="body">Check in after any visit and we take $10 off a bill of $50 or more, or $20 off a bill of $100 or more. At any of our six restaurants.</p>
          </div>
          <p className="body">You&apos;ll also get our newsletter a couple of times a month, with stories from {YEARS} of Duke&apos;s, recipes and tips from Wild Bill Ranniger, and member-only promotions.</p>
        </div>
      </section>
    </div>
  );
}
