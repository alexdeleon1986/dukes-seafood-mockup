"""Rebuild the static menu copy in lib/menus.js from migration/menus/*.csv."""
import csv, json, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
D = os.path.join(ROOT, 'migration', 'menus')


def rows(name):
    with open(f'{D}/{name}.csv', encoding='utf-8-sig', newline='') as f:
        return list(csv.DictReader(f))


hub = rows('_menus')
menus = {}
for h in hub:
    groups, by_title = [], {}
    for r in rows(h['slug']):
        if r['active'].strip().upper() == 'FALSE':
            continue
        if r['section'] not in by_title:
            by_title[r['section']] = {'title': r['section'], 'items': []}
            groups.append(by_title[r['section']])
        group = by_title[r['section']]
        if not r['item']:  # a section's small print, not a dish
            group['note'] = r['description']
            continue
        item = {'name': r['item'], 'price': r['price'], 'desc': r['description']}
        for flag in ('gf', 'veg'):
            if r[flag]:
                item[flag] = True
        group['items'].append(item)
    menus[h['slug']] = {'name': h['name'], 'note': h['note'], 'groups': groups}

notices = [
    {
        'type': n['type'],
        'message': n['message'],
        'link': {'text': n['link_text'], 'url': n['link_url']} if n['link_url'] else None,
        'start': n['start'],
        'end': n['end'],
    }
    for n in rows('_notices')
    if n['active'].strip().upper() != 'FALSE'
]
menu_hub = [{'slug': h['slug'], 'name': h['name'], 'blurb': h['blurb']} for h in hub if not h['hidden']]

path = os.path.join(ROOT, 'lib', 'menus.js')
src = open(path, encoding='utf-8').read()
marker = '// ---------------------------------------------------------------------------\n// Sheet-backed'
tail = src[src.index(marker):]
js = lambda v: json.dumps(v, indent=2, ensure_ascii=False)
head = f'''// Menu hub, menus and notices: the STATIC FALLBACK for the Google Sheet
// ("Duke's Seafood: Website Menus (LIVE)"). The site normally reads the sheet;
// this copy only renders if the sheet read fails, so it has to stay complete.
//
// GENERATED from migration/menus/*.csv by scripts/menus-from-csv.py. Edit the
// CSVs (which match the sheet's tabs), then regenerate.
// Source: Duke's printed November 2026 menus, read December 24, 2026.

export const MENU_HUB = {js(menu_hub)};

export const MENUS = {js(menus)};

export const NOTICES = {js(notices)};


'''
with open(path, 'w', encoding='utf-8') as f:
    f.write(head + tail)
print('ok', {k: sum(len(g['items']) for g in v['groups']) for k, v in menus.items()}, len(notices), 'notices')
