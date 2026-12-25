'use client';
import { useEffect, useState } from 'react';

// PREVIEW ONLY, never merge. Flips between the section edges in edge-options.css
// and keeps the same section in view, so it's an even comparison.
const OPTIONS = [['0', 'Now'], ['1', '1 Rounded'], ['2', '2 Curved'], ['3', '3 Awning']];

export default function EdgeSwitch() {
  const [edge, setEdge] = useState('1');

  useEffect(() => {
    let saved;
    try { saved = sessionStorage.getItem('edge'); } catch {}
    if (saved && saved !== '1') { document.documentElement.dataset.edge = saved; setEdge(saved); }
  }, []);

  function pick(value) {
    const mid = window.innerHeight / 2;
    const near = [...document.querySelectorAll('main section, footer')]
      .map((el) => [el, el.getBoundingClientRect().top])
      .sort((a, b) => Math.abs(a[1] - mid) - Math.abs(b[1] - mid))[0];
    document.documentElement.dataset.edge = value;
    if (near) window.scrollBy({ top: near[0].getBoundingClientRect().top - near[1], behavior: 'instant' });
    try { sessionStorage.setItem('edge', value); } catch {}
    setEdge(value);
  }

  return (
    <div className="edge-switch" role="group" aria-label="Section edges">
      {OPTIONS.map(([value, label]) => (
        <button key={value} type="button" aria-pressed={edge === value} onClick={() => pick(value)}>{label}</button>
      ))}
    </div>
  );
}
