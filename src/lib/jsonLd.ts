import { site } from '../data/site';
import { weekly, type Weekday } from '../data/hours';
import type { Locale } from '../i18n';

const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export function barJsonLd(locale: Locale): object {
  const openingHoursSpecification = ([1, 2, 3, 4, 5, 6, 0] as Weekday[])
    .filter((d) => weekly[d])
    .map((d) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: `https://schema.org/${days[d]}`, opens: weekly[d]!.open, closes: weekly[d]!.close }));
  return {
    '@context': 'https://schema.org',
    '@type': 'BarOrPub',
    name: locale === 'de' ? 'Monkey Bar Köln' : 'Monkey Bar Cologne',
    url: site.url + (locale === 'en' ? '/en/' : '/'),
    image: 'https://monkeybarkoeln.de/wp-content/uploads/sites/12/2023/12/194_2_25h_Circle_PatriciaParinejad_MonkeyBar_medium-4.jpg',
    logo: site.logo,
    telephone: site.phone,
    email: site.email,
    priceRange: '€€',
    acceptsReservations: false,
    servesCuisine: ['Cocktails', 'Bar bites'],
    address: {
      '@type': 'PostalAddress', streetAddress: site.street, postalCode: site.postalCode,
      addressLocality: site.city, addressCountry: site.country,
    },
    geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng },
    openingHoursSpecification,
    containedInPlace: { '@type': 'Hotel', name: site.hotel },
    sameAs: [site.socials.instagram, site.socials.facebook],
  };
}
