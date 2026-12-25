// Turns the sheet's price cell into something a page can lay out.
//
//   "$21.90"                                  -> { sizes: [{ label: '', amount: '21.90' }] }
//   "Small bowl $16.90 | Large bowl $21.90"   -> two labeled sizes
//   "$16.90/$21.90"                           -> two sizes, no labels (older style)
//   "Add $3.90"                               -> { label: 'Add', amount: '3.90' }
//   "$3 OFF", "Market"                        -> { text } printed as written
const BARE_SIZES = /^\$?\d+(\.\d{1,2})?(\s*\/\s*\$?\d+(\.\d{1,2})?)+$/;

export function parsePrice(raw) {
  const price = String(raw || '').trim();
  if (!price) return null;
  if (/\boff\b/i.test(price)) return { text: price, discount: true };
  const parts = price.includes('|') ? price.split('|') : BARE_SIZES.test(price) ? price.split('/') : [price];
  const sizes = parts.map((part) => {
    const m = part.trim().match(/^(.*?)\s*\$?\s*(\d+(?:\.\d{1,2})?)$/);
    return m && { label: m[1].trim(), amount: m[2] };
  });
  // Menu prices print without a dollar sign (Alex, November 2026). Discounts
  // keep theirs, because "3 OFF" doesn't say three of what.
  return sizes.every(Boolean) ? { sizes } : { text: price.replace(/\$\s*/g, '') };
}

// schema.org offers for the same cell. Discounts aren't prices, so they're left out.
export function priceOffers(raw) {
  const parsed = parsePrice(raw);
  if (!parsed?.sizes) return null;
  const offers = parsed.sizes.map(({ label, amount }) => ({
    '@type': 'Offer',
    ...(label && parsed.sizes.length > 1 ? { name: label } : {}),
    price: amount,
    priceCurrency: 'USD',
  }));
  return offers.length > 1 ? offers : offers[0];
}
