import { describe, it, expect } from 'vitest';
import { t, localePath, alternatePath, joinBase, stripBase } from '../../src/i18n';
import de from '../../src/i18n/strings.de';
import en from '../../src/i18n/strings.en';

describe('i18n', () => {
  it('builds locale paths', () => {
    expect(localePath('en', '/drinks')).toBe('/en/drinks/');
    expect(localePath('de', '/drinks')).toBe('/drinks/');
    expect(localePath('de', '/')).toBe('/');
    expect(localePath('en', '/')).toBe('/en/');
  });
  it('maps alternate paths, including localized slugs', () => {
    expect(alternatePath('/en/gallery/')).toEqual({ de: '/galerie/', en: '/en/gallery/' });
    expect(alternatePath('/drinks/')).toEqual({ de: '/drinks/', en: '/en/drinks/' });
  });
  it('translates', () => {
    expect(t('en', 'nav.gallery')).toBe('Gallery');
    expect(t('de', 'nav.gallery')).toBe('Galerie');
  });
  it('has matching keys in de and en', () => {
    expect(Object.keys(de).sort()).toEqual(Object.keys(en).sort());
  });
  it('prefixes and strips a GitHub Pages base path', () => {
    expect(joinBase('/monkey-bar-koeln', '/en/drinks/')).toBe('/monkey-bar-koeln/en/drinks/');
    expect(joinBase('/monkey-bar-koeln/', '/')).toBe('/monkey-bar-koeln/');
    expect(joinBase('/', '/drinks/')).toBe('/drinks/');
    expect(stripBase('/monkey-bar-koeln/', '/monkey-bar-koeln/en/gallery/')).toBe('/en/gallery/');
    expect(stripBase('/', '/en/gallery/')).toBe('/en/gallery/');
  });
});
