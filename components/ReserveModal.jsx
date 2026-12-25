'use client';
import { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import ReservationWidget from '@/components/ReservationWidget';
import Icon, { Arrow } from '@/components/icons';

// A button that opens the booking form in the browser's own <dialog>, which
// keeps focus inside, closes on Escape and returns focus to the button.
//
// defaultSlug preselects a restaurant. Leave it out and the form starts on
// "Choose a location", so nobody books the wrong one by accident.
export default function ReserveModal({ defaultSlug, triggerClassName = 'btn btn-primary btn-sm', triggerLabel = 'Reserve', showArrow = true }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!open || !dialog || dialog.open) return;
    dialog.showModal();
    dialog.querySelector('select, input')?.focus();
  }, [open]);

  return (
    <>
      <button type="button" className={triggerClassName} aria-haspopup="dialog" onClick={() => setOpen(true)}>
        {triggerLabel}{showArrow && <> <Arrow /></>}
      </button>

      {/* Rendered on <body> so header styles don't reach inside it. */}
      {open && createPortal(
        <dialog
          ref={ref}
          className="reserve-modal"
          aria-labelledby={titleId}
          onClose={() => setOpen(false)}
          onClick={(e) => { if (e.target === e.currentTarget) ref.current.close(); }}
        >
          <div className="reserve-modal-inner">
            <h2 className="h-display" id={titleId}>Book a table</h2>
            <p className="reserve-modal-sub">Pick a restaurant, a date, and a time. You&apos;ll confirm on OpenTable.</p>
            <ReservationWidget defaultSlug={defaultSlug} />
            <button type="button" className="reserve-modal-close" onClick={() => ref.current.close()} aria-label="Close">
              <Icon name="close" size={24} />
            </button>
          </div>
        </dialog>,
        document.body
      )}
    </>
  );
}
