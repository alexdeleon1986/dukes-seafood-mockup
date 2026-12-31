// Page content for the six Duke's restaurants. Names, OpenTable IDs and Friday
// and Saturday closing times come from lib/reserve.js, so the booking form and
// the pages can't disagree.
//
// Alki / West Seattle (closed April 2025) is intentionally absent.
// Addresses, phones and coordinates: Google Business Profile, June 10, 2026.
// Hours: Duke's location pages, December 24, 2026.
// Ordering links: dukesseafood.com/locations/, December 24, 2026.

import { RESERVE_LOCATIONS, reserveLocation } from '@/lib/reserve';

const PAGES = {
  bellevue: {
    otSlug: 'dukes-seafood-bellevue',
    orderUrl: "https://order.online/store/duke's-seafood-bellevue-189253/?hideModal=true&pickup=true",
    title: "Duke's Seafood Bellevue — Lincoln Square South, Downtown Bellevue",
    metaDescription: "Duke's Seafood in downtown Bellevue at Lincoln Square South. Wild Pacific seafood, happy hour daily, private dining, and a full bar. Reserve a table.",
    line: 'Pacific seafood, upstairs at Lincoln Square South',
    lede: 'There\u2019s a long bar lit by ship lanterns, a view over downtown, and three hours of free validated parking, which in this part of Bellevue is practically a special.',
    photo: '/images/bellevue-bar.jpg',
    photoAlt: 'The long wooden bar and booths at Duke\u2019s Bellevue, lit by ship lanterns',
    card: ['Lincoln Square South.', 'Second-floor dining room, downtown views.'],
    about: {
      heading: ['Twenty-three years later, we came ', 'back to Bellevue'],
      paras: [
        'The first Duke\u2019s Bellevue opened in 1978, and we lost the lease in 1994. This one opened in 2017 on the second floor of Lincoln Square South, with three rooms for parties and the same menu you\u2019ll find at every Duke\u2019s.',
        'Walk-ins are always welcome, in the bar and in the dining room. On a Friday or Saturday night, though, we\u2019d book ahead.',
      ],
    },
    menuPhoto: '/images/oysters-on-ice.jpg',
    menuPhotoAlt: 'Oysters on ice at the seafood counter',
    parking: 'Free validated parking for 3 hours in the Lincoln Square garage',
    gettingHere: '3 minutes from Bellevue Downtown Light Rail',
    events: {
      aside: 'Three rooms in downtown Bellevue, from a 24-guest private room to a 45-guest reception space.',
      intro: [
        'We have rooms here for the corporate event, the birthday, the anniversary, and the family reunion that gets bigger every year. They come with views of downtown Bellevue, free validated parking, and the same menu as the dining room.',
        'For larger parties, we can also set aside semi-private space in the main dining room.',
      ],
      rooms: [
        { name: 'Copper River Room', photo: '/images/room-copper-river.jpg', alt: 'A long table set for a group in a red-walled private room with windows over downtown Bellevue', facts: 'Up to 24 guests, private', desc: 'We can set it up boardroom, party, or reception style, and there\u2019s a 75-inch smart TV if somebody has slides.' },
        { name: 'Dungeness Crab Room', photo: '/images/room-dungeness-crab.jpg', alt: 'Booths and high tables beside the bar, under wooden boats hung from the ceiling', facts: 'Up to 35 guests, semi-private', desc: 'It\u2019s just off the bar and shares some of its energy, for a lively party that still wants its own room.' },
        { name: 'Moby Duke Room', photo: '/images/room-moby-duke.jpg', alt: 'Long tables set for a group, with standing tables beyond them', facts: 'Up to 45 guests, semi-private or reception', desc: 'This is our largest space in Bellevue, with enough room for a cocktail-style reception.' },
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
    lede: 'On a clear day, the deck gets you Commencement Bay, Puget Sound, and Mount Rainier without leaving your seat. On a gray one, there\u2019s chowder.',
    photo: '/images/tacoma-pier.jpg',
    photoAlt: 'Duke\u2019s Tacoma from above, on its pier over the water with blue umbrellas along the deck',
    card: ['Ruston Way.', 'The water at your shoulder, Mount Rainier in the window.'],
    about: {
      heading: ['Built on pilings, right out ', 'over Puget Sound'],
      paras: [
        'We opened on Ruston Way in 2006, and it wasn\u2019t a smooth start. Duke ran a letter to guests in the Tacoma newspaper, and so many people came to dinner that we couldn\u2019t keep up with them. It took a while to win everyone\u2019s confidence back, but we did learn how to handle a crowd.',
        'The menu is the one you\u2019ll find at every Duke\u2019s, down to the grass-fed burgers and the award-winning chowder. The deck and the dining room both take groups, for birthdays, business lunches, and dinners that run long, and walk-ins are welcome in the bar and the dining room.',
      ],
    },
    menuPhoto: '/images/chowder-table.jpg',
    menuPhotoAlt: 'A bowl of chowder with a citrus cocktail and a basket of bread',
    parking: 'Free parking in our own lot, entrance on Ruston Way',
    gettingHere: 'Outdoor deck facing Commencement Bay and Mount Rainier',
    events: {
      aside: 'Waterfront group dining on Ruston Way, for up to 16 guests.',
      intro: [
        'Bring us your birthday, your business lunch, or the whole family, and we\u2019ll supply Commencement Bay. Parking is free in our own lot.',
        'Groups can sit out on the deck or in the dining room; talk to us about which suits your party.',
      ],
      rooms: [
        { name: 'Main-floor alcove', facts: 'Up to 16 guests, group dining', desc: 'Three tables together in their own corner of the main floor, over the water.' },
        { name: 'Waterfront deck', photo: '/images/tacoma-deck.jpg', alt: 'Tables under blue umbrellas on the deck, with the bay behind them', facts: 'Outdoors, seasonal', desc: 'You\u2019re looking across Commencement Bay to Mount Rainier out here, whenever the weather lets us.' },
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
    lede: 'The view is the whole point here. From the second-floor dining room and deck, you\u2019re looking straight out over the lake, the marina, and the Seattle skyline.',
    photo: '/images/lake-union-deck.jpg',
    photoAlt: 'Guests at tables along the covered deck at Duke\u2019s South Lake Union, beside the marina',
    card: ['On the water.', 'Front-row Lake Union and skyline views, minutes from downtown.'],
    about: {
      heading: ['We gave this building ', 'a second try'],
      paras: [
        'Duke knew the building already. In 1990 he opened a white-tablecloth restaurant here called Duke\u2019s Yacht Club, and by his own account it was not a hit. (Guests made it plain that they liked the Chowder House better.) In 2019 we moved back in, took the second floor, and brought the chowder with us.',
        'The deck catches the afternoon sun, the streetcar stops at the door, and downtown, Capitol Hill, and Queen Anne are all a few minutes away. There\u2019s easy parking, too.',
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
        'When we moved up the lake to a bigger place in 2019, we made sure it had room for parties.',
        'Tell our team whether it\u2019s work or a celebration (or a bit of both), and they\u2019ll help you set up the room.',
      ],
      rooms: [
        { name: 'The Cabin', photo: '/images/room-cabin.jpg', alt: 'Four long tables set in a red-walled room with windows on two sides', facts: 'Semi-private, flexible layouts', desc: 'It\u2019s a space of your own overlooking Lake Union and the marina, and we\u2019ll arrange it to suit the occasion.' },
        { name: 'Waterfront deck', photo: '/images/lake-union-deck-table.jpg', alt: 'A table set for five on the deck, beside the marina', facts: 'Outdoors, seasonal', desc: 'When it\u2019s warm out, your group can sit up here above the marina.' },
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
    line: 'Across from the lake since 1990',
    lede: 'Walk around the lake first or eat first. Either way, the patio is right across from the water, and you\u2019ve earned the chowder.',
    photo: '/images/green-lake-patio.jpg',
    photoAlt: 'Guests on the patio at Duke\u2019s Green Lake, under blue umbrellas and palm trees',
    card: ['A neighborhood favorite.', 'Family-friendly dining and a patio across from the lake, open most of the year.'],
    about: {
      heading: ['Half of Seattle ', 'walks past our patio'],
      paras: [
        'We opened here in 1990, with umbrellas on the patio and a steady parade of walkers and cyclists to look at. It\u2019s a family-friendly neighborhood restaurant all year. Then summer comes, the patio fills up, and everybody else remembers there\u2019s a lake here. (Those are palm trees, and yes, this is Seattle.)',
        'Staying in? Takeout and delivery, DoorDash included, cover Green Lake, Greenwood, Ravenna, Wallingford, Phinney Ridge, and the neighborhoods around them.',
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
        'We can put twelve of you at one big table, or up to twenty at a few tables side by side.',
        'Call us with a date, and if it\u2019s warm out, ask about the patio.',
      ],
      rooms: [
        { name: 'One big table', facts: 'Up to 12 guests, group dining', desc: 'Everyone sits together, with a view over the Green Lake loop.' },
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
    lede: 'When your feet give out after a day at the mall, we have somewhere to sit, along with wild seafood, a full bar, and a big patio.',
    photo: '/images/southcenter-awning.jpg',
    photoAlt: 'The front of Duke\u2019s Southcenter, with a blue-checked awning over the patio',
    card: ['Westfield Southcenter.', 'Full menu, full bar, easy from anywhere south of Seattle.'],
    about: {
      heading: ['Put the shopping bags down and ', 'stay a while'],
      paras: [
        'We opened in 2008 with weary shoppers in mind. We didn\u2019t expect some of our guests to start coming to the mall for us, but Duke says they do.',
        'It\u2019s the same menu you\u2019ll find at every Duke\u2019s, for lunch or dinner, with plenty of parking right outside and room for a crowd when you\u2019re celebrating.',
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
        'Between two semi-private rooms, the lounge, and a big patio for warm days, we have a spot for the business lunch, the birthday, or the whole company.',
        'Tell our team how many are coming, and they\u2019ll help you choose.',
      ],
      rooms: [
        { name: 'The smaller room', photo: '/images/room-southcenter-small.jpg', alt: 'A narrow room set for a group under a ship\u2019s wheel light', facts: 'Up to 22 guests, semi-private', desc: 'It\u2019s a good size for a business lunch, a celebration, or a smaller group dinner.' },
        { name: 'Clam Digger Room', photo: '/images/room-clam-digger.jpg', alt: 'Rows of tables set for a big group, with nautical charts on the wall', facts: 'Up to 50 guests, semi-private', desc: 'This is the big one, for receptions, company parties, and birthdays with long guest lists.' },
        { name: 'The lounge', photo: '/images/southcenter-lounge.jpg', alt: 'Leather armchairs around a low table by the entrance', facts: 'Small parties', desc: 'Leather armchairs and a low table, for the kind of party that\u2019s mostly catching up.' },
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
    line: 'In Kent Station, near the ShoWare Center',
    lede: 'Come early for happy hour, stay for dinner, and don\u2019t worry about the car. Parking\u2019s free all through Kent Station.',
    photo: '/images/kent-dining-room.jpg',
    photoAlt: 'Wooden booths, tall windows and the bar at Duke\u2019s Kent Station',
    card: ['In the Kent Valley.', 'A patio, free parking all through the center, and happy hour twice a day.'],
    about: {
      heading: ['Dinner before the show, ', 'or instead of it'],
      paras: [
        'We\u2019re near the ShoWare Center and the Green River campus, and shoppers, event crowds, and neighbors have been filling the dining room and the patio since we opened in 2005. It\u2019s a family-friendly room with a kids\u2019 menu, so bring everybody.',
        'Staying in? Order online or through DoorDash, and takeout and delivery cover Kent and the Kent Valley.',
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
        'Twelve of you will fit around one big table, and we can seat up to twenty at a few tables side by side.',
        'Get in touch with a date in mind, and ask about the patio once it warms up.',
      ],
      rooms: [
        { name: 'One big table', facts: 'Up to 12 guests, group dining', desc: 'Everybody\u2019s at the same table, grandparents and toddlers included.' },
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
