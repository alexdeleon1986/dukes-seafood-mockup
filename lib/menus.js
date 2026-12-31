// Menu hub, menus and notices: the STATIC FALLBACK for the Google Sheet
// ("Duke's Seafood: Website Menus (LIVE)"). The site normally reads the sheet;
// this copy only renders if the sheet read fails, so it has to stay complete.
//
// GENERATED from migration/menus/*.csv by scripts/menus-from-csv.py. Edit the
// CSVs (which match the sheet's tabs), then regenerate.
// Source: Duke's printed November 2026 menus, read December 24, 2026.

export const MENU_HUB = [
  {
    "slug": "lunch-dinner-menu",
    "name": "Lunch & Dinner",
    "blurb": "Wild seafood, grass-fed burgers, and award-winning chowders. Served daily, 11am to close."
  },
  {
    "slug": "happy-hour-menu",
    "name": "Happy Hour",
    "blurb": "Full-size portions, better prices. 3 to 6pm and 9pm to close, seven days a week."
  },
  {
    "slug": "drinks-menu",
    "name": "Drinks",
    "blurb": "Duketails, Northwest beer on draft, and a wine list heavy on Washington boutique wineries."
  },
  {
    "slug": "gluten-free-menu",
    "name": "Gluten Free",
    "blurb": "Every item Duke's marks GF on its current menus."
  },
  {
    "slug": "kids-menu",
    "name": "Kids",
    "blurb": "Smaller plates for younger guests, served all day."
  },
  {
    "slug": "dessert-menu",
    "name": "Dessert",
    "blurb": "Marionberry pie, Peerless Pier Pie, and Lopez Island Creamery ice cream."
  },
  {
    "slug": "specials",
    "name": "Chef Bill's Specials",
    "blurb": "Chef Bill's current specials, plus weekday lunch specials."
  }
];

