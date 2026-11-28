export type GalleryItem = { src: string; alt: { de: string; en: string }; w: number; h: number; credit?: string };

const base = 'https://monkeybarkoeln.de/wp-content/uploads/sites/12';
const insta = (id: string, kind = 'image'): GalleryItem => ({
  src: `https://media-api.flockler.com/instagram/${kind}/${id}`,
  alt: { de: 'Instagram-Beitrag der Monkey Bar Köln', en: 'Instagram post by Monkey Bar Cologne' },
  w: 1080, h: 1350,
});

export const heroImage: GalleryItem = {
  src: `${base}/2023/12/194_2_25h_Circle_PatriciaParinejad_MonkeyBar_medium-4.jpg`,
  alt: { de: 'Die Monkey Bar im 8. Stock des 25hours Hotel The Circle', en: 'The Monkey Bar on the 8th floor of the 25hours Hotel The Circle' },
  w: 1400, h: 933, credit: 'Patricia Parinejad',
};

/**
 * Photo for the view section (floor 8). From 25hours' own Monkey Bar Cologne page.
 * Other candidates from that page, if this one isn't the interior you want:
 *   https://25hours-hotels.com/wp-content/uploads/sites/39/2024/08/25h_thecircle_monkeybar_menu.jpg
 *   https://25hours-hotels.com/wp-content/uploads/sites/39/2024/08/25h_thecircle_monkeybar_findus.jpg
 */
export const interiorImage: GalleryItem = {
  src: 'https://25hours-hotels.com/wp-content/uploads/sites/39/2024/08/25h_thecircle_monkeybar_header.jpg',
  alt: { de: 'Die Monkey Bar im 25hours Hotel The Circle', en: 'The Monkey Bar at the 25hours Hotel The Circle' },
  w: 1000, h: 750, credit: '25hours Hotels',
};

export const teamImages: GalleryItem[] = [
  { src: `${base}/2024/01/Screenshot-2024-01-11-094423.png`, w: 800, h: 1000,
    alt: { de: 'Ein Barkeeper gießt einen Drink aus dem Shaker durch ein Sieb ins Cocktailglas.', en: 'A bartender strains a drink from the shaker into a cocktail glass.' } },
  { src: `${base}/2024/01/MB_cologne-inst.png`, w: 800, h: 1000,
    alt: { de: 'Ein Barkeeper schenkt in der Monkey Bar Köln ein Cocktailglas ein.', en: 'A bartender pours into a cocktail glass at Monkey Bar Cologne.' } },
  { src: `${base}/2024/01/Screenshot-2024-01-11-093736.png`, w: 800, h: 1000,
    alt: { de: 'Ein lächelnder Barkeeper in Monkey-Bar-Uniform mit einem Drink in der Hand.', en: 'A smiling bartender in Monkey Bar uniform holding a drink.' } },
];

export const gallery: GalleryItem[] = [
  heroImage,
  interiorImage,
  ...teamImages,
  ...['4007839752402091743', '4031787987373889200', '4038999567000833762', '4017278889336049933',
      '4023707963092511059', '4008529983164934662', '4028699207360259831', '4014271841341977901',
      '4030362150925760947', '3993944739627413713', '4011505296484254006', '4021661334781365145'].map((id) => insta(id)),
];
