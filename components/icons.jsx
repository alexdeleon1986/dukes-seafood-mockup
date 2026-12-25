// Every icon on the site: Heroicons outline (heroicons.com, MIT), one stroke weight.
const PATHS = {
  arrow: 'M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3',
  menu: 'M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5',
  close: 'M6 18 18 6M6 6l12 12',
  check: 'm4.5 12.75 6 6 9-13.5',
  pause: 'M15.75 5.25v13.5m-7.5-13.5v13.5',
  play: 'M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z',
};

// Decorative: the words beside an icon, or its button's label, carry the meaning.
export default function Icon({ name, size = 20, className }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  );
}

// The arrow at the end of a button or a list row.
export const Arrow = () => <Icon name="arrow" size={16} className="arrow" />;
