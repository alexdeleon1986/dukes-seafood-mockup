import Link from 'next/link';
import { NUTRIENTS, NUTRITION } from '@/lib/nutrition';

export const metadata = {
  title: "Nutritional Information — Duke's Seafood",
  description: "Calories, fat, sodium, carbs, sugar and protein for Duke's Seafood chowders, salads, burgers, tacos, fish and chips, entrees, sides and sauces.",
  alternates: { canonical: '/nutritional-information/' },
};

const sectionId = (title) => title.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-');

export default function Nutrition() {
  return (
    <div className="page-nutrition">
      <section className="nutrition-head">
        <div className="shell">
          <h1 className="h-display">Nutritional <em>information</em></h1>
          <p className="lede">These numbers come from the nutrition sheet Duke&apos;s posted in 2017. The menu has changed since then, so some dishes here are gone and newer ones aren&apos;t listed. Recipes and portions may have changed too.</p>
          <p className="nutrition-allergy">This page doesn&apos;t cover allergens. If you have an allergy, tell your server before you order. Dishes marked gluten free are on the <Link href="/menus/gluten-free-menu/" prefetch={false}>gluten free menu</Link>.</p>
          <nav aria-label="Sections on this page">
            <ul className="groups-jump">
              {NUTRITION.map((s) => <li key={s.title}><a href={`#${sectionId(s.title)}`}>{s.title}</a></li>)}
            </ul>
          </nav>
        </div>
      </section>

      <div className="check-band" aria-hidden="true" />

      <div className="shell nutrition-body">
        {NUTRITION.map((s) => {
          const id = sectionId(s.title);
          return (
            <section key={id} id={id}>
              <h2 className="h-display" id={`${id}-h`}>{s.title}</h2>
              {s.note && <p className="nutrition-note">{s.note}</p>}
              {/* Focusable so a keyboard can scroll it sideways on a small screen. */}
              <div className="nutrition-scroll" role="region" aria-labelledby={`${id}-h`} tabIndex={0}>
                <table>
                  <thead>
                    <tr>
                      <th scope="col">Item</th>
                      {NUTRIENTS.map(([name, unit]) => <th key={name} scope="col">{name}{unit && <span> ({unit})</span>}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {s.rows.map(([item, serving, ...values]) => (
                      <tr key={`${item} ${serving}`}>
                        <th scope="row">{item}{serving && <span>{serving}</span>}</th>
                        {values.map((v, i) => <td key={NUTRIENTS[i][0]}>{v.toLocaleString('en-US')}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
