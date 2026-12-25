// Facts and links used on more than one page. Change them here, once.

// Duke's opened in 1977, so 2027 is the fiftieth year. When Duke's settles the
// anniversary wording, change these two lines and every page follows.
export const YEARS = 'nearly fifty years';
export const YEARS_START = 'Nearly fifty years'; // same words, start of a sentence

export const ORDER_URL = 'https://order.online/business/dukes-seafood-22397';

export const HEAD_OFFICE = { phone: '(206) 283-8422', phoneHref: '2062838422' };

export const GIFT_CARDS = {
  digital: 'https://www.toasttab.com/dukes-seafood-seattle-greenlake/giftcards',
  physical: 'https://shop.dukesseafood.com/',
  balance: 'https://www.toasttab.com/dukes-seafood-seattle-greenlake/findcard',
};

// Started in 2022, by its own account (read December 24, 2026). The 2025 on
// earlier versions of this site was the date of Duke's blog post about it.
export const FOUNDATION_URL = 'https://dukesdamselonatrain.com/';

// A separate site. Until the Dockside decision is recorded, it only gets a link.
export const DOCKSIDE_URL = 'https://docksideatdukes.com/';

// Pages that exist only on the current WordPress site. BEFORE CUTOVER each one
// needs a page here or a redirect, or these links will 404 on the new site.
export const WP = {
  contact: 'https://dukesseafood.com/contact-us/',
  careers: 'https://dukesseafood.com/employment/',
  nutrition: 'https://dukesseafood.com/nutritional-information/',
  recipes: 'https://dukesseafood.com/recipes/',
  blog: 'https://dukesseafood.com/blog/',
  privacy: 'https://dukesseafood.com/privacy-policy-2/',
  accessibility: 'https://dukesseafood.com/accessibility-statement/',
  terms: 'https://dukesseafood.com/terms-and-conditions/',
  vipSignup: 'https://dukesseafood.com/vip-club-sign-up/',
  vipCheckin: 'https://dukesseafood.com/dukes-vip-guest-check-in/',
};

// Structured data goes inside a <script> tag. Menu text comes from the sheet, so
// a stray "</script>" in a cell has to be harmless here.
export const jsonLd = (data) => JSON.stringify(data).replace(/</g, '\\u003c');
