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

/** Base path the site is served under ('/' normally, '/monkey-bar-koeln/' on GitHub Pages). */
const BASE = normBase((import.meta as any).env?.BASE_URL ?? '/');
function normBase(b: string): string { return '/' + clean(b).join('/') + (clean(b).length ? '/' : ''); }

/** Prefix a root-relative path with a base. Exported for tests. */
export function joinBase(base: string, path: string): string {
  const b = normBase(base);
  return b === '/' ? path : b + path.replace(/^\//, '');
}
/** Remove a base prefix from a pathname. Exported for tests. */
export function stripBase(base: string, path: string): string {
  const b = normBase(base);
  return b !== '/' && path.startsWith(b) ? '/' + path.slice(b.length) : path;
}
export const withBase = (path: string) => joinBase(BASE, path);

/** Path for a page given its German (canonical) path, e.g. localePath('en','/galerie') → '/en/gallery/'. */
export function localePath(locale: Locale, path: string): string {
  return withBase(rawLocalePath(locale, path));
}
function rawLocalePath(locale: Locale, path: string): string {
  const parts = clean(path);
  if (locale === 'en') {
    const mapped = parts.map((p, i) => (i === 0 && slugMap[p] ? slugMap[p] : p));
    return '/' + ['en', ...mapped].join('/') + '/';
  }
  return parts.length ? '/' + parts.join('/') + '/' : '/';
}

/** Given any page path (either language), return both language versions. */
export function alternatePath(path: string): { de: string; en: string } {
  let parts = clean(stripBase(BASE, path));
  if (parts[0] === 'en') parts = parts.slice(1).map((p, i) => (i === 0 && reverseSlug[p] ? reverseSlug[p] : p));
  const dePath = '/' + parts.join('/');
  return { de: localePath('de', dePath), en: localePath('en', dePath) };
}

export function localeFromPath(path: string): Locale {
  return clean(stripBase(BASE, path))[0] === 'en' ? 'en' : 'de';
}