export const MENUS = {
  "lunch-dinner-menu": {
    "name": "Lunch & Dinner",
    "note": "Served daily, 11am to close, at all six Duke's restaurants.",
    "groups": [
      {
        "title": "Appeteasers & Shared Plates",
        "items": [
          {
            "name": "Heirloom Masa Dusted Calamari",
            "price": "$19.90",
            "desc": "Flash fried and buttermilk marinated, tequila lime aioli and hot honey sauces"
          },
          {
            "name": "Coco Loco Prawns",
            "price": "$19.90",
            "desc": "Coconut encrusted Wild Mexican Prawns, homemade sweet chili sauce"
          },
          {
            "name": "Wondrous Wild Salmon Bites",
            "price": "$22.90",
            "desc": "Bite-sized and flash fried with wasabi and chipotle aioli for dipping"
          },
          {
            "name": "Clam Lover's Steamer Clams",
            "price": "$21.90",
            "desc": "Steamer clams with butter, garlic and white wine, fresh basil, rosemary bread"
          },
          {
            "name": "Dungeness Crab \"Un\"Cake",
            "price": "$27.90",
            "desc": "Lots of Dungeness Crab, cake not so much, with zesty lime aioli"
          },
          {
            "name": "Lobster Risotto Bites",
            "price": "$22.90",
            "desc": "Arborio rice, imported cheeses, flash fried, served with tomato basil cream and dressed arugula"
          },
          {
            "name": "Dungeness Crab Dip",
            "price": "$24.90",
            "desc": "Havarti, Boursin cheese, roasted garlic, spinach, Walla Walla sweet onions & dipping chips",
            "gf": true
          },
          {
            "name": "Wildly Delicious Alaska Salmon Sliders",
            "price": "$19.90",
            "desc": "Rosemary bread, almond pesto, sliced tomato*"
          },
          {
            "name": "Finger Lickin' Chicken Strips",
            "price": "$17.90",
            "desc": "Organic, non-GMO, free-range chicken breast, buttermilk marinated with honey mustard"
          }
        ]
      },
      {
        "title": "Tiny Bites",
        "items": [
          {
            "name": "Smoked Salmon Deviled Egg",
            "price": "$8.90",
            "desc": "Smoked Wild Alaska Salmon, fresh dill, capers",
            "gf": true
          },
          {
            "name": "Dungeness Crabby Deviled Egg",
            "price": "$9.90",
            "desc": "Cage-free local egg with fresh Dungeness Crab",
            "gf": true
          },
          {
            "name": "Maple Bacon Seafood Bites",
            "price": "$9.90",
            "desc": "Nitrite-free bacon wrapped Wild Mexican Prawn & Alaska Weathervane Scallop with an herb maple butter sauce",
            "gf": true
          },
          {
            "name": "Chilled Prawn Cocktail Veracruz",
            "price": "$11.90",
            "desc": "Served ceviche style with herb marinated, grilled and chopped Wild Mexican Pacific Prawns, cucumber pico, tomato",
            "gf": true
          }
        ]
      },
      {
        "title": "Champion Chowders",
        "items": [
          {
            "name": "Award Winning Clam Chowder",
            "price": "Small bowl $16.90 | Large bowl $21.90 | Tureen $26.90",
            "desc": "All natural, New England style with nitrite-free bacon, creamy and herby",
            "gf": true
          },
          {
            "name": "Wild Alaska Smoked Salmon Chowder",
            "price": "Small bowl $16.90 | Large bowl $21.90 | Tureen $26.90",
            "desc": "Duke's custom smoked Wild Alaska Coho Salmon with dill, fresh herbs, baby red potatoes",
            "gf": true
          },
          {
            "name": "Lobster Mobster Pernod Chowder",
            "price": "Small bowl $16.90 | Large bowl $21.90 | Tureen $26.90",
            "desc": "Cold Water Nova Scotia Lobster meat, Argentinean Red Shrimp, sweet potatoes",
            "gf": true
          },
          {
            "name": "North By Northwest Seafood Chowder",
            "price": "Small bowl $16.90 | Large bowl $21.90 | Tureen $26.90",
            "desc": "Wild Alaska Salmon, Halibut & Cod, Steamer Clams, cioppino style",
            "gf": true
          },
          {
            "name": "Dinghy Sized Chowder Samplers",
            "price": "Single $5.40 | Double $9.90 | Triple $14.90 | Quad $18.90",
            "desc": "",
            "gf": true
          },
          {
            "name": "Vegan Veggie Stew",
            "price": "$24.90",
            "desc": "Sautéed vegetables, caramelized peppers and onions, organic roasted potatoes, garlic, organic herbs, in a roasted tomato broth",
            "gf": true,
            "veg": true
          },
          {
            "name": "Sourdough Bread Bowl",
            "price": "Add $3.90",
            "desc": "With any chowder. Not gluten free"
          }
        ]
      },
      {
        "title": "Sumptuous Salads & Seafood Salads",
        "items": [
          {
            "name": "Cosmic Wild Mixed Greens Salad",
            "price": "Starter $16.90 | Entree $21.90",
            "desc": "Organic mixed greens, Rogue Creamery bleu cheese crumbles, Cosmic Crisp WA apples, Amy's candied pecans, tarragon vinaigrette",
            "gf": true,
            "veg": true
          },
          {
            "name": "Sweet Caper Spinach Salad",
            "price": "Starter $16.90 | Entree $21.90",
            "desc": "Baby spinach, sweet caper vinaigrette, nitrite-free bacon, toasted almonds, chopped egg, diced tomatoes, Parmesan/Asiago",
            "gf": true
          },
          {
            "name": "All Hail Caesar Salad",
            "price": "Starter $16.90 | Entree $21.90",
            "desc": "Fresh romaine chopped in house daily, Parmesan/Asiago, homemade Caesar dressing, garlic sourdough croutons",
            "veg": true
          },
          {
            "name": "Wild & Bleu Blackened Salmon Salad",
            "price": "Half $27.90 | Full $36.90",
            "desc": "Lightly blackened Wild Salmon with Oregon blueberries, Rogue Creamery bleu cheese, Amy's candied pecans, organic field greens and romaine, bleu cheese dressing*",
            "gf": true
          },
          {
            "name": "\"Un\"Chopped Seafood Salad",
            "price": "Half $29.90 | Full $36.90",
            "desc": "Skewered and seared Wild Alaska Weathervane Scallops and Wild Mexican Prawns, fresh romaine and Napa cabbage, with cashews, avocado, tomato, feta, garlic-basil-lemon-olive oil dressing. Try it Duke's way, chopped and tossed",
            "gf": true
          },
          {
            "name": "Dungeness Crab & Prawn Louie Louie",
            "price": "$36.90",
            "desc": "Fresh Dungeness Crab and chilled Wild Mexican Pacific Prawns with fresh chopped romaine and iceberg, with Duke's 2000 island dressing, asparagus, cucumbers and heirloom tomato, pickled red onions and sweet peppers, avocado and deviled egg",
            "gf": true
          }
        ]
      },
      {
        "title": "Add to Any Salad",
        "items": [
          {
            "name": "Wild Alaska Salmon*",
            "price": "$16.90",
            "desc": ""
          },
          {
            "name": "Fresh Dungeness Crab",
            "price": "$18.90",
            "desc": ""
          },
          {
            "name": "Organic Chicken",
            "price": "$12.90",
            "desc": ""
          },
          {
            "name": "Prawn & Scallop Skewer",
            "price": "$14.90",
            "desc": ""
          },
          {
            "name": "Crab \"Un\"Cake",
            "price": "$21.90",
            "desc": ""
          },
          {
            "name": "Nova Scotia Lobster",
            "price": "$14.90",
            "desc": ""
          }
        ]
      },
      {
        "title": "Fish & Chips",
        "items": [
          {
            "name": "Oh My Cod! Fish & Chips",
            "price": "2 Pc $38.90 | 1 Pc $29.90",
            "desc": "Alaska Pacific Cod lightly panko breaded and battered with local favorite beer, Manny's Pale Ale, homemade tartar and crispy homemade slaw"
          }
        ]
      },
      {
        "title": "Famous Fish Tacos",
        "items": [
          {
            "name": "Rockin' Rockfish Tacos",
            "price": "2 Tacos $38.90 | 1 Taco $29.90",
            "desc": "Alaska Wild Rockfish, sweet Thai chili marinade, sharp white cheddar, mango chutney, tequila lime aioli, cucumber pico de gallo"
          },
          {
            "name": "Unforgettable Sea Cod Tacos",
            "price": "2 Tacos $38.90 | 1 Taco $29.90",
            "desc": "Lightly blackened Alaska Pacific Cod with feta, tequila lime aioli, avocado, Napa cabbage, cucumber pico de gallo"
          }
        ]
      },
      {
        "title": "Combo Wombos",
        "items": [
          {
            "name": "Oh My Cod! Fish & Chips Combo",
            "price": "2 Pc $46.90 | 1 Pc $38.90",
            "desc": "Alaska Pacific Cod, cup of Award-Winning Clam Chowder, homemade tartar"
          },
          {
            "name": "Rockin' Rockfish Taco Combo",
            "price": "$38.90",
            "desc": "One Alaska Wild Rockfish Taco, cup of Award-Winning Clam Chowder"
          },
          {
            "name": "Unforgettable Sea Cod Taco Combo",
            "price": "$38.90",
            "desc": "One Unforgettable Sea Cod Taco, cup of Award-Winning Clam Chowder"
          },
          {
            "name": "Seattle's Best Crab Cake Sandwich Combo",
            "price": "$41.90",
            "desc": "Dungeness Crab \"Un\"Cake on locally made bun, sweet potato fries, Lobster Mobster Chowder"
          },
          {
            "name": "Award Winning Chowder & Salad Combo",
            "price": "$29.90",
            "desc": "Choose a starter Cosmic Wild Mixed Greens, Sweet Caper Spinach Salad, or All Hail Caesar Salad, with a cup of Award-Winning Clam Chowder"
          }
        ]
      },
      {
        "title": "Wild Succulent Salmon",
        "items": [
          {
            "name": "Colonel Mustard Wild Salmon",
            "price": "$45.90",
            "desc": "Pan seared Wild Alaska Salmon with organic herbs, served with a French Dijon cream sauce*",
            "gf": true
          },
          {
            "name": "Off the Hook Stuffed Wild Salmon",
            "price": "$48.90",
            "desc": "Stuffed with Crab, Wild Mexican Prawns, imported cheeses, basil almond pesto, lemon beurre blanc*"
          },
          {
            "name": "Tantalizing Silky Pan Seared Salmon",
            "price": "$46.90",
            "desc": "Ginger and basil encrusted, pan seared with organic fresh herbs and Grand Marnier with a balsamic infused beurre blanc*",
            "gf": true
          },
          {
            "name": "Duke's Favorite Pasta with Wild Salmon",
            "price": "$45.90",
            "desc": "Lightly blackened Wild Alaska Salmon on tagliatelle pasta with basil, garlic cream, caramelized bell peppers and onions*"
          }
        ],
        "note": "Dukeworthy™ Wild Coho Salmon from the cold, pristine waters of Alaska"
      },
      {
        "title": "Heavenly Halibut",
        "items": [
          {
            "name": "Crab & Prawn Stuffed Just For The Halibut",
            "price": "$51.90",
            "desc": "Fresh Kodiak Island Halibut stuffed with Crab, Wild Mexican Prawns, imported cheeses, basil almond pesto, lemon beurre blanc"
          },
          {
            "name": "It's So Dreamy Parmesan Halibut",
            "price": "$49.90",
            "desc": "Parmesan/Asiago encrusted fresh Kodiak Island Halibut with a lemon caper butter sauce",
            "gf": true
          }
        ]
      },
      {
        "title": "Luxurious Lobster",
        "items": [
          {
            "name": "Lavish Lobster Roll",
            "price": "$38.90",
            "desc": "Tossed with creamy lemon mayo and a hint of Old Bay seasoning on butter grilled soft brioche roll"
          },
          {
            "name": "Lobster & Seafood Cavatappi Mac 'N Cheese",
            "price": "$42.90",
            "desc": "Nova Scotia Lobster meat, Wild Alaska Salmon, Halibut and Cod in a rich and creamy imported gruyere, parmesan and asiago cheese sauce"
          },
          {
            "name": "Crab Stuffed Cold Water Lobster Tail",
            "price": "$48.90",
            "desc": "Nova Scotia Lobster tail stuffed with Crab, Wild Mexican Prawns and imported cheeses"
          }
        ],
        "note": "From the cold, pristine waters of Nova Scotia"
      },
      {
        "title": "Wild Shellfish",
        "items": [
          {
            "name": "Stuffed and Puffed Jumbo Prawns",
            "price": "$36.90",
            "desc": "Stuffed with Crab, Wild Mexican Prawns, imported cheeses, with basil almond pesto, lemon beurre blanc"
          },
          {
            "name": "Dungeness Crab \"Un\"Cakes",
            "price": "$52.90",
            "desc": "Lots of Dungeness Crab, cake not so much, with zesty lime aioli"
          },
          {
            "name": "Prawn, Scallop & Crab \"Un\"Cake Mixed Grill",
            "price": "$44.90",
            "desc": "Dungeness Crab \"Un\"Cake, skewered Alaska Weathervane Scallops & Wild Mexican Prawns"
          }
        ]
      },
      {
        "title": "Grass Fed Burgers",
        "items": [
          {
            "name": "The Duke Cheeseburger",
            "price": "$26.90",
            "desc": "Tillamook extra sharp white cheddar, bibb lettuce, sliced tomato, onion, homemade mayo*"
          },
          {
            "name": "North of California Burger",
            "price": "$28.90",
            "desc": "Fresh avocado, nitrite-free bacon, Havarti cheese, bibb lettuce, onion, tomato, chipotle aioli*"
          }
        ],
        "note": "Royal Ranch exclusive \"Royal Range\" premium graded grass-fed beef"
      },
      {
        "title": "Gourmet Sandwiches",
        "items": [
          {
            "name": "Savory Chipotle Wild Salmon Sandwich",
            "price": "$34.90",
            "desc": "Wild Alaska Salmon on rosemary bread with nitrite-free bacon, fresh avocado and tomato, chipotle aioli*"
          },
          {
            "name": "Seattle's Best Crab Cake Sandwich",
            "price": "$34.90",
            "desc": "Dungeness Crab \"Un\"Cake on locally made bun, melted Havarti, nitrite-free bacon, chipotle aioli, avocado, tomato and bibb lettuce"
          },
          {
            "name": "Screaming Good Grilled Chicken Sandwich",
            "price": "$26.90",
            "desc": "Organic, non-GMO, free-range grilled chicken breast on rosemary bread, bacon, avocado, tomato, mayo, Tillamook extra sharp white cheddar and Havarti"
          }
        ]
      }
    ]
  },
  "happy-hour-menu": {
    "name": "Happy Hour",
    "note": "Daily, 3 to 6pm and 9pm to close, in the bar and on the deck.",
    "groups": [
      {
        "title": "In House Infusions",
        "items": [
          {
            "name": "Duke's Famous Bloody Mary",
            "price": "$3 OFF",
            "desc": "New Amsterdam vodka infused with garlic and onions, black peppercorns, bell peppers, lemons and limes, mixed with Demitri's All-Natural Bloody Mary Seasoning, garnished with two jumbo prawns"
          },
          {
            "name": "Cucumber Mojito",
            "price": "$3 OFF",
            "desc": "Three Olives vodka infused for 3 days with cucumber, muddled with fresh mint, limes and cucumber, with a splash of homemade sour and soda"
          }
        ]
      },
      {
        "title": "Must Have Mules",
        "items": [
          {
            "name": "Tito's Texas Mule",
            "price": "$3 OFF",
            "desc": "Tito's Handmade vodka with fresh limes"
          },
          {
            "name": "Sunny Slope Nectarine Mule",
            "price": "$3 OFF",
            "desc": "44° North Sunnyslope Nectarine vodka with fresh limes and a hint of basil"
          }
        ],
        "note": "Served with Cock 'n Bull Ginger Beer"
      },
      {
        "title": "Marvelous Margs",
        "items": [
          {
            "name": "Perfecto Cristalino Margarita",
            "price": "$3 OFF",
            "desc": "Dobel Diamante Cristalino tequila, Cointreau, splash of homemade sour, major lime squeeze, salted rim, served on the rocks"
          },
          {
            "name": "Blood Orange Margarita",
            "price": "$3 OFF",
            "desc": "Milagro 100% Agave Reposado tequila, Solerno Blood Orange liqueur, fresh lime and orange, homemade sour, red sugar and salted rim, on the rocks"
          },
          {
            "name": "Paloma Margarita",
            "price": "$3 OFF",
            "desc": "LALO 100% Agave Azul Blanco tequila with homemade sour and Giffard Grapefruit liqueur, splash of organic grapefruit juice, on the rocks, salted rim"
          }
        ]
      },
      {
        "title": "Bourbon & Brown",
        "items": [
          {
            "name": "Duke's Kentucky Manhattan",
            "price": "$3 OFF",
            "desc": "Buffalo Trace aged bourbon stirred with Carpano Antica, Bigallet Amer with natural cherries, served \"up\""
          },
          {
            "name": "Elijah Craig Old Fashioned",
            "price": "$3 OFF",
            "desc": "Elijah Craig Single Barrel Selection, Regan's orange bitters, oversized ice cube"
          },
          {
            "name": "Woodinville Whiskey Sour",
            "price": "$3 OFF",
            "desc": "Woodinville Whiskey Co. bourbon barrel program selection with toasted Applewood staves, homemade sour. *Made with raw egg white"
          }
        ]
      },
      {
        "title": "Classic Cocktails",
        "items": [
          {
            "name": "Not for Long Island Iced Tea",
            "price": "$3 OFF",
            "desc": "Ketel One vodka, Diplomatico Rum Reserva Exclusiva and Deep Eddy Sweet Tea vodka, fresh lemons, splash of lemonade, cola"
          },
          {
            "name": "Oh Mai Tai!",
            "price": "$3 OFF",
            "desc": "Frigate 8 year rum, Cointreau, fresh lime, pineapple and orange juice, float of The Kraken Black Spiced Rum"
          }
        ]
      },
      {
        "title": "Lively Libations",
        "items": [
          {
            "name": "Blueberry Lemon Drop",
            "price": "$3 OFF",
            "desc": "Smirnoff Blueberry vodka, fresh lemon, Oregon \"Duke\" variety blueberries, lemonade, sugared rim"
          },
          {
            "name": "Grapefruit Nirvana",
            "price": "$3 OFF",
            "desc": "Deep Eddy Grapefruit vodka with all natural agave nectar, muddled fresh grapefruit, splash of fresh squeezed lemonade, ½ sugared rim"
          },
          {
            "name": "The Duke & The King",
            "price": "$3 OFF",
            "desc": "Hendrick's Botanical gin with Giffard Wild Elderflower liqueur, homemade sour and fresh basil, vigorously shaken and served \"up\""
          },
          {
            "name": "Refreshing Gin Splash",
            "price": "$3 OFF",
            "desc": "Local Kur Gin with Aperol, Giffard Elderflower liqueur, homemade sour and orange rosemary simple syrup, shaken and served on ice"
          }
        ]
      },
      {
        "title": "Can't Miss Martinis",
        "items": [
          {
            "name": "3 John's Martini",
            "price": "$3 OFF",
            "desc": "Ketel One Citroen vodka, DukeWorthy™ pour, shaken and served \"up\" with a lemon twist"
          },
          {
            "name": "Tito's Classic Martini",
            "price": "$3 OFF",
            "desc": "Tito's Handmade vodka, made in the USA, shaken and served \"up\" with a wave of vermouth"
          },
          {
            "name": "Seattle's Epic Espresso Martini",
            "price": "$3 OFF",
            "desc": "Do Epic Sh*t vodka, extra shaken with fresh cold brew, Browne Vanilla Bean Whiskey and Cantera Negra Café coffee liqueur"
          }
        ]
      },
      {
        "title": "Bubbles",
        "items": [
          {
            "name": "Prosecco, LaMarca, split (187ml)",
            "price": "$2 OFF",
            "desc": "Veneto Region, Italy"
          },
          {
            "name": "Sparkling, Treveri Brut, flute",
            "price": "$2 OFF",
            "desc": "Yakima Valley, WA"
          },
          {
            "name": "Sparkling Rosé, Lucien Albrecht, flute",
            "price": "$2 OFF",
            "desc": "Alsace Region, France"
          }
        ]
      },
      {
        "title": "Wine by the Glass",
        "items": [
          {
            "name": "Any wine by the glass",
            "price": "$3 OFF",
            "desc": "Choose any of our current wines by the glass on our menu, 6oz or 9oz"
          }
        ]
      },
      {
        "title": "Well Drinks, Seltzers & Draft Beer",
        "items": [
          {
            "name": "Well drinks",
            "price": "$2 OFF",
            "desc": ""
          },
          {
            "name": "Seltzers",
            "price": "$2 OFF",
            "desc": ""
          },
          {
            "name": "Draft beer",
            "price": "$2 OFF",
            "desc": ""
          },
          {
            "name": "Pacifico Bucket",
            "price": "$19.90",
            "desc": "4 cold bottles"
          }
        ]
      },
      {
        "title": "Appeteasers & Shared Plates",
        "items": [
          {
            "name": "Heirloom Masa Dusted Calamari",
            "price": "$3 OFF",
            "desc": "Flash fried and buttermilk marinated, tequila lime aioli and hot honey sauces"
          },
          {
            "name": "Wondrous Wild Salmon Bites",
            "price": "$3 OFF",
            "desc": "Bite-sized and flash fried with wasabi and chipotle aioli for dipping"
          },
          {
            "name": "Dungeness Crab \"Un\"Cake",
            "price": "$3 OFF",
            "desc": "Lots of Crab, cake not so much with homemade zesty lime aioli"
          },
          {
            "name": "Lobster Risotto Bites",
            "price": "$3 OFF",
            "desc": "Cold water Nova Scotia lobster meat with arborio rice, imported gruyere, parmesan and asiago cheeses, flash fried and served with tomato basil cream and dressed arugula"
          },
          {
            "name": "Finger Lickin' Chicken Strips",
            "price": "$3 OFF",
            "desc": "Organic, non-GMO, free-range chicken breast, buttermilk marinated with honey mustard"
          },
          {
            "name": "Coco Loco Prawns",
            "price": "$3 OFF",
            "desc": "Coconut encrusted Wild Mexican Prawns with homemade sweet chili sauce"
          },
          {
            "name": "Wildly Delicious Alaska Salmon Sliders",
            "price": "$3 OFF",
            "desc": "Served on bite-sized tasty Grand Central Baking rosemary bread, basil pesto and sliced tomato*"
          },
          {
            "name": "Dungeness Crab Dip",
            "price": "$3 OFF",
            "desc": "Havarti, Boursin cheese, roasted garlic, fresh spinach, Walla Walla sweet onions & dipping chips",
            "gf": true
          },
          {
            "name": "Clam Lover's Steamer Clams",
            "price": "$3 OFF",
            "desc": "Steamer clams with butter, garlic and white wine, fresh basil and grilled rosemary bread"
          }
        ]
      },
      {
        "title": "Tiny Bites",
        "items": [
          {
            "name": "Smoked Salmon Deviled Egg",
            "price": "$2 OFF",
            "desc": "Smoked Wild Alaska Salmon, fresh dill, capers with an herb maple butter sauce",
            "gf": true
          },
          {
            "name": "Dungeness Crabby Deviled Egg",
            "price": "$2 OFF",
            "desc": "Cage-free local egg with Dungeness Crab",
            "gf": true
          },
          {
            "name": "Maple Bacon Seafood Bites",
            "price": "$2 OFF",
            "desc": "Nitrite-free bacon wrapped Wild Mexican Prawns & Alaska Weathervane Scallop with an herb maple butter sauce",
            "gf": true
          },
          {
            "name": "Chilled Prawn Cocktail Veracruz",
            "price": "$2 OFF",
            "desc": "Served ceviche style with herb marinated, grilled and chopped Wild Mexican Pacific Prawns, cucumber pico, tomato",
            "gf": true
          }
        ]
      },
      {
        "title": "Champion Chowder",
        "items": [
          {
            "name": "Award Winning Clam Chowder",
            "price": "$3 OFF",
            "desc": "All natural, New England style with nitrite-free bacon, creamy and herby. Small bowl (6oz), large bowl (12oz) or tureen (18oz)",
            "gf": true
          },
          {
            "name": "Chowder Loaded Fries",
            "price": "$8.90",
            "desc": "Forks encouraged! Our crispy non-GMO fries meet their match, with Duke's Award Winning Clam Chowder over the top"
          }
        ]
      },
      {
        "title": "All Hail Caesar Salad",
        "items": [
          {
            "name": "Prize Winning Caesar Salad",
            "price": "$3 OFF",
            "desc": "Fresh romaine chopped in house daily, homemade croutons and Caesar dressing. Starter or entree",
            "veg": true
          }
        ]
      },
      {
        "title": "Grass Fed Burgers",
        "items": [
          {
            "name": "The Duke Cheeseburger",
            "price": "$5 OFF",
            "desc": "Tillamook extra sharp white cheddar, bibb lettuce, sliced tomato, onion, homemade mayo*"
          },
          {
            "name": "North of California Burger",
            "price": "$5 OFF",
            "desc": "Fresh avocado, nitrite-free bacon, Havarti cheese, bibb lettuce, onion, tomato, chipotle aioli*"
          }
        ],
        "note": "Royal Ranch exclusive \"Royal Range\" premium graded grass-fed beef"
      },
      {
        "title": "Tasty Sandwiches",
        "items": [
          {
            "name": "Seattle's Best Crab Cake Sandwich",
            "price": "$5 OFF",
            "desc": "Dungeness Crab \"Un\"Cake on locally made bun, melted Havarti, bacon, chipotle aioli, avocado, tomato and bibb lettuce"
          },
          {
            "name": "Savory Chipotle Wild Salmon Sandwich",
            "price": "$5 OFF",
            "desc": "Avocado, tomato, chipotle aioli, lettuce, and nitrite-free bacon on Grand Central Baking rosemary bread*"
          },
          {
            "name": "Screaming Good Grilled Chicken Sandwich",
            "price": "$5 OFF",
            "desc": "Organic, non-GMO, free-range grilled chicken breast on rosemary bread, mayo, nitrite-free bacon, avocado, tomato, melted Tillamook extra sharp white cheddar, Havarti"
          }
        ]
      }
    ]
  },
  "drinks-menu": {
    "name": "Drinks",
    "note": "Duketails, draft and bottled beer, and wines by the glass and bottle.",
    "groups": [
      {
        "title": "In House Infusions",
        "items": [
          {
            "name": "Duke's Famous Bloody Bloody Mary",
            "price": "$15.90",
            "desc": "New Amsterdam vodka infused with garlic and onions, black peppercorns, bell peppers, lemons and limes, mixed with Demitri's All-Natural Bloody Mary Seasoning, garnished with two jumbo prawns"
          },
          {
            "name": "Cucumber Mojito",
            "price": "$15.40",
            "desc": "Three Olives vodka infused for 3 days with cucumber, muddled with fresh mint, limes and cucumber, with a splash of homemade sour and soda, sugared rim"
          }
        ]
      },
      {
        "title": "Lively Libations",
        "items": [
          {
            "name": "Refreshing Gin Splash",
            "price": "$15.90",
            "desc": "Local Kur Gin with Aperol, Giffard Elderflower liqueur, homemade sour and orange rosemary simple syrup, shaken and served on ice"
          },
          {
            "name": "Grapefruit Nirvana",
            "price": "$15.90",
            "desc": "Deep Eddy Grapefruit vodka with all natural agave nectar, muddled fresh grapefruit, splash of fresh squeezed lemonade, ½ sugared rim"
          },
          {
            "name": "The Duke & The King",
            "price": "$15.90",
            "desc": "Hendrick's Botanical gin with Giffard Wild Elderflower liqueur, homemade sour and fresh basil, vigorously shaken and served \"up\""
          },
          {
            "name": "Blueberry Lemon Drop",
            "price": "$15.90",
            "desc": "Smirnoff Blueberry vodka, fresh lemon, Oregon \"Duke\" variety blueberries, lemonade, sugared rim"
          }
        ]
      },
      {
        "title": "Bourbon & Brown",
        "items": [
          {
            "name": "Duke's Kentucky Manhattan",
            "price": "$17.90",
            "desc": "Buffalo Trace aged bourbon stirred with Carpano Antica, Bigallet Amer with natural cherries, served \"up\""
          },
          {
            "name": "Elijah Craig Old Fashioned",
            "price": "$17.40",
            "desc": "Elijah Craig Single Barrel Selection, Regan's orange bitters, oversized ice cube"
          },
          {
            "name": "Woodinville Whiskey Sour",
            "price": "$16.90",
            "desc": "Woodinville Whiskey Co. bourbon barrel program selection with toasted Applewood staves, homemade sour. *Made with raw egg white"
          }
        ]
      },
      {
        "title": "Marvelous Margs",
        "items": [
          {
            "name": "Perfecto Cristalino Margarita",
            "price": "$16.40",
            "desc": "Dobel Diamante Cristalino tequila, Cointreau, splash of homemade sour, major lime squeeze, salted rim, served on the rocks"
          },
          {
            "name": "Blood Orange Margarita",
            "price": "$16.90",
            "desc": "Milagro 100% Agave Reposado tequila, Solerno Blood Orange liqueur, fresh lime and orange, homemade sour, red sugar and salted rim, on the rocks"
          },
          {
            "name": "Paloma Margarita",
            "price": "$16.40",
            "desc": "LALO 100% Agave Azul Blanco tequila with homemade sour and Giffard Grapefruit liqueur, splash of organic grapefruit juice, on the rocks, salted rim"
          }
        ]
      },
      {
        "title": "Must Have Mules",
        "items": [
          {
            "name": "Tito's Texas Mule",
            "price": "$15.40",
            "desc": "Tito's Handmade vodka with fresh limes"
          },
          {
            "name": "Sunny Slope Nectarine Mule",
            "price": "$15.90",
            "desc": "44° North Sunnyslope Nectarine vodka with fresh limes and a hint of basil"
          }
        ],
        "note": "Served with Cock 'n Bull Ginger Beer"
      },
      {
        "title": "Classic Cocktails",
        "items": [
          {
            "name": "Not for Long Island Iced Tea",
            "price": "$16.40",
            "desc": "Ketel One vodka, Diplomatico Rum Reserva Exclusiva and Deep Eddy Sweet Tea vodka, fresh lemons, splash of lemonade, cola"
          },
          {
            "name": "Oh Mai Tai!",
            "price": "$15.90",
            "desc": "Frigate 8 year rum, Cointreau, fresh lime, pineapple and orange juice, float of The Kraken Black Spiced Rum"
          }
        ]
      },
      {
        "title": "Can't Miss Martinis",
        "items": [
          {
            "name": "3 John's Martini",
            "price": "$17.90",
            "desc": "Ketel One Citroen vodka, DukeWorthy™ pour, shaken and served \"up\" with a lemon twist"
          },
          {
            "name": "Seattle's Epic Espresso Martini",
            "price": "$16.90",
            "desc": "Do Epic Sh*t vodka, extra shaken with fresh cold brew, Browne Vanilla Bean Whiskey and Cantera Negra Café coffee liqueur"
          }
        ]
      },
      {
        "title": "Draft Beer",
        "items": [
          {
            "name": "Manny's Pale Ale",
            "price": "",
            "desc": ""
          },
          {
            "name": "Mac & Jack's African Amber",
            "price": "",
            "desc": ""
          },
          {
            "name": "Black Raven Pilsner",
            "price": "",
            "desc": ""
          },
          {
            "name": "Bale Breaker Top Cutter IPA",
            "price": "",
            "desc": ""
          },
          {
            "name": "Coors Light",
            "price": "",
            "desc": ""
          }
        ],
        "note": "Additional rotators available"
      },
      {
        "title": "Bottles & Cans",
        "items": [
          {
            "name": "Pacifico / Pacifico bucket (4)",
            "price": "",
            "desc": ""
          },
          {
            "name": "Modelito (7oz bottle)",
            "price": "$2",
            "desc": ""
          },
          {
            "name": "Rainier (16oz can)",
            "price": "$3",
            "desc": ""
          },
          {
            "name": "Ghostfish Brewing Co.",
            "price": "",
            "desc": "Gluten free beer",
            "gf": true
          },
          {
            "name": "Athletic Brewing Co. (N/A)",
            "price": "",
            "desc": ""
          }
        ]
      },
      {
        "title": "Ciders & Hard Seltzers",
        "items": [
          {
            "name": "Yonder Cider",
            "price": "",
            "desc": "",
            "gf": true
          },
          {
            "name": "Incline Blackberry Cider",
            "price": "",
            "desc": "",
            "gf": true
          },
          {
            "name": "High Noon Peach",
            "price": "",
            "desc": "",
            "gf": true
          },
          {
            "name": "Topo Chico Straw/Guava",
            "price": "",
            "desc": "",
            "gf": true
          }
        ]
      },
      {
        "title": "Non-Alcoholic",
        "items": [
          {
            "name": "Scotty's Local Fresh Lemonades",
            "price": "",
            "desc": ""
          },
          {
            "name": "Q Ginger Ale",
            "price": "",
            "desc": ""
          },
          {
            "name": "Seattle Soda Co. Sodas",
            "price": "",
            "desc": ""
          },
          {
            "name": "San Pellegrino",
            "price": "",
            "desc": ""
          },
          {
            "name": "Acqua Panna",
            "price": "",
            "desc": ""
          },
          {
            "name": "Caffe Ladro Organic Coffee",
            "price": "",
            "desc": ""
          },
          {
            "name": "Tazo Hot Tea",
            "price": "",
            "desc": ""
          }
        ]
      },
      {
        "title": "N/A Seltzers",
        "items": [
          {
            "name": "Hiyo Social Seltzers",
            "price": "",
            "desc": "Watermelon Lime, Blackberry Lemon, Passionfruit Tangerine"
          }
        ]
      },
      {
        "title": "White Selection",
        "items": [
          {
            "name": "Chardonnay, House (Duke's Selection)",
            "price": "6oz $13.90 | 9oz $17.90 | Bottle $46",
            "desc": ""
          },
          {
            "name": "Chardonnay, Mark Ryan 'Lu + Oly'",
            "price": "6oz $14.90 | 9oz $18.90 | Bottle $52",
            "desc": "Columbia Valley. Alluring flavors with great texture and balance"
          },
          {
            "name": "Chardonnay, Sonoma-Cutrer",
            "price": "6oz $16.90 | 9oz $20.90 | Bottle $62",
            "desc": "Russian River Ranches. One of America's favorite wines, tropical fruit, light vanilla oak finish"
          },
          {
            "name": "Dry Rosé, Flowerhead by Mark Ryan",
            "price": "6oz $14.90 | 9oz $18.90 | Bottle $52",
            "desc": "Columbia Valley. Full bodied and refreshing, with vibrant, dry notes of strawberry and citrus"
          },
          {
            "name": "Viognier, San Simeon",
            "price": "6oz $14.90 | 9oz $18.90 | Bottle $52",
            "desc": "Paso Robles. Bright and luscious with floral aroma"
          },
          {
            "name": "Riesling, J. Bookwalter Winery",
            "price": "6oz $13.90 | 9oz $17.90 | Bottle $46",
            "desc": "Columbia Valley. Juicy entry with ripe fruit flavors, a full rich mouthfeel, and a bright citrus finish"
          },
          {
            "name": "Pinot Gris, Nine Hats",
            "price": "6oz $14.90 | 9oz $18.90 | Bottle $52",
            "desc": "Columbia Valley. Medium bodied with vibrant fresh flavors and a pleasantly crisp finish"
          },
          {
            "name": "Pinot Gris/Sauvignon Blanc, Browne Family \"Gigi's Garden\"",
            "price": "6oz $14.90 | 9oz $18.90 | Bottle $52",
            "desc": "Columbia Valley. Crisp and refreshing, with a lively and lush minerality"
          },
          {
            "name": "Albariño, Nortico",
            "price": "6oz $14.90 | 9oz $18.90 | Bottle $52",
            "desc": "Portugal. Sustainably grown with fresh citrus notes and vibrant minerality"
          },
          {
            "name": "Sauvignon Blanc, Duke's 'Up River White'™",
            "price": "6oz $14.90 | 9oz $18.90 | Bottle $52",
            "desc": "Horse Heaven Hills. Sourced from the famed McNary Vineyard, with crisp and vibrant flavors. One dollar of every glass sold donated to PNW Wild Salmon recovery"
          },
          {
            "name": "Sauvignon Blanc, Black Stallion",
            "price": "6oz $15.40 | 9oz $19.40 | Bottle $54",
            "desc": "North Coast. Hand-crafted from diverse California vineyards, bright fruit with a lingering finish"
          },
          {
            "name": "Sauvignon Blanc, Whitehaven",
            "price": "6oz $15.90 | 9oz $19.90 | Bottle $56",
            "desc": "Marlborough, NZ. Full, fresh and juicy wine with vibrant acidity"
          }
        ]
      },
      {
        "title": "Red Selection",
        "items": [
          {
            "name": "Cabernet Sauvignon, House Selection, Duke's 'Up River Red'™",
            "price": "6oz $14.90 | 9oz $18.90 | Bottle $52",
            "desc": "Candy Mountain. This dynamic, medium to full body wine excites with beautiful fruit and a lingering finish. A wine project with Pat Monahan of Train and Damsel Cellars. One dollar of every glass sold donated to PNW Wild Salmon recovery"
          },
          {
            "name": "Cabernet Sauvignon, Black Stallion",
            "price": "6oz $16.90 | 9oz $21.90 | Bottle $62",
            "desc": "Napa Valley. Estate fruit from the highly sought after Napa Valley with deep, dark fruit flavors, luscious finish"
          },
          {
            "name": "Merlot, Browne Family",
            "price": "6oz $14.90 | 9oz $18.90 | Bottle $52",
            "desc": "Columbia Valley. Exceptional balance with a beautiful mix of floral and fruit aromas, estate fruit"
          },
          {
            "name": "Pinot Noir, Benton-Lane",
            "price": "6oz $14.90 | 9oz $18.90 | Bottle $52",
            "desc": "Willamette Valley, OR. An Oregon favorite, medium bodied and vibrant and a killer food wine!"
          },
          {
            "name": "Pinot Noir, Calera Winery",
            "price": "6oz $14.90 | 9oz $18.90 | Bottle $52",
            "desc": "Central Coast. Enticing aromatics, soft, velvety tannins and vibrant fruit and spice, with a long, lush finish"
          },
          {
            "name": "Grenache/Syrah/Mourvèdre 'GSM', JM Cellars",
            "price": "6oz $14.90 | 9oz $18.90 | Bottle $52",
            "desc": "Columbia Valley. Crowd-pleasing, versatile and fruit forward blend from WA wine pioneer team, John & Peggy Bigelow"
          },
          {
            "name": "Red Blend, Darby Winery \"Purple Haze\"",
            "price": "6oz $14.90 | 9oz $18.90 | Bottle $52",
            "desc": "Columbia Valley. Silky smooth and seductive with dense and rich fruit"
          },
          {
            "name": "Petite Syrah, Stags' Leap Winery",
            "price": "6oz $16.90 | 9oz $21.90 | Bottle $62",
            "desc": "Napa Valley. Intriguing power and intensity with finesse and complexity, lengthy mouthwatering finish"
          }
        ]
      },
      {
        "title": "Bubbles",
        "items": [
          {
            "name": "Prosecco, LaMarca",
            "price": "Split (187ml) $14.40 | Bottle $48",
            "desc": "Veneto region, Italy. Bright, crisp and refreshing with well-balanced acidity and a lively mouthfeel"
          },
          {
            "name": "Sparkling, Treveri Brut",
            "price": "Flute $13.90 | Bottle $48",
            "desc": "Yakima Valley. Locally sourced and made in the Yakima Valley, fresh, crisp and dry"
          },
          {
            "name": "Sparkling Rosé, Lucien Albrecht Crémant d'Alsace Brut Rosé",
            "price": "Flute $15.90 | Bottle $58",
            "desc": "Alsace, France. 100% Pinot Noir sparkling wine. Salmon pink color, dry, creamy, and lively on the palate!"
          },
          {
            "name": "Champagne, Moët & Chandon Brut Imperial",
            "price": "Split (187ml) $22.90 | Bottle $118",
            "desc": "Champagne, France. Bright fruitiness with a seductive palate and elegant maturity"
          }
        ],
        "note": "Try the N/A Mionetto Prosecco option (200ml)"
      },
      {
        "title": "Small Batch Boutique Wineries of WA",
        "items": [
          {
            "name": "Browne Family Dry Rosé",
            "price": "$52",
            "desc": ""
          },
          {
            "name": "JM Cellars Sauvignon Blanc",
            "price": "$54",
            "desc": ""
          },
          {
            "name": "Dossier Sauvignon Blanc",
            "price": "$56",
            "desc": ""
          },
          {
            "name": "Darby \"Le Deuce\" Viognier/Roussanne",
            "price": "$52",
            "desc": ""
          },
          {
            "name": "Mark Ryan Viognier",
            "price": "$62",
            "desc": ""
          },
          {
            "name": "Sparkman Chardonnay",
            "price": "$58",
            "desc": ""
          },
          {
            "name": "Passing Time Chardonnay",
            "price": "$64",
            "desc": ""
          },
          {
            "name": "Darby Winery \"The Dark Side\" Syrah",
            "price": "$58",
            "desc": ""
          },
          {
            "name": "Eight Bells \"David's Block\" Red Blend",
            "price": "$64",
            "desc": ""
          },
          {
            "name": "Mark Ryan \"The Dissident\" Red Blend",
            "price": "$69",
            "desc": ""
          },
          {
            "name": "J. Bookwalter \"Conflict\" Red Blend",
            "price": "$66",
            "desc": ""
          },
          {
            "name": "Upchurch Estate Cabernet Sauvignon",
            "price": "$94",
            "desc": ""
          },
          {
            "name": "Woodward Canyon \"Artist Series\" Cabernet Sauvignon",
            "price": "$76",
            "desc": ""
          },
          {
            "name": "Feather Cabernet Sauvignon",
            "price": "$108",
            "desc": ""
          },
          {
            "name": "Sparkman Grenache",
            "price": "$48",
            "desc": ""
          },
          {
            "name": "Novelty Hill Sangiovese",
            "price": "$52",
            "desc": ""
          },
          {
            "name": "Dossier Winery Red Blend",
            "price": "$74",
            "desc": ""
          },
          {
            "name": "Fidelitas Malbec",
            "price": "$78",
            "desc": ""
          },
          {
            "name": "Passing Time Red Blend",
            "price": "$86",
            "desc": ""
          }
        ],
        "note": "By the bottle"
      },
      {
        "title": "California Beauties",
        "items": [
          {
            "name": "Rombauer Sauvignon Blanc",
            "price": "$56",
            "desc": ""
          },
          {
            "name": "Flowers Chardonnay",
            "price": "$62",
            "desc": ""
          },
          {
            "name": "Etude Pinot Noir",
            "price": "$76",
            "desc": ""
          },
          {
            "name": "Faust Cabernet Sauvignon",
            "price": "$84",
            "desc": ""
          }
        ],
        "note": "By the bottle"
      }
    ]
  },
  "gluten-free-menu": {
    "name": "Gluten Free",
    "note": "Every item Duke's marks GF on its lunch and dinner, specials, dessert, and drinks menus.",
    "groups": [
      {
        "title": "Appeteasers & Tiny Bites",
        "items": [
          {
            "name": "Dungeness Crab Dip",
            "price": "$24.90",
            "desc": "Havarti, Boursin cheese, roasted garlic, spinach, Walla Walla sweet onions & dipping chips",
            "gf": true
          },
          {
            "name": "Smoked Salmon Deviled Egg",
            "price": "$8.90",
            "desc": "Smoked Wild Alaska Salmon, fresh dill, capers",
            "gf": true
          },
          {
            "name": "Dungeness Crabby Deviled Egg",
            "price": "$9.90",
            "desc": "Cage-free local egg with fresh Dungeness Crab",
            "gf": true
          },
          {
            "name": "Maple Bacon Seafood Bites",
            "price": "$9.90",
            "desc": "Nitrite-free bacon wrapped Wild Mexican Prawn & Alaska Weathervane Scallop with an herb maple butter sauce",
            "gf": true
          },
          {
            "name": "Chilled Prawn Cocktail Veracruz",
            "price": "$11.90",
            "desc": "Served ceviche style with herb marinated, grilled and chopped Wild Mexican Pacific Prawns, cucumber pico, tomato",
            "gf": true
          }
        ]
      },
      {
        "title": "Champion Chowders",
        "items": [
          {
            "name": "Award Winning Clam Chowder",
            "price": "Small bowl $16.90 | Large bowl $21.90 | Tureen $26.90",
            "desc": "All natural, New England style with nitrite-free bacon, creamy and herby",
            "gf": true
          },
          {
            "name": "Wild Alaska Smoked Salmon Chowder",
            "price": "Small bowl $16.90 | Large bowl $21.90 | Tureen $26.90",
            "desc": "Duke's custom smoked Wild Alaska Coho Salmon with dill, fresh herbs, baby red potatoes",
            "gf": true
          },
          {
            "name": "Lobster Mobster Pernod Chowder",
            "price": "Small bowl $16.90 | Large bowl $21.90 | Tureen $26.90",
            "desc": "Cold Water Nova Scotia Lobster meat, Argentinean Red Shrimp, sweet potatoes",
            "gf": true
          },
          {
            "name": "North By Northwest Seafood Chowder",
            "price": "Small bowl $16.90 | Large bowl $21.90 | Tureen $26.90",
            "desc": "Wild Alaska Salmon, Halibut & Cod, Steamer Clams, cioppino style",
            "gf": true
          },
          {
            "name": "Dinghy Sized Chowder Samplers",
            "price": "Single $5.40 | Double $9.90 | Triple $14.90 | Quad $18.90",
            "desc": "",
            "gf": true
          },
          {
            "name": "Vegan Veggie Stew",
            "price": "$24.90",
            "desc": "Sautéed vegetables, caramelized peppers and onions, organic roasted potatoes, garlic, organic herbs, in a roasted tomato broth",
            "gf": true,
            "veg": true
          }
        ],
        "note": "The sourdough bread bowl is not gluten free"
      },
      {
        "title": "Salads",
        "items": [
          {
            "name": "Cosmic Wild Mixed Greens Salad",
            "price": "Starter $16.90 | Entree $21.90",
            "desc": "Organic mixed greens, Rogue Creamery bleu cheese crumbles, Cosmic Crisp WA apples, Amy's candied pecans, tarragon vinaigrette",
            "gf": true,
            "veg": true
          },
          {
            "name": "Sweet Caper Spinach Salad",
            "price": "Starter $16.90 | Entree $21.90",
            "desc": "Baby spinach, sweet caper vinaigrette, nitrite-free bacon, toasted almonds, chopped egg, diced tomatoes, Parmesan/Asiago",
            "gf": true
          },
          {
            "name": "Wild & Bleu Blackened Salmon Salad",
            "price": "Half $27.90 | Full $36.90",
            "desc": "Lightly blackened Wild Salmon with Oregon blueberries, Rogue Creamery bleu cheese, Amy's candied pecans, organic field greens and romaine, bleu cheese dressing*",
            "gf": true
          },
          {
            "name": "\"Un\"Chopped Seafood Salad",
            "price": "Half $29.90 | Full $36.90",
            "desc": "Skewered and seared Wild Alaska Weathervane Scallops and Wild Mexican Prawns, fresh romaine and Napa cabbage, with cashews, avocado, tomato, feta, garlic-basil-lemon-olive oil dressing. Try it Duke's way, chopped and tossed",
            "gf": true
          },
          {
            "name": "Dungeness Crab & Prawn Louie Louie",
            "price": "$36.90",
            "desc": "Fresh Dungeness Crab and chilled Wild Mexican Pacific Prawns with fresh chopped romaine and iceberg, with Duke's 2000 island dressing, asparagus, cucumbers and heirloom tomato, pickled red onions and sweet peppers, avocado and deviled egg",
            "gf": true
          }
        ]
      },
      {
        "title": "Salmon & Halibut",
        "items": [
          {
            "name": "Colonel Mustard Wild Salmon",
            "price": "$45.90",
            "desc": "Pan seared Wild Alaska Salmon with organic herbs, served with a French Dijon cream sauce*",
            "gf": true
          },
          {
            "name": "Tantalizing Silky Pan Seared Salmon",
            "price": "$46.90",
            "desc": "Ginger and basil encrusted, pan seared with organic fresh herbs and Grand Marnier with a balsamic infused beurre blanc*",
            "gf": true
          },
          {
            "name": "It's So Dreamy Parmesan Halibut",
            "price": "$49.90",
            "desc": "Parmesan/Asiago encrusted fresh Kodiak Island Halibut with a lemon caper butter sauce",
            "gf": true
          }
        ]
      },
      {
        "title": "Chef Bill's Specials",
        "items": [
          {
            "name": "Smoked Salmon Street Corn Dip",
            "price": "$19.90",
            "desc": "Duke's custom smoked Wild Alaska Salmon with Tillamook white cheddar and cotija cheeses, roasted poblano pepper, jalapeno, organic corn and spices, served with house fried non-GMO corn tortilla chips",
            "gf": true
          },
          {
            "name": "Autumn Harvest Salmon Salad",
            "price": "Half $27.90 | Full $34.90",
            "desc": "Broiled Wild Alaska Coho Salmon with a whole grain French mustard and honey glaze, Cosmic Crisp WA apples, Tillamook extra sharp white cheddar, toasted pumpkin seeds, dried cranberries and nitrite-free bacon with organic field greens and fresh romaine, maple-cider dressing",
            "gf": true
          },
          {
            "name": "Smoked Black Pepper Crusted Filet Mignon",
            "price": "$56.90",
            "desc": "6oz center cut Filet Mignon served with a luxurious Cognac and smoked pepper Dijon cream sauce, grass-fed beef tallow caramelized sweet onions, organic potatoes and fresh vegetable*",
            "gf": true
          }
        ]
      },
      {
        "title": "Dessert",
        "items": [
          {
            "name": "What's Up Duke?!? Carrot Cake",
            "price": "$11.90",
            "desc": "Dense, moist, and tasty with a delicious sweetness from our yummy cream cheese frosting, served with a tangy raspberry coulis",
            "gf": true
          },
          {
            "name": "Enticingly Refreshing Sorbet",
            "price": "$6.90",
            "desc": "By Lopez Island Creamery. Ask your server for today's selections",
            "gf": true
          }
        ]
      },
      {
        "title": "Beer, Cider & Hard Seltzer",
        "items": [
          {
            "name": "Ghostfish Brewing Co.",
            "price": "",
            "desc": "Gluten free beer",
            "gf": true
          },
          {
            "name": "Yonder Cider",
            "price": "",
            "desc": "",
            "gf": true
          },
          {
            "name": "Incline Blackberry Cider",
            "price": "",
            "desc": "",
            "gf": true
          },
          {
            "name": "High Noon Peach",
            "price": "",
            "desc": "",
            "gf": true
          },
          {
            "name": "Topo Chico Straw/Guava",
            "price": "",
            "desc": "",
            "gf": true
          }
        ]
      }
    ]
  },
  "kids-menu": {
    "name": "Kids",
    "note": "Served all day long. Choose a meal, a side, and a drink.",
    "groups": [
      {
        "title": "Main",
        "items": [
          {
            "name": "Coco Loco Wild Prawns",
            "price": "$12.90",
            "desc": ""
          },
          {
            "name": "Finger Lickin' Organic Chicken Strips",
            "price": "$12.90",
            "desc": ""
          },
          {
            "name": "Grilled Organic Chicken Breast",
            "price": "$11.90",
            "desc": ""
          },
          {
            "name": "Grilled Wild Alaska Coho Salmon",
            "price": "$16.90",
            "desc": ""
          },
          {
            "name": "Luigi's Linguini Noodles",
            "price": "$10.90",
            "desc": "Tomato or alfredo sauce"
          },
          {
            "name": "Oh My Cod! 1 Piece Fish & Chips",
            "price": "$14.90",
            "desc": ""
          },
          {
            "name": "Royal Ranch Grass-Fed Cheeseburger",
            "price": "$13.90",
            "desc": ""
          },
          {
            "name": "Sensational Salmon Bites",
            "price": "$13.90",
            "desc": ""
          }
        ],
        "note": "Choose your meal, a side and a drink"
      },
      {
        "title": "Sides",
        "items": [
          {
            "name": "Dinghy of Clam Chowder",
            "price": "",
            "desc": ""
          },
          {
            "name": "French Fries",
            "price": "",
            "desc": ""
          },
          {
            "name": "Organic Baby Red Potatoes",
            "price": "",
            "desc": ""
          },
          {
            "name": "Seasonal Vegetable",
            "price": "",
            "desc": ""
          },
          {
            "name": "Sweet Potato Fries",
            "price": "",
            "desc": ""
          }
        ]
      },
      {
        "title": "Drinks",
        "items": [
          {
            "name": "Any of Our Juices or Milk",
            "price": "",
            "desc": ""
          },
          {
            "name": "Fresh Squeezed Lemonade",
            "price": "",
            "desc": ""
          },
          {
            "name": "Pure Cane Sweetened Soda",
            "price": "",
            "desc": ""
          },
          {
            "name": "Strawberry or Blueberry Lemonade",
            "price": "",
            "desc": ""
          }
        ]
      },
      {
        "title": "Kid's Dessert",
        "items": [
          {
            "name": "Ice Cream or Sorbet",
            "price": "$2.90",
            "desc": ""
          }
        ]
      }
    ]
  },
  "dessert-menu": {
    "name": "Dessert",
    "note": "House desserts with Lopez Island Creamery ice cream.",
    "groups": [
      {
        "title": "Dessert",
        "items": [
          {
            "name": "Brookie Betty Boop",
            "price": "$13.90",
            "desc": "The best of both worlds! Chocolate brownie layered together with chocolate chip cookie, baked and served warm with Lopez Island Creamery vanilla ice cream"
          },
          {
            "name": "Mouthwatering Marionberry Pie",
            "price": "$14.90",
            "desc": "Cute little pie with wild marionberries from Woodland, WA, served warm with Lopez Island Creamery vanilla ice cream"
          },
          {
            "name": "What's Up Duke?!? Carrot Cake",
            "price": "$11.90",
            "desc": "Dense, moist, and tasty with a delicious sweetness from our yummy cream cheese frosting, served with a tangy raspberry coulis",
            "gf": true
          },
          {
            "name": "Peerless Pier Pie",
            "price": "$12.90",
            "desc": "From the Pier Restaurant in Newport, Rhode Island, birthplace of Duke himself. Lopez Island Creamery chocolate and espresso ice cream layered in a cookie crust with all-natural chocolate sauce, homemade whipped cream, and topped with toasted almonds"
          },
          {
            "name": "Carefully Selected Local Ice Cream",
            "price": "$6.90",
            "desc": "Made by local favorite Lopez Island Creamery"
          },
          {
            "name": "Enticingly Refreshing Sorbet",
            "price": "$6.90",
            "desc": "By Lopez Island Creamery. Ask your server for today's selections",
            "gf": true
          }
        ]
      }
    ]
  },
  "specials": {
    "name": "Chef Bill's Specials",
    "note": "Chef Bill's current specials, served daily. Hook, Line & Land lunch specials run Monday through Friday.",
    "groups": [
      {
        "title": "Champagne Time!!",
        "items": [
          {
            "name": "Moët & Chandon Brut Imperial",
            "price": "Flute $19.90 | Bottle $118",
            "desc": "Champagne, France. Bright fruitiness with a seductive palate and elegant maturity"
          }
        ]
      },
      {
        "title": "Bourbon & Brown",
        "items": [
          {
            "name": "Woodinville \"Whiskey Business\"",
            "price": "$16.90",
            "desc": "Local Woodinville Whiskey Co. 6 year aged bourbon, Averna Italian Amaro, Giffard Crème de Mûre, Scrappy's Chocolate Bitters, orange peel"
          }
        ]
      },
      {
        "title": "Appeteaser",
        "items": [
          {
            "name": "Smoked Salmon Street Corn Dip",
            "price": "$19.90",
            "desc": "Duke's custom smoked Wild Alaska Salmon with Tillamook white cheddar and cotija cheeses, roasted poblano pepper, jalapeno, organic corn and spices, served with house fried non-GMO corn tortilla chips",
            "gf": true
          }
        ]
      },
      {
        "title": "Champion Chowder",
        "items": [
          {
            "name": "Wild Alaska Smoked Salmon Chowder",
            "price": "Small bowl $16.90 | Large bowl $21.90",
            "desc": "Duke's custom smoked Wild Alaska Coho Salmon with dill, fresh herbs, and baby red potatoes",
            "gf": true
          }
        ]
      },
      {
        "title": "Eat Your Greens",
        "items": [
          {
            "name": "Autumn Harvest Salmon Salad",
            "price": "Half $27.90 | Full $34.90",
            "desc": "Broiled Wild Alaska Coho Salmon with a whole grain French mustard and honey glaze, Cosmic Crisp WA apples, Tillamook extra sharp white cheddar, toasted pumpkin seeds, dried cranberries and nitrite-free bacon with organic field greens and fresh romaine, maple-cider dressing",
            "gf": true
          }
        ]
      },
      {
        "title": "Seafood",
        "items": [
          {
            "name": "Holy Crabby BLT",
            "price": "$34.90",
            "desc": "Sweet and succulent Bairdi crab meat with French mustard aioli, crisp bacon, tomato and bibb lettuce on grilled sourdough, served with non-GMO French fries"
          },
          {
            "name": "\"Prawn-To-Be-Wild\" Pasta Tagliatelle",
            "price": "$28.90",
            "desc": "Wild Mexican Pacific Prawns with red bell pepper, crimini mushrooms, English peas, fresh spinach, teardrop tomatoes simmered in a light, velvety sauce, with freshly grated Parmesan and Asiago cheeses"
          }
        ]
      },
      {
        "title": "Soon-To-Be-Sold-Out Ribs",
        "items": [
          {
            "name": "Soon-To-Be-Sold-Out BBQ Pork Ribs",
            "price": "$39.90",
            "desc": "Full rack of pork ribs basted with our to-die-for smoky-sweet BBQ sauce served with housemade creamy slaw and our scrumptious cavatappi mac 'n cheese"
          },
          {
            "name": "Ultimate BBQ Rib Mixed Grill",
            "price": "$41.90",
            "desc": "1/2 rack of baby back pork ribs seasoned with our irresistible BBQ sauce, a skewer of our grilled jumbo Wild Prawns, fresh seasonal vegetable, and a side of our scrumptious Lobster cavatappi mac 'n cheese"
          }
        ],
        "note": "We only serve these for a few months every year, so get 'em while you can!"
      },
      {
        "title": "Grass Fed Filet Mignon",
        "items": [
          {
            "name": "Smoked Black Pepper Crusted Filet Mignon",
            "price": "$56.90",
            "desc": "6oz center cut Filet Mignon served with a luxurious Cognac and smoked pepper Dijon cream sauce, grass-fed beef tallow caramelized sweet onions, organic potatoes and fresh vegetable*",
            "gf": true
          }
        ]
      },
      {
        "title": "Hook, Line & Land Lunch Specials",
        "items": [
          {
            "name": "Half Bacon Gouda Burger Melt",
            "price": "$23.90",
            "desc": "¼ lb local Royal Ranch beef patty, nitrite-free bacon, gouda cheese, balsamic red onion, sauteed mushrooms, French mustard aioli on grilled rosemary bread, French fries + dinghy Smoked Salmon Chowder"
          },
          {
            "name": "Crispy Chicken Katsu Sando",
            "price": "$23.90",
            "desc": "Panko crusted organic chicken cutlet with Katsu sauce and toasted sesame homemade slaw on a grilled Grand Central Bakery French roll + mini Caesar salad + dinghy of Clam Chowder"
          },
          {
            "name": "Hot Honey Wild Salmon Sandwich",
            "price": "$24.90",
            "desc": "Blackened Wild Alaska Salmon, pickled peppers, lightly dressed organic spring mix and chipotle aioli, with a mini wild mixed greens bleu cheese salad with almonds and blueberries, and a dinghy of Award-Winning Clam Chowder"
          }
        ],
        "note": "Monday through Friday"
      },
      {
        "title": "California Wine Feature",
        "items": [
          {
            "name": "Faust Cabernet Sauvignon",
            "price": "6oz $19.90 | 9oz $25.90 | Bottle $84",
            "desc": "Napa Valley. Aged 20 months in 100% new French oak barrels, incredibly rich and bold with concentrated fruit flavors and a lingering finish"
          },
          {
            "name": "Flowers Chardonnay",
            "price": "6oz $17.90 | 9oz $22.90 | Bottle $62",
            "desc": "Sonoma Coast. Sourced from their organically farmed estate vineyard, Camp Meeting Ridge, and other family owned vineyards that share their farming philosophy and commitment to highlighting the purity of the coastal sites"
          }
        ]
      }
    ]
  }
};

