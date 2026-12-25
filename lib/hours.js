// Opening hours and Pacific time. Used on the server and in the browser, so it
// has no imports and never reads the visitor's own time zone.
//
// All six restaurants open at 11am daily and close at 10pm Sunday to Thursday.
// Friday and Saturday closing differs, so each restaurant passes its own.

const PACIFIC = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/Los_Angeles',
  year: 'numeric', month: '2-digit', day: '2-digit',
  hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
});

export const OPENS = '11:00';
export const CLOSES = '22:00';
export const HAPPY_HOUR = '3 to 6pm and 9pm to close';

const toMinutes = (hhmm) => Number(hhmm.slice(0, 2)) * 60 + Number(hhmm.slice(3, 5));
const toClock = (min) => `${String(Math.floor(min / 60)).padStart(2, '0')}:${String(min % 60).padStart(2, '0')}`;

// Today's date and time in Seattle: { ymd: '2026-12-24', minutes: 1015 }
export function pacificNow(date = new Date()) {
  const p = {};
  for (const { type, value } of PACIFIC.formatToParts(date)) p[type] = value;
  return { ymd: `${p.year}-${p.month}-${p.day}`, minutes: Number(p.hour) * 60 + Number(p.minute) };
}

const atNoon = (ymd) => new Date(`${ymd}T12:00:00Z`);
export const weekday = (ymd) => atNoon(ymd).getUTCDay(); // 0 = Sunday
export function addDays(ymd, days) {
  const d = atNoon(ymd);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

export const closingTime = (weekendClose, ymd) =>
  (weekday(ymd) === 5 || weekday(ymd) === 6 ? weekendClose || CLOSES : CLOSES);

// Half-hour booking times for one date, from opening to half an hour before
// closing. Times that have already passed today are left out.
export function bookingTimes(weekendClose, ymd, now) {
  if (!ymd || (now && ymd < now.ymd)) return [];
  const earliest = now && now.ymd === ymd ? now.minutes : -1;
  const out = [];
  for (let t = toMinutes(OPENS); t < toMinutes(closingTime(weekendClose, ymd)); t += 30) {
    if (t > earliest) out.push(toClock(t));
  }
  return out;
}

// '19:30' -> '7:30pm', '22:00' -> '10pm'
export function clock(hhmm, { minutes = false } = {}) {
  const [h, m] = hhmm.split(':').map(Number);
  const mm = m || minutes ? `:${String(m).padStart(2, '0')}` : '';
  return `${h % 12 || 12}${mm}${h < 12 ? 'am' : 'pm'}`;
}

// 'Daily 11am to 10pm, Friday and Saturday to 11pm'
export function weekSummary(weekendClose) {
  const base = `Daily ${clock(OPENS)} to ${clock(CLOSES)}`;
  return weekendClose && weekendClose !== CLOSES ? `${base}, Friday and Saturday to ${clock(weekendClose)}` : base;
}

// Days when posted hours are the least reliable. Duke's holiday hours go in the
// sheet's _notices tab; until they do, pages say to call instead of guessing.
export function holiday(ymd) {
  const [y, m, d] = ymd.split('-').map(Number);
  const fixed = { '1-1': "New Year's Day", '7-4': 'Independence Day', '12-24': 'Christmas Eve', '12-25': 'Christmas Day', '12-31': "New Year's Eve" }[`${m}-${d}`];
  if (fixed) return fixed;
  const novFirst = new Date(Date.UTC(y, 10, 1)).getUTCDay();
  return m === 11 && d === 1 + ((4 - novFirst + 7) % 7) + 21 ? 'Thanksgiving' : null;
}
