// Page content for the six Duke's restaurants. Names, OpenTable IDs and Friday
// and Saturday closing times come from lib/reserve.js, so the booking form and
// the pages can't disagree.
//
// Alki / West Seattle (closed April 2025) is intentionally absent.
// Addresses, phones and coordinates: Google Business Profile, June 10, 2026.
// Hours: Duke's location pages, December 24, 2026.
// Ordering links: dukesseafood.com/locations/, December 24, 2026.

import { YEARS } from '@/lib/site';
import { RESERVE_LOCATIONS, reserveLocation } from '@/lib/reserve';

const PAGES = {
  bellevue: {
    otSlug: 'dukes-seafood-bellevue',
    orderUrl: "https://order.online/store/duke's-seafood-bellevue-189253/?hideModal=true&pickup=true",
    title: "Duke's Seafood Bellevue — Lincoln Square South, Downtown Bellevue",
    metaDescription: "Duke's Seafood in downtown Bellevue at Lincoln Square South. Wild Pacific seafood, happy hour daily, private dining, and a full bar. Reserve a table.",
    line: 'Pacific seafood, upstairs at Lincoln Square South',
    lede: 'Three hours of free validated parking and a long bar for walk-ins, in the middle of downtown Bellevue.',
    photo: '/images/bellevue-bar.jpg',
    photoAlt: 'The long wooden bar and booths at Duke\u2019s Bellevue, lit by ship lanterns',
    card: ['Lincoln Square South.', 'Second-floor dining room, downtown views.'],
    about: {
      heading: ['Family-owned, since ', '1977'],
      paras: [
        `Our Bellevue room sits on the second floor of Lincoln Square South, with a long bar, three private dining rooms, and the same menu Duke\u2019s has served around the Sound for ${YEARS}.`,
        'Walk-ins are always welcome at the bar. Reservations are recommended in the dining room, especially Friday and Saturday.',
      ],
    },
    menuPhoto: '/images/oysters-on-ice.jpg',
    menuPhotoAlt: 'Oysters on ice at the seafood counter',
    parking: 'Free validated parking for 3 hours in the Lincoln Square garage',
    gettingHere: '3 minutes from Bellevue Downtown Light Rail',
    events: {
      aside: 'Three rooms in downtown Bellevue, from a 24-guest private room to a 45-guest reception space.',
      intro: [
        'Duke\u2019s Bellevue hosts corporate events, birthdays, anniversaries, reunions and large family dinners with views of downtown Bellevue, free validated parking, and the same menu as the dining room.',
        'Semi-private dining is also available in the main dining room for larger parties.',
      ],
      rooms: [
        { name: 'Copper River Room', photo: '/images/room-copper-river.jpg', alt: 'A long table set for a group in a red-walled private room with windows over downtown Bellevue', facts: 'Up to 24 guests, private', desc: 'Set it boardroom, party, or reception style. A 75-inch smart TV is available for presentations.' },
        { name: 'Dungeness Crab Room', photo: '/images/room-dungeness-crab.jpg', alt: 'Booths and high tables beside the bar, under wooden boats hung from the ceiling', facts: 'Up to 35 guests, semi-private', desc: 'A high-energy space just off the bar, for lively parties that still want their own room.' },
        { name: 'Moby Duke Room', photo: '/images/room-moby-duke.jpg', alt: 'Long tables set for a group, with standing tables beyond them', facts: 'Up to 45 guests, semi-private or reception', desc: 'Our largest Bellevue space, with room for a cocktail-style reception.' },
      ],
      contact: { name: 'Chris Gillman', email: 'chris@dukesseafood.com' },
    },
    address: ['500 Bellevue Way NE, Suite 212', 'Bellevue, WA 98004'],
    phone: '(425) 505-2247',
    phoneHref: '4255052247',
    mapsQuery: '500+Bellevue+Way+NE+Bellevue+WA+98004',
    // street matches GBP verbatim for schema NAP consistency.
    nap: { street: '500 Bellevue Way Northeast Ste 212', city: 'Bellevue', state: 'WA', zip: '98004', geo: { lat: 47.6149075, lng: -122.2013098 } },
  },

  tacoma: {
    otSlug: 'dukes-seafood-tacoma',
    orderUrl: "https://order.online/store/duke's-seafood-tacoma-162086/?hideModal=true&pickup=true",
    schemaName: "Duke's Seafood Tacoma",
    title: "Duke's Seafood Tacoma — Waterfront Dining on Ruston Way",
    metaDescription: "Duke's Seafood Tacoma on Ruston Way, with waterfront views of Commencement Bay, Puget Sound, and Mt. Rainier. Wild seafood, award-winning chowder, free parking.",
    line: 'Waterfront dining on Ruston Way',
    lede: 'Views of Commencement Bay, Puget Sound, and Mount Rainier from the deck. On the water in Tacoma since 2006.',
    photo: '/images/tacoma-pier.jpg',
    photoAlt: 'Duke\u2019s Tacoma from above, on its pier over the water with blue umbrellas along the deck',
    card: ['Ruston Way.', 'The water at your shoulder, Mount Rainier in the window.'],
    about: {
      heading: ['Built on pilings, right out ', 'over Puget Sound'],
      paras: [
        'Duke\u2019s opened on Ruston Way in 2006, on pilings over the edge of the Sound. The menu is the one you\u2019ll find at every Duke\u2019s, down to the grass-fed burgers and the award-winning chowder, with Commencement Bay out the window.',
        'The outdoor deck and the dining room both take groups, for birthday parties, business lunches, and long dinners. Walk-ins are welcome at the bar.',
      ],
    },
    menuPhoto: '/images/chowder-table.jpg',
    menuPhotoAlt: 'A bowl of chowder with a citrus cocktail and a basket of bread',
    parking: 'Free parking in our own lot, entrance on Ruston Way',
    gettingHere: 'Outdoor deck facing Commencement Bay and Mount Rainier',
    events: {
      aside: 'Waterfront group dining on Ruston Way, for up to 16 guests.',
      intro: [
        'Duke\u2019s Tacoma hosts birthdays, business lunches, celebrations, and group dinners with waterfront views of Commencement Bay and free parking in our dedicated lot.',
        'Both our deck and dining room work for groups. Talk to us about the right setup for your party.',
      ],
      rooms: [
        { name: 'Main-floor alcove', facts: 'Up to 16 guests, group dining', desc: 'Three tables together in the main-floor alcove, over the water.' },
        { name: 'Waterfront deck', photo: '/images/tacoma-deck.jpg', alt: 'Tables under blue umbrellas on the deck, with the bay behind them', facts: 'Outdoors, seasonal', desc: 'Deck seating with views across Commencement Bay to Mount Rainier, weather permitting.' },
      ],
      contact: { name: 'Jason', email: 'jason@dukesseafood.com' },
    },
    address: ['3327 Ruston Way', 'Tacoma, WA 98402'],
    phone: '(253) 752-5444',
    phoneHref: '2537525444',
    mapsQuery: '3327+Ruston+Way+Tacoma+WA+98402',
    nap: { street: '3327 Ruston Way', city: 'Tacoma', state: 'WA', zip: '98402', geo: { lat: 47.2825834, lng: -122.4798449 } },
  },

  'lake-union': {
    otSlug: 'dukes-seafood-lake-union',
    orderUrl: "https://order.online/store/duke's-seafood-seattle-37919/?hideModal=true&pickup=true",
    title: "Duke's Seafood South Lake Union — Waterfront Dining on Lake Union, Seattle",
    metaDescription: "Duke's Seafood South Lake Union: waterfront dining on Lake Union in Seattle, with a second-floor deck over the marina, award-winning chowder, and happy hour daily.",
    line: 'On the water, minutes from downtown Seattle',
    lede: 'Front-row views of Lake Union and the city skyline from a second-floor dining room and deck.',
    photo: '/images/lake-union-deck.jpg',
    photoAlt: 'Guests at tables along the covered deck at Duke\u2019s South Lake Union, beside the marina',
    card: ['On the water.', 'Front-row Lake Union and skyline views, minutes from downtown.'],
    about: {
      heading: ['Right in the middle of ', 'Seattle'],
      paras: [
        'The view is the whole point here. Duke\u2019s South Lake Union looks straight out over the water, the marina, and the Seattle skyline beyond it, with a deck that catches the afternoon sun.',
        'Duke knew the building already. In 1990 he opened a white-tablecloth restaurant here called Duke\u2019s Yacht Club, and by his own account it was not a hit. Duke\u2019s Seafood moved back in, up on the second floor, in 2019, and this time brought the chowder.',
        'You\u2019re a few minutes from downtown, Capitol Hill, and Queen Anne, with easy parking and the streetcar at the door.',
      ],
    },
    shots: [
      { src: '/images/lake-union-window.jpg', alt: 'A set table by a window that looks out on a wooden yacht', ratio: 1.5 },
      { src: '/images/lake-union-entrance.jpg', alt: 'The Duke\u2019s sign on an entrance built like the front of a boat', ratio: 1.5 },
    ],
    menuPhoto: '/images/salmon-harvest-salad.jpg',
    menuPhotoAlt: 'Grilled salmon over greens with apples, dried cranberries and pumpkin seeds',
    parking: '60 paid stalls in front. City stalls on Fairview are free after 6pm and all day Sunday',
    gettingHere: 'Second-floor deck over the marina',
    events: {
      aside: 'The Cabin, our semi-private space with Lake Union views and flexible layouts.',
      intro: [
        'Duke\u2019s South Lake Union has party facilities for private dining, added when the restaurant moved up the lake to its larger waterfront home in 2019.',
        'From business gatherings to celebrations, our team will help you set up the room.',
      ],
      rooms: [
        { name: 'The Cabin', photo: '/images/room-cabin.jpg', alt: 'Four long tables set in a red-walled room with windows on two sides', facts: 'Semi-private, flexible layouts', desc: 'A space of your own overlooking Lake Union and the marina, set up for business gatherings or celebrations.' },
        { name: 'Waterfront deck', photo: '/images/lake-union-deck-table.jpg', alt: 'A table set for five on the deck, beside the marina', facts: 'Outdoors, seasonal', desc: 'Deck seating above the marina for warm-weather gatherings.' },
      ],
      contact: { name: 'Perri', email: 'perri@dukesseafood.com' },
    },
    address: ['1111 Fairview Ave N', 'Seattle, WA 98109'],
    phone: '(206) 382-9963',
    phoneHref: '2063829963',
    mapsQuery: '1111+Fairview+Ave+N+Seattle+WA+98109',
    // GBP returned no coordinates for this location, so geo stays empty until it does.
    nap: { street: '1111 Fairview Avenue North', city: 'Seattle', state: 'WA', zip: '98109', geo: null },
  },

  'green-lake': {
    otSlug: 'dukes-seafood-green-lake',
    orderUrl: "https://order.online/store/duke's-seafood-seattle-48599/?hideModal=true&pickup=true",
    title: "Duke's Seafood Green Lake — A Seattle Neighborhood Favorite",
    metaDescription: "Duke's Seafood Green Lake: a warm Seattle neighborhood restaurant with a patio, a great bar, and the same wild seafood and award-winning chowder. Takeout & delivery.",
    line: 'A Seattle neighborhood favorite',
    lede: 'A cozy patio for the cooler months, Green Lake views all summer, and a warm dining room year-round.',
    photo: '/images/green-lake-patio.jpg',
    photoAlt: 'Guests on the patio at Duke\u2019s Green Lake, under blue umbrellas and palm trees',
    card: ['A neighborhood favorite.', 'Family-friendly dining and a patio across from the lake, open most of the year.'],
    about: {
      heading: ['A family-friendly room across from ', 'Green Lake'],
      paras: [
        'Duke\u2019s Green Lake is a true neighborhood restaurant, warm and family-friendly year-round, with a patio that comes into its own when the lake is at its best in summer.',
        'Takeout and delivery serve Green Lake, Greenwood, Ravenna, Wallingford, Phinney Ridge, and the surrounding areas, including DoorDash.',
      ],
    },
    shots: [
      { src: '/images/green-lake-bar.jpg', alt: 'The bar at Duke\u2019s Green Lake in afternoon light', ratio: 1.5 },
      { src: '/images/green-lake-bartender.jpg', alt: 'A bartender smiling behind the bar at Duke\u2019s Green Lake', ratio: 1.5 },
    ],
    menuPhoto: '/images/chowder-hero.jpg',
    menuPhotoAlt: 'Clam chowder in a sourdough bread bowl',
    parking: 'Our own lot, entrance on Densmore Ave, plus street parking',
    gettingHere: 'Patio seating, a neighborhood bar, takeout and delivery',
    events: {
      aside: 'Group dining with views of Green Lake, for up to 20 guests.',
      intro: [
        'Duke\u2019s Green Lake welcomes groups and celebrations in a relaxed neighborhood setting.',
        'Reach out about group bookings and the best seating for your party.',
      ],
      rooms: [
        { name: 'One big table', facts: 'Up to 12 guests, group dining', desc: 'Everyone at a single table, with views over the Green Lake loop.' },
        { name: 'Tables side by side', photo: '/images/green-lake-patio-above.jpg', alt: 'The Green Lake patio from above, full of guests under blue umbrellas', facts: 'Up to 20 guests, group dining', desc: 'Several tables in the same area, plus a patio for warm days.' },
      ],
      // NEEDS-CONFIRM: who takes Green Lake events. Duke's site lists a different
      // manager than the name we had, so the page gives the restaurant's phone.
      contact: null,
    },
    address: ['7850 Green Lake Dr N', 'Seattle, WA 98103'],
    phone: '(206) 522-4908',
    phoneHref: '2065224908',
    mapsQuery: '7850+Green+Lake+Dr+N+Seattle+WA+98103',
    nap: { street: '7850 Green Lake Drive North', city: 'Seattle', state: 'WA', zip: '98103-4862', geo: { lat: 47.6860909, lng: -122.3381994 } },
  },

  southcenter: {
    otSlug: 'dukes-seafood-southcenter',
    orderUrl: "https://order.online/store/duke's-seafood-tukwila-33133/?hideModal=true&pickup=true",
    title: "Duke's Seafood Southcenter — Westfield Southcenter, Tukwila",
    metaDescription: "Duke's Seafood Southcenter at Westfield Southcenter in Tukwila. Wild seafood, a big outdoor patio, full bar, and room for groups and celebrations.",
    line: 'In the south lot at Westfield Southcenter, Tukwila',
    lede: 'Wild seafood, a full bar, and a big patio when you need to get off your feet after a day at the mall.',
    photo: '/images/southcenter-awning.jpg',
    photoAlt: 'The front of Duke\u2019s Southcenter, with a blue-checked awning over the patio',
    card: ['Westfield Southcenter.', 'Full menu, full bar, easy from anywhere south of Seattle.'],
    about: {
      heading: ['Easy to reach, room to ', 'gather'],
      paras: [
        'Duke\u2019s Southcenter makes an easy addition to any day of shopping. Stop in for lunch or dinner with a big outdoor patio, a full bar, and the same menu you\u2019ll find at every Duke\u2019s.',
        'There\u2019s plenty of parking, and room for groups, shoppers, and celebrations.',
      ],
    },
    shots: [
      { src: '/images/southcenter-server.jpg', alt: 'A server carrying a tray of drinks past the bar', ratio: 0.667 },
      { src: '/images/southcenter-dining-room.jpg', alt: 'The main dining room, with wooden booths and a divider made of fishing rods', ratio: 1.5 },
      { src: '/images/southcenter-host.jpg', alt: 'A host at the front desk beside a statue of a fish in a chef\u2019s hat', ratio: 1.5 },
    ],
    menuPhoto: '/images/patio-plates.jpg',
    menuPhotoAlt: 'Appetizers and cocktails on a white tablecloth on the patio',
    parking: 'Ample parking in the mall\u2019s south lot, right outside',
    gettingHere: 'Big outdoor patio and a full bar',
    events: {
      aside: 'Two semi-private rooms and a lounge, near Sea-Tac at the I-5/I-405 junction.',
      intro: [
        'Duke\u2019s Southcenter has space for celebrations, business lunches, and group dinners, with a big patio for warm days.',
        'Talk to our team about booking the right setup for your group.',
      ],
      rooms: [
        { name: 'The smaller room', photo: '/images/room-southcenter-small.jpg', alt: 'A narrow room set for a group under a ship\u2019s wheel light', facts: 'Up to 22 guests, semi-private', desc: 'For business lunches, celebrations, and smaller group dinners.' },
        { name: 'Clam Digger Room', photo: '/images/room-clam-digger.jpg', alt: 'Rows of tables set for a big group, with nautical charts on the wall', facts: 'Up to 50 guests, semi-private', desc: 'Our larger room, set for receptions, company parties, and big celebrations.' },
        { name: 'The lounge', photo: '/images/southcenter-lounge.jpg', alt: 'Leather armchairs around a low table by the entrance', facts: 'Small parties', desc: 'For smaller parties and get-togethers, with a big patio for warm days.' },
      ],
      contact: { name: 'Jordan Huschka', email: 'jordan@dukesseafood.com' },
    },
    address: ['757 Southcenter Mall', 'Tukwila, WA 98188'],
    phone: '(206) 243-5200',
    phoneHref: '2062435200',
    mapsQuery: '757+Southcenter+Mall+Tukwila+WA+98188',
    nap: { street: '757 Southcenter Mall', city: 'Tukwila', state: 'WA', zip: '98188', geo: { lat: 47.4577792, lng: -122.2587734 } },
  },

  'kent-station': {
    otSlug: 'dukes-seafood-kent',
    orderUrl: "https://order.online/store/duke's-seafood-kent-146200/?hideModal=true&pickup=true",
    title: "Duke's Seafood Kent Station — A Kent Locals Favorite",
    metaDescription: "Duke's Seafood Kent Station: a locals favorite with happy hour twice a day, a family-friendly dining room, a patio, and free parking. Takeout & delivery across the Kent Valley.",
    line: 'A Kent locals favorite',
    lede: 'Happy hour twice a day, a family-friendly dining room, and a patio for warm days.',
    photo: '/images/kent-dining-room.jpg',
    photoAlt: 'Wooden booths, tall windows and the bar at Duke\u2019s Kent Station',
    card: ['In the Kent Valley.', 'A patio, free parking all through the center, and happy hour twice a day.'],
    about: {
      heading: ['Family-friendly, in ', 'Kent Station'],
      paras: [
        'Duke\u2019s Kent Station opened in 2005, near the Green River campus and the ShoWare Center. Shoppers, event crowds, and neighbors have filled the dining room and the patio since.',
        'Takeout and delivery serve Kent and the Kent Valley, including DoorDash and online ordering.',
      ],
    },
    shots: [
      { src: '/images/kent-patio.jpg', alt: 'A server setting down a drink at a table on the patio', ratio: 0.667 },
      { src: '/images/kent-entrance-day.jpg', alt: 'The entrance to Duke\u2019s Kent Station, with palm trees and blue-checked banners', ratio: 1 },
      { src: '/images/kent-host-stand.jpg', alt: 'The dining room, seen from the host stand', ratio: 1.5 },
    ],
    menuPhoto: '/images/burger-sweet-potato-fries.jpg',
    menuPhotoAlt: 'A bacon sandwich on a bun with sweet potato fries and ranch',
    parking: 'Free parking throughout Kent Station',
    gettingHere: 'Outdoor patio, takeout and delivery across the Kent Valley',
    events: {
      aside: 'Family-friendly group dining in Kent Station, for up to 20 guests.',
      intro: [
        'Duke\u2019s Kent Station welcomes groups, families, and celebrations in a relaxed, family-friendly room.',
        'Ask us about group bookings and patio seating for your party.',
      ],
      rooms: [
        { name: 'One big table', facts: 'Up to 12 guests, group dining', desc: 'Everyone at a single table in a relaxed, family-friendly room.' },
        { name: 'Tables side by side', photo: '/images/kent-tables.jpg', alt: 'A round table and booths set for dinner in the Kent Station dining room', facts: 'Up to 20 guests, group dining', desc: 'Several tables in the same area, plus a patio for warm days.' },
      ],
      contact: { name: 'Hayley', email: 'hayley@dukesseafood.com' },
    },
    address: ['240 W Kent Station St', 'Kent, WA 98032'],
    phone: '(253) 850-6333',
    phoneHref: '2538506333',
    mapsQuery: '240+W+Kent+Station+St+Kent+WA+98032',
    nap: { street: '240 West Kent Station Street', city: 'Kent', state: 'WA', zip: '98032', geo: { lat: 47.3854223, lng: -122.2353512 } },
  },
};

// One order everywhere: booking form, homepage, locations page and footer.
export const LOCATION_SLUGS = RESERVE_LOCATIONS.map((l) => l.slug);
export const getLocation = (slug) => (PAGES[slug] ? { ...reserveLocation(slug), ...PAGES[slug] } : undefined);
export const LOCATION_LIST = LOCATION_SLUGS.map(getLocation);

export const directionsUrl = (loc) => `https://maps.google.com/?q=${loc.mapsQuery}`;