export const NOTICES = [
  {
    "type": "promo",
    "message": "Join Duke's VIP Email Club for a 2-for-1 entree, plus a free entree every birthday.",
    "link": {
      "text": "Sign up",
      "url": "/vip-club-sign-up/"
    },
    "start": "2026-12-30",
    "end": "2027-12-31"
  }
];


// ---------------------------------------------------------------------------
// Sheet-backed getters. These try the Google Sheet first (live, office-editable)
// and fall back to the static MENU_HUB / MENUS above if the sheet is not
// configured or unreachable. The static data is also the "shape of truth" so
// the site renders identically whether the sheet is wired up or not.
// ---------------------------------------------------------------------------
import { fetchMenusFromSheet } from '@/lib/menuSheet';
import { noDollarSigns } from '@/lib/price';

// Module-level memo with a TTL so a warm Vercel instance doesn't serve a stale
// sheet read forever (ISR gates page regeneration; this gates the data memo).
let _cache = null;
let _cacheAt = 0;
const TTL = 10 * 60 * 1000; // 10 minutes
async function load() {
  if (_cache && Date.now() - _cacheAt < TTL) return _cache;
  const sheet = await fetchMenusFromSheet();
  if (sheet) {
    _cache = sheet;
    _cacheAt = Date.now();
  } else if (!_cache) {
    // First load and the sheet is unreachable: use static fallback, but expire it
    // soon (60s) so a transient failure doesn't pin the fallback for a full TTL.
    _cache = { hub: MENU_HUB, menus: MENUS, notices: NOTICES };
    _cacheAt = Date.now() - TTL + 60_000;
  }
  return _cache;
}

