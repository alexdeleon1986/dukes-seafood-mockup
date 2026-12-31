'use client';
import { useEffect, useId, useRef, useState } from 'react';
import { RESERVE_LOCATIONS } from '@/lib/reserve';
import { addDays, bookingTimes, clock, holiday, pacificNow } from '@/lib/hours';
import { Arrow } from '@/components/icons';

// OpenTable takes parties up to 20 online at Duke's. Bigger groups go to the
// person who runs events at that restaurant.
const MAX_ONLINE = 20;
const GROUP_HINT_FROM = 13;
const FAVORITE_TIME = '19:00';

const pickTime = (times, wanted) =>
  (times.includes(wanted) ? wanted : times.includes(FAVORITE_TIME) ? FAVORITE_TIME : times[0] || '');

// Booking form that hands off to OpenTable. Nothing is reserved on this site.
//
//   <ReservationWidget slug="tacoma" />        one restaurant, no picker (location pages)
//   <ReservationWidget />                      picker that starts on "Choose a location"
//   <ReservationWidget defaultSlug="tacoma" /> picker that starts on Tacoma
export default function ReservationWidget({ slug, defaultSlug = '' }) {
  const id = useId();
  const [locSlug, setLocSlug] = useState(slug || defaultSlug);
  const [party, setParty] = useState('2');
  // Pages are built ahead of time, so today's date only exists in the browser.
  const [now, setNow] = useState(null);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [error, setError] = useState(null); // { field, text }
  const [sent, setSent] = useState(null);
  const locRef = useRef(null);
  const dateRef = useRef(null);
  const timeRef = useRef(null);
  const sentRef = useRef(null);

  const loc = RESERVE_LOCATIONS.find((l) => l.slug === locSlug);
  const times = now ? bookingTimes(loc?.weekendClose, date, now) : [];
  const large = party === 'large';
  const closedOn = date && holiday(date);

  useEffect(() => {
    const current = pacificNow();
    const close = RESERVE_LOCATIONS.find((l) => l.slug === (slug || defaultSlug))?.weekendClose;
    const today = bookingTimes(close, current.ymd, current);
    const first = today.length ? current.ymd : addDays(current.ymd, 1);
    setNow(current);
    setDate(first);
    setTime(pickTime(bookingTimes(close, first, current), FAVORITE_TIME));
  }, [slug, defaultSlug]);

  useEffect(() => { if (sent) sentRef.current?.focus(); }, [sent]);

  // Hours differ by restaurant and day, so a time that no longer fits moves to
  // the closest sensible one instead of silently staying wrong.
  function refit(nextLoc, nextDate) {
    const current = pacificNow();
    setNow(current);
    const close = RESERVE_LOCATIONS.find((l) => l.slug === nextLoc)?.weekendClose;
    setTime((t) => pickTime(bookingTimes(close, nextDate, current), t));
    setError(null);
  }

  function fail(field, text) {
    setError({ field, text });
    ({ loc: locRef, date: dateRef, time: timeRef })[field].current?.focus();
  }

  function handleBook(e) {
    e.preventDefault();
    if (!loc) return fail('loc', 'Choose a location first.');
    // Checked again here in case the page has been open for a while.
    const current = pacificNow();
    const open = bookingTimes(loc.weekendClose, date, current);
    if (!open.length) return fail('date', date ? 'No online times left that day. Pick a later date.' : 'Pick a date.');
    if (!open.includes(time)) {
      setNow(current);
      setTime(pickTime(open, FAVORITE_TIME));
      return fail('time', 'That time has passed, so we picked the next good one. Check it and book again.');
    }
    // OpenTable restref/client endpoint: partysize (not covers), single restref
    // (no duplicate rid in the path). ot_source attributes the cover to
    // "Your Network" (the cheaper, restaurant-owned class tracked in the dashboard).
    const url = `https://www.opentable.com/restref/client/?${new URLSearchParams({
      restref: loc.rid,
      datetime: `${date}T${time}`,
      partysize: party,
      ot_source: 'Restaurant website',
      lang: 'en-US',
    })}`;
    // A click out, not a completed booking (no-op if gtag isn't loaded).
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'reserve_handoff', {
        location_slug: loc.slug,
        location_name: loc.name,
        party_size: Number(party),
        reservation_date: date,
      });
    }
    window.open(url, '_blank', 'noopener,noreferrer');
    setSent({ url, party, name: loc.name });
  }

  if (sent) {
    return (
      <div className="reserve-form">
        <div className="rf-confirm">
          <h3 className="h-display" tabIndex={-1} ref={sentRef}>Finish on OpenTable</h3>
          <p>
            We opened OpenTable in a new tab with your details filled in: {sent.party} {sent.party === '1' ? 'guest' : 'guests'} at {sent.name}.
            Your table isn&apos;t booked until you confirm it there.
          </p>
          <div className="rf-confirm-actions">
            <a href={sent.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Open OpenTable again</a>
            <button type="button" className="btn btn-ghost" onClick={() => setSent(null)}>Change details</button>
          </div>
        </div>
      </div>
    );
  }

  const groupHref = `/group-dining/${loc ? `#${loc.slug}` : ''}`;
  const errorFor = (field) => error?.field === field && error.text;
  const describe = (field) => (errorFor(field)
    ? { 'aria-invalid': true, 'aria-describedby': `${id}-${field}-err` }
    : {});
  const errorText = (field) => errorFor(field)
    && <p className="rf-error" id={`${id}-${field}-err`} role="alert">{errorFor(field)}</p>;

  return (
    <form className="reserve-form" onSubmit={handleBook} noValidate>
      <div className="rf-fields">
        {!slug && (
          <div className="rf-cell rf-cell-wide">
            <label htmlFor={`${id}-loc`}>Location</label>
            <select
              id={`${id}-loc`}
              ref={locRef}
              value={locSlug}
              {...describe('loc')}
              onChange={(e) => { setLocSlug(e.target.value); refit(e.target.value, date); }}
            >
              <option value="" disabled>Choose a location</option>
              {RESERVE_LOCATIONS.map((l) => <option key={l.slug} value={l.slug}>{l.name}</option>)}
            </select>
            {errorText('loc')}
          </div>
        )}
        <div className="rf-cell rf-cell-date">
          <label htmlFor={`${id}-date`}>Date</label>
          <input
            id={`${id}-date`}
            ref={dateRef}
            type="date"
            value={date}
            min={now?.ymd}
            {...describe('date')}
            onChange={(e) => { setDate(e.target.value); refit(locSlug, e.target.value); }}
          />
          {errorText('date')}
        </div>
        <div className="rf-cell">
          <label htmlFor={`${id}-time`}>Time</label>
          <select
            id={`${id}-time`}
            ref={timeRef}
            value={time}
            disabled={!times.length}
            {...describe('time')}
            onChange={(e) => { setTime(e.target.value); setError(null); }}
          >
            {!times.length && <option value="">{now ? 'None left' : clock(FAVORITE_TIME, { minutes: true })}</option>}
            {times.map((t) => <option key={t} value={t}>{clock(t, { minutes: true })}</option>)}
          </select>
          {errorText('time')}
        </div>
        <div className="rf-cell">
          <label htmlFor={`${id}-party`}>Party size</label>
          <select id={`${id}-party`} value={party} onChange={(e) => setParty(e.target.value)}>
            {Array.from({ length: MAX_ONLINE }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>{n} {n === 1 ? 'guest' : 'guests'}</option>
            ))}
            <option value="large">{MAX_ONLINE + 1} or more</option>
          </select>
        </div>
      </div>

      {now && date && !times.length && !error && (
        <p className="rf-hint" role="status">No online times left that day. Pick a later date.</p>
      )}
      {closedOn && times.length > 0 && (
        <p className="rf-hint" role="status">Hours may change on {closedOn}. OpenTable shows what&apos;s open.</p>
      )}
      {!large && Number(party) >= GROUP_HINT_FROM && (
        <p className="rf-hint" role="status">For {GROUP_HINT_FROM} or more, see <a href={groupHref}>group dining</a> for rooms and who to call.</p>
      )}

      <div className="rf-submit">
        {large ? (
          <>
            <p className="rf-hint">Parties over {MAX_ONLINE} are booked with the restaurant directly.</p>
            <a href={groupHref} className="btn btn-primary btn-lg">See group dining</a>
          </>
        ) : (
          <>
            {!slug && <p className="rf-hint">Walk-ins are welcome in the bar and the dining room.</p>}
            <button type="submit" className="btn btn-primary btn-lg">
              {loc ? `Book at ${loc.name}` : 'Book a table'} <Arrow />
            </button>
          </>
        )}
      </div>
    </form>
  );
}
