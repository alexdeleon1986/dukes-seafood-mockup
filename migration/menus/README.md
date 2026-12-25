# Menu CSVs

One CSV per tab of the Google Sheet "Duke's Seafood — Website Menus (LIVE)", copied
from Duke's printed November 2026 menus and Chef Bill's November specials on
December 24, 2026 (the kids menu from its page on dukesseafood.com). `_menus.csv` is the list of menus and `_notices.csv` is the line at
the top of every page.

1. **Updating the sheet.** Paste a CSV over its tab, or use File > Import > Replace
   current sheet. Tab names must match the file names exactly. The site picks up the
   change within about an hour.
2. **The fallback.** `lib/menus.js` is generated from these files. After editing a
   CSV, run `python3 scripts/menus-from-csv.py` and commit both.

## To confirm with Duke's

- The printed menus and the live web menus disagree on three prices. These files
  follow the printed ones, which is what guests order from: Dungeness Crabby Deviled
  Egg 9.90 (web 8.90), Duke Cheeseburger 26.90 (web 24.90), Black Stallion Sauvignon
  Blanc 15.40/19.40/54 (web 15.90/19.90/56).
- The printed menus mark more dishes GF than the web menus do.
- Salad sizes aren't named on the printed lunch and dinner menu. "Starter" and
  "Entree" come from the happy hour menu, "Half" and "Full" from the specials.
- `gluten-free-menu.csv` is every item marked GF on the menus above. Duke's own gluten
  free page returns an error.
