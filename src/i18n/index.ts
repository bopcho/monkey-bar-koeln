import de from './strings.de';
import en from './strings.en';

export type Locale = 'de' | 'en';
export type StringKey = keyof typeof de;
export const locales: Locale[] = ['de', 'en'];

const dict: Record<Locale, Record<StringKey, string>> = { de, en };

export function t(locale: Locale, key: StringKey): string {
  return dict[locale][key];
}

/** German slug → English slug for pages whose URL differs by language. */
const slugMap: Record<string, string> = { galerie: 'gallery', impressum: 'imprint', datenschutz: 'privacy' };
const reverseSlug = Object.fromEntries(Object.entries(slugMap).map(([k, v]) => [v, k]));

function clean(path: string): string[] {
  return path.split('/').filter(Boolean);
}

/** Path for a page given its German (canonical) path, e.g. localePath('en','/galerie') → '/en/gallery/'. */
export function localePath(locale: Locale, path: string): string {
  const parts = clean(path);
  if (locale === 'en') {
    const mapped = parts.map((p, i) => (i === 0 && slugMap[p] ? slugMap[p] : p));
    return '/' + ['en', ...mapped].join('/') + '/';
  }
  return parts.length ? '/' + parts.join('/') + '/' : '/';
}

/** Given any page path (either language), return both language versions. */
export function alternatePath(path: string): { de: string; en: string } {
  let parts = clean(path);
  if (parts[0] === 'en') parts = parts.slice(1).map((p, i) => (i === 0 && reverseSlug[p] ? reverseSlug[p] : p));
  const dePath = '/' + parts.join('/');
  return { de: localePath('de', dePath), en: localePath('en', dePath) };
}

export function localeFromPath(path: string): Locale {
  return clean(path)[0] === 'en' ? 'en' : 'de';
}
