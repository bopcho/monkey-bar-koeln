import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import type { DrinkGroup } from '../data/drinks';
import { formatPrice } from '../data/drinks';
import type { Locale } from '../i18n';

const tagLabel = { de: { low: 'wenig Alkohol', zero: 'alkoholfrei' }, en: { low: 'low alcohol', zero: 'alcohol-free' } };

/** WAI-ARIA tabs. Server HTML shows every group (works without JS); after hydration one panel at a time. */
export default function DrinksTabs({ groups, locale }: { groups: DrinkGroup[]; locale: Locale }) {
  const [active, setActive] = useState<number | null>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const fromHash = groups.findIndex((g) => '#' + g.id === window.location.hash);
    setActive(fromHash >= 0 ? fromHash : 0);
  }, [groups]);

  const select = (i: number, focus = false) => {
    setActive(i);
    history.replaceState(null, '', '#' + groups[i].id);
    if (focus) tabs.current[i]?.focus();
  };
  const onKey = (e: KeyboardEvent, i: number) => {
    const last = groups.length - 1;
    const next = { ArrowRight: i === last ? 0 : i + 1, ArrowLeft: i === 0 ? last : i - 1, Home: 0, End: last }[e.key];
    if (next !== undefined) { e.preventDefault(); select(next, true); }
  };

  return (
    <div className="dtabs">
      {active !== null && (
        <div role="tablist" aria-label={locale === 'de' ? 'Cocktail-Kategorien' : 'Cocktail categories'} className="dtabs__list">
          {groups.map((g, i) => (
            <button
              key={g.id} ref={(el) => { tabs.current[i] = el; }} role="tab" id={`tab-${g.id}`} type="button"
              aria-selected={active === i} aria-controls={`panel-${g.id}`} tabIndex={active === i ? 0 : -1}
              onClick={() => select(i)} onKeyDown={(e) => onKey(e, i)}
            >{g.title}</button>
          ))}
        </div>
      )}
      {groups.map((g, i) => (
        <section
          key={g.id} id={active === null ? g.id : `panel-${g.id}`} className="dtabs__panel"
          {...(active !== null ? { role: 'tabpanel', 'aria-labelledby': `tab-${g.id}`, hidden: active !== i, tabIndex: 0 } : {})}
        >
          <h2>{g.title}</h2>
          <p className="dtabs__sub">{g.subtitle[locale]}</p>
          <ul className="dlist">
            {g.drinks.map((d) => (
              <li key={d.name}>
                <span className="dlist__name">{d.name}</span>
                <span className="dlist__leader" aria-hidden="true" />
                <span className="dlist__price">{formatPrice(d.price, locale)} €</span>
                <span className="dlist__ingr">
                  {d.ingredients}
                  {d.tag && <em className="dlist__tag">{tagLabel[locale][d.tag]}</em>}
                  {d.origin && <em className="dlist__tag">{locale === 'de' ? 'Inspiriert von' : 'Inspired by'} {d.origin}</em>}
                </span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
