'use client';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { pacificNow } from '@/lib/hours';

export const isCurrent = (n, ymd) => (!n.start || n.start <= ymd) && ymd <= n.end;

// Promo and holiday-hours lines from the sheet's _notices tab. The server leaves
// out anything not running today, and the browser checks the date again because
// the page may have been built yesterday.
export default function SiteNotices({ notices, today }) {
  const path = usePathname();
  const [ymd, setYmd] = useState(today);
  useEffect(() => { setYmd(pacificNow().ymd); }, []);
  const current = notices
    // A notice that links to a page doesn't need to show on that page.
    .filter((n) => isCurrent(n, ymd) && n.link?.url !== path)
    .sort((a, b) => (a.type === 'hours' ? 0 : 1) - (b.type === 'hours' ? 0 : 1));
  if (!current.length) return null;
  return (
    <div className="notices" role="region" aria-label="Announcements">
      {current.map((n) => (
        <p key={n.message}>
          {n.message}{n.link && <> <a href={n.link.url}>{n.link.text}</a></>}
        </p>
      ))}
    </div>
  );
}
