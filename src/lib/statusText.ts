import type { OpenStatus } from './openStatus';
import type { Locale } from '../i18n';

export const dayNames: Record<Locale, string[]> = {
  de: ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'],
  en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
};

function left(min: number, locale: Locale): string {
  if (min < 60) return locale === 'de' ? `noch ${min} Min.` : `${min} min left`;
  const h = Math.floor(min / 60);
  return locale === 'de' ? `noch ${h} Std.` : `${h} h left`;
}

export function statusText(s: OpenStatus, locale: Locale): { main: string; sub?: string; note?: string } {
  const base = baseText(s, locale);
  return 'note' in s && s.note ? { ...base, note: s.note[locale] } : base;
}

function baseText(s: OpenStatus, locale: Locale): { main: string; sub?: string } {
  switch (s.state) {
    case 'open':
      return locale === 'de'
        ? { main: `Jetzt geöffnet bis ${s.closesAt}`, sub: left(s.minutesLeft, locale) }
        : { main: `Open now until ${s.closesAt}`, sub: left(s.minutesLeft, locale) };
    case 'opens-later':
      return { main: locale === 'de' ? `Heute ab ${s.opensAt} geöffnet` : `Opens today at ${s.opensAt}` };
    case 'closed-today':
      return locale === 'de'
        ? { main: 'Heute geschlossen', sub: `Wieder da: ${dayNames.de[s.nextOpenDay]} ab ${s.opensAt}` }
        : { main: 'Closed today', sub: `Back ${dayNames.en[s.nextOpenDay]} from ${s.opensAt}` };
  }
}
