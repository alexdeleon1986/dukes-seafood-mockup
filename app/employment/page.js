import Image from 'next/image';
import { LOCATION_LIST, directionsUrl } from '@/lib/locations';
import { Arrow } from '@/components/icons';

// How to apply follows dukesseafood.com/employment/ (read December 30, 2026). That
// page names no job board, pay or benefits, so this one doesn't either.
export const metadata = {
  title: "Careers — Duke's Seafood",
  description: "Work at Duke's Seafood. Each of the six restaurants does its own hiring. Bring your resume in Monday through Thursday, 2 to 5pm.",
  alternates: { canonical: '/employment/' },
};

const SHOTS = [
  { src: '/images/green-lake-cook.jpg', alt: 'A cook portioning salmon in the Green Lake kitchen', ratio: 0.667 },
  { src: '/images/bellevue-bartender-pouring.jpg', alt: 'A bartender stirring a drink at the Bellevue bar', ratio: 1.5 },
  { src: '/images/bellevue-server.jpg', alt: 'A server in Bellevue carrying a drink on a tray', ratio: 0.667 },
];

export default function Careers() {
  return (
    <div className="page-careers stack">
      <section className="hero">
        <div className="shell">
          <div>
            <h1 className="h-display">Come work <em>at Duke&apos;s</em></h1>
            <p className="lede">Each restaurant does its own hiring, so bring your resume to the one where you&apos;d like to work. Come by Monday through Thursday, between 2 and 5pm. No phone calls, please.</p>
            <div className="hero-ctas">
              <a href="#restaurants" className="btn btn-primary btn-lg">Choose a restaurant <Arrow /></a>
            </div>
          </div>
          <div className="photo">
            <Image src="/images/bellevue-host-waving.jpg" alt="A host waving from the front desk at Duke's Bellevue" fill sizes="(max-width: 880px) 100vw, 50vw" style={{ objectPosition: '50% 42%' }} preload fetchPriority="high" />
          </div>
        </div>
      </section>

      <section className="sec" id="restaurants">
        <div className="shell">
          <div className="sec-head">
            <h2 className="h-display">Where to bring <em>your resume</em></h2>
            <p className="head-aside">We&apos;re looking for managers, too. You&apos;d apply the same way, at the restaurant you have your eye on.</p>
          </div>
          <ul className="apply-list">
            {LOCATION_LIST.map((l) => (
              <li key={l.slug}>
                <h3>{l.name}</h3>
                <address>{l.address.map((line) => <span key={line}>{line}</span>)}</address>
                <a href={directionsUrl(l)} aria-label={`Get directions to ${l.name}`}>Get directions</a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec">
        <div className="shell">
          <h2 className="h-display">In the kitchen, behind the bar <em>and out on the floor</em></h2>
          <div className="loc-shots">
            {SHOTS.map((s) => (
              <div key={s.src} className="photo" style={{ '--ratio': s.ratio }}>
                <Image src={s.src} alt={s.alt} fill sizes="(max-width: 700px) 100vw, 50vw" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
