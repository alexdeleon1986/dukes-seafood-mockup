'use client';
import { useEffect, useState } from 'react';
import { HAPPY_HOUR, OPENS, clock, closingTime, holiday, pacificNow, weekSummary } from '@/lib/hours';

// Today's hours for one restaurant, in Pacific time wherever the guest is.
// Until the browser knows the date (or without JavaScript) it lists the week.
export default function TodayHours({ weekendClose, phone, phoneHref }) {
  const [now, setNow] = useState(null);
  useEffect(() => { setNow(pacificNow()); }, []);
  const day = now && holiday(now.ymd);
  return (
    <>
      <span className="today">
        {now ? <>Today {clock(OPENS)} to {clock(closingTime(weekendClose, now.ymd))}</> : weekSummary(weekendClose)}
      </span>
      {/* Posted hours are least reliable on holidays, and nobody has told the
          site about closures unless there's a notice in the sheet. */}
      {day && <span className="today-warn">Hours may differ on {day}. <a href={`tel:${phoneHref}`}>Call {phone}</a> to check.</span>}
      <span className="sub">Happy hour {HAPPY_HOUR}, bar and deck</span>
    </>
  );
}
