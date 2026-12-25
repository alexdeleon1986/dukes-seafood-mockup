// What the booking form needs, and nothing else. The form ships to every
// visitor's browser, so page copy stays out of this file (see lib/locations.js).
//
// rid: OpenTable restaurant ID, checked against OpenTable's own list Dec 24, 2026.
// weekendClose: Friday and Saturday closing time.
export const RESERVE_LOCATIONS = [
  { slug: 'lake-union', name: 'South Lake Union', rid: '158545', weekendClose: '23:00' },
  { slug: 'bellevue', name: 'Bellevue', rid: '731956', weekendClose: '23:00' },
  { slug: 'green-lake', name: 'Green Lake', rid: '158533', weekendClose: '22:00' },
  { slug: 'tacoma', name: 'Tacoma Waterfront', rid: '158536', weekendClose: '23:00' },
  { slug: 'southcenter', name: 'Southcenter', rid: '158530', weekendClose: '22:00' },
  { slug: 'kent-station', name: 'Kent Station', rid: '158548', weekendClose: '22:00' },
];

export const reserveLocation = (slug) => RESERVE_LOCATIONS.find((l) => l.slug === slug);
