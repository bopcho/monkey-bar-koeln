import { describe, it, expect } from 'vitest';
import { barJsonLd } from '../../src/lib/jsonLd';

describe('barJsonLd', () => {
  const ld = barJsonLd('de') as any;
  it('is a BarOrPub with the right address', () => {
    expect(ld['@type']).toBe('BarOrPub');
    expect(ld.address.postalCode).toBe('50670');
    expect(ld.address.streetAddress).toBe('Im Klapperhof 22-24');
  });
  it('lists 7 opening-hours entries with late Fridays', () => {
    expect(ld.openingHoursSpecification).toHaveLength(7);
    const fri = ld.openingHoursSpecification.find((s: any) => s.dayOfWeek === 'https://schema.org/Friday');
    expect(fri).toMatchObject({ opens: '17:00', closes: '02:00' });
  });
  it('links the social profiles', () => {
    expect(ld.sameAs).toContain('https://www.instagram.com/monkeybarcologne');
  });
});
