import { describe, it, expect } from 'vitest';
import { cocktails, featured, bites } from '../../src/data/drinks';
import { events } from '../../src/data/events';
import { gallery } from '../../src/data/gallery';
import { getUpcomingEvents } from '../../src/lib/events';

describe('content', () => {
  it('keeps every drink group between 1 and 7 items (Miller)', () => {
    for (const g of cocktails) {
      expect(g.drinks.length).toBeGreaterThan(0);
      expect(g.drinks.length).toBeLessThanOrEqual(7);
    }
  });
  it('matches the Barkarte group sizes', () => {
    expect(cocktails.map((g) => g.drinks.length)).toEqual([5, 6, 5, 3]);
  });
  it('features 3 drinks that exist on the menu', () => {
    const names = cocktails.flatMap((g) => g.drinks.map((d) => d.name));
    expect(featured).toHaveLength(3);
    for (const f of featured) expect(names).toContain(f);
  });
  it('lists bar bites with prices', () => {
    expect(bites.length).toBeGreaterThan(5);
    for (const b of bites) expect(b.price).toBeGreaterThan(0);
  });
  it('hides events once they are over', () => {
    expect(getUpcomingEvents(new Date('2026-12-11T00:00:00Z'), events).map((e) => e.slug)).toEqual(['silvester']);
    expect(getUpcomingEvents(new Date('2027-01-02T00:00:00Z'), events)).toEqual([]);
  });
  it('sorts upcoming events by start', () => {
    expect(getUpcomingEvents(new Date('2026-11-28T12:00:00Z'), events).map((e) => e.slug)).toEqual(['weihnachtsfeier', 'silvester']);
  });
  it('gives every gallery image alt text in both languages', () => {
    expect(gallery.length).toBeGreaterThan(8);
    for (const g of gallery) {
      expect(g.alt.de.length).toBeGreaterThan(0);
      expect(g.alt.en.length).toBeGreaterThan(0);
    }
  });
});
