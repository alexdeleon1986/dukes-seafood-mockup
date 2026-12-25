// Reader-voted awards, each checked against the magazine's own results page on
// December 24, 2026. An award needs a source and a year to go on the site, so
// replace these when the 2027 lists come out. (The older strip also had Best
// Happy Hour from 425 and Best Outdoor and Fine Dining from South Sound, which
// other restaurants won in 2026.)
export const AWARDS = [
  // https://www.425magazine.com/bestof425/best-of-425-2026/article_8d65dbf2-3674-40dc-a722-0d4049911677.html
  { award: 'Best Seafood', source: '425 Magazine', year: 2026 },
  // https://www.southsoundmag.com/bestofthesouthsound/best-of-the-south-sound-2026/article_dc141757-a19a-4590-bca3-ac8af3027c1b.html
  { award: 'Best Seafood', source: 'South Sound Magazine', year: 2026 },
  { award: 'Best Happy Hour', source: 'South Sound Magazine', year: 2026 },
  { award: 'Best Date Night', source: 'South Sound Magazine', year: 2026 },
];

// Duke's longstanding personal guarantee, word for word as it appears on the
// dukesseafood.com homepage (re-read December 24, 2026).
export const GUARANTEE = {
  quote: "I personally guarantee that you'll enjoy your meal, or you don't pay.",
  attribution: 'Duke Moscrip',
};
