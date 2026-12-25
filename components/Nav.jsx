'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import Icon from '@/components/icons';
import ReserveModal from '@/components/ReserveModal';
import { RESERVE_LOCATIONS } from '@/lib/reserve';
import { ORDER_URL } from '@/lib/site';

const LEFT = [['/menus/', 'Menus'], ['/locations/', 'Locations'], ['/group-dining/', 'Private Dining']];
const RIGHT = [['/chowder/', 'Chowder'], ['/our-story/', 'Our Story']];

export default function Nav() {
  const pathname = usePathname() || '/';
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  // On a restaurant's own page, Reserve starts on that restaurant.
  const pageSlug = pathname.match(/^\/locations\/([^/]+)/)?.[1];
  const here = RESERVE_LOCATIONS.some((l) => l.slug === pageSlug) ? pageSlug : undefined;

  const closeMenu = () => menuRef.current?.close();
  useEffect(() => { menuRef.current?.close(); }, [pathname]);

  const current = (href) => (pathname.startsWith(href) ? { 'aria-current': pathname === href ? 'page' : 'true' } : {});
  // Prefetching these pages also fetched their photos, on every page view.
  const link = ([href, label]) => (
    <Link key={href} href={href} prefetch={false} className="nav-link" {...current(href)}>{label}</Link>
  );

  return (
    <header className="nav">
      <div className="shell">
        <button
          type="button"
          className="hamburger"
          aria-label="Open menu"
          aria-haspopup="dialog"
          aria-expanded={open}
          onClick={() => { menuRef.current.showModal(); setOpen(true); }}
        >
          <Icon name="menu" size={28} />
        </button>

        <nav className="nav-left" aria-label="Main">{LEFT.map(link)}</nav>

        <Link href="/" prefetch={false} className="wordmark">
          <Image src="/images/dukes-logo.png" alt="Duke's Seafood, home" width={160} height={55} loading="eager" />
          <span className="small">Wild Pacific Seafood · Since 1977</span>
        </Link>

        <div className="nav-right">
          <nav aria-label="About Duke's">{RIGHT.map(link)}</nav>
          <ReserveModal defaultSlug={here} triggerClassName="btn btn-primary btn-sm" triggerLabel="Reserve" showArrow={false} />
        </div>
      </div>

      {/* Phone and small tablet menu. The <dialog> closes on Escape and keeps
          focus inside while it's open. */}
      <dialog ref={menuRef} className="mobile-menu" aria-label="Menu" onClose={() => setOpen(false)}>
        <nav className="mobile-menu-inner" aria-label="Main">
          <button type="button" className="mobile-menu-close" aria-label="Close menu" onClick={closeMenu}><Icon name="close" size={28} /></button>
          {[...LEFT, ...RIGHT].map(([href, label]) => (
            <Link key={href} href={href} prefetch={false} onClick={closeMenu} {...current(href)}>{label}</Link>
          ))}
          <ReserveModal defaultSlug={here} triggerClassName="btn mobile-menu-cta" triggerLabel="Reserve a table" showArrow={false} />
          <a href={ORDER_URL} className="btn mobile-menu-order">Order online</a>
        </nav>
      </dialog>
    </header>
  );
}
