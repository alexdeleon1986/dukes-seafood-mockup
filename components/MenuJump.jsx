'use client';
import { useEffect, useRef, useState } from 'react';

// Section links for a long menu. Plain anchors without JavaScript; with it, the
// section on screen is marked and kept in view as the row scrolls sideways.
const LINE = 170; // px from the top: just below where a tapped section lands

export default function MenuJump({ sections }) {
  const [active, setActive] = useState(sections[0]?.id);
  const row = useRef(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      let current = sections[0]?.id;
      for (const { id } of sections) {
        const el = document.getElementById(id);
        if (!el || el.getBoundingClientRect().top > LINE) break;
        current = id;
      }
      setActive(current);
    };
    const onScroll = () => { frame ||= requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(frame); };
  }, [sections]);

  useEffect(() => {
    const box = row.current;
    const link = box?.querySelector('[aria-current]');
    if (!link || box.scrollWidth <= box.clientWidth) return;
    box.scrollTo({ left: link.offsetLeft - (box.clientWidth - link.offsetWidth) / 2 });
  }, [active]);

  return (
    <nav className="menu-jump" aria-label="Sections of this menu">
      <ul ref={row}>
        {sections.map((s) => (
          <li key={s.id}>
            <a href={`#${s.id}`} aria-current={s.id === active ? 'true' : undefined}>{s.title}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
