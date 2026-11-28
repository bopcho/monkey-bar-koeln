import { useEffect, useRef, useState } from 'react';
import type { GalleryItem } from '../data/gallery';
import type { Locale } from '../i18n';

export default function Lightbox({ items, locale }: { items: GalleryItem[]; locale: Locale }) {
  const [open, setOpen] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const thumbs = useRef<(HTMLAnchorElement | null)[]>([]);
  const lastOpened = useRef<number | null>(null);
  const L = locale === 'de'
    ? { open: 'Bild vergrößern', close: 'Schließen', prev: 'Vorheriges Bild', next: 'Nächstes Bild', of: 'von' }
    : { open: 'Enlarge image', close: 'Close', prev: 'Previous image', next: 'Next image', of: 'of' };

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open !== null && !d.open) d.showModal();
    if (open === null && d.open) d.close();
  }, [open]);

  const show = (i: number) => { lastOpened.current = i; setOpen(i); };
  const close = () => {
    setOpen(null);
    const i = lastOpened.current;
    if (i !== null) requestAnimationFrame(() => thumbs.current[i]?.focus());
  };
  const step = (d: number) => setOpen((i) => (i === null ? i : (i + d + items.length) % items.length));

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
  };

  const cur = open !== null ? items[open] : null;
  return (
    <>
      <ul className="grid">
        {items.map((it, i) => (
          <li key={it.src}>
            {/* A real link: before hydration (or without JS) it simply opens the full image. */}
            <a href={it.src} ref={(el) => { thumbs.current[i] = el; }} onClick={(e) => { e.preventDefault(); show(i); }} aria-label={`${L.open}: ${it.alt[locale]}`}>
              <img src={it.src} alt={it.alt[locale]} width={it.w} height={it.h} loading="lazy" decoding="async" />
            </a>
          </li>
        ))}
      </ul>
      <dialog ref={dialog} className="lb" onClose={close} onKeyDown={onKey} aria-label={cur ? cur.alt[locale] : undefined}>
        {cur && (
          <figure>
            <img src={cur.src} alt={cur.alt[locale]} />
            <figcaption>{open! + 1} {L.of} {items.length}{cur.credit ? `. Foto: ${cur.credit}` : ''}</figcaption>
          </figure>
        )}
        <div className="lb__controls">
          <button type="button" onClick={() => step(-1)}>{L.prev}</button>
          <button type="button" onClick={() => step(1)}>{L.next}</button>
          <button type="button" onClick={close} autoFocus>{L.close}</button>
        </div>
      </dialog>
    </>
  );
}