export async function getMenuHub() {
  const { hub } = await load();
  return hub.map((m) => ({ ...m, blurb: noDollarSigns(m.blurb) }));
}

export async function getAllMenuSlugs() {
  // generateStaticParams can't await the sheet reliably at build for unknown
  // slugs, so seed from the static keys; sheet-only slugs still resolve at
  // request time via ISR fallback.
  const staticKeys = Object.keys(MENUS);
  try {
    const { menus } = await load();
    return Array.from(new Set([...staticKeys, ...Object.keys(menus)]));
  } catch {
    return staticKeys;
  }
}

// Prices go out as typed; the page runs them through parsePrice.
export async function getMenu(slug) {
  const { menus } = await load();
  const menu = menus[slug] || MENUS[slug];
  if (!menu) return null;
  return {
    name: menu.name,
    note: noDollarSigns(menu.note),
    groups: menu.groups.map((g) => ({
      title: g.title,
      note: noDollarSigns(g.note),
      items: g.items.map((it) => ({ ...it, name: noDollarSigns(it.name), desc: noDollarSigns(it.desc) })),
    })),
  };
}

// Promo and holiday-hours lines. Dates are checked where they're shown, so an
// offer disappears on time even from a page that was built earlier.
export async function getNotices() {
  const { notices } = await load();
  return notices || [];
}
