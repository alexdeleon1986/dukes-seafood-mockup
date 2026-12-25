'use client';
import { useState } from 'react';

// Google's map only loads when a guest asks for it (project file 03, 6.4 item 4).
// Directions stay a plain link beside it, so nothing depends on this.
export default function MapToggle({ query, name, children }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="hero-ctas">
        {children}
        <button type="button" className="btn btn-ghost btn-sm" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? 'Hide map' : 'Show map'}
        </button>
      </div>
      {open && (
        <div className="map-frame">
          <iframe
            title={`Map to Duke's Seafood ${name}`}
            src={`https://www.google.com/maps?q=${query}&output=embed`}
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      )}
    </>
  );
}
