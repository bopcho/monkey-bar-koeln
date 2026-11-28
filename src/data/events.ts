type L = { de: string; en: string };
export type Ticket = { label: L; price: number; includes: L; url: string; window: L };
export type BarEvent = {
  slug: string; start: string; end: string; title: L; tagline: string; body: L;
  facts?: { de: string[]; en: string[] }; tickets: Ticket[]; contact?: string; image?: string;
};

export const events: BarEvent[] = [
  {
    slug: 'weihnachtsfeier',
    start: '2026-12-10T18:00:00+01:00',
    end: '2026-12-11T01:00:00+01:00',
    title: { de: 'Gemeinsame Weihnachtsfeier', en: 'Shared Christmas Party' },
    tagline: 'happiness is only real when shared.',
    body: {
      de: 'Noch auf der Suche nach dem perfekten Ort für die Weihnachtsfeier eurer Firma? Feiert mit anderen kleinen Teams über den Dächern von Köln: Wintermenü, Drinks und ein festlicher Welcome-Drink sind inklusive.',
      en: 'Still looking for the perfect venue for your company Christmas party? Celebrate with other small teams above the rooftops of Cologne: a winter menu, drinks and a festive welcome drink are included.',
    },
    facts: {
      de: ['Max. 30 Gäste pro Firma, max. 150 Gäste insgesamt', 'Ab 18 Uhr', 'All-inclusive: 79 € pro Person', 'DJ und Fotobox'],
      en: ['Max. 30 guests per company, max. 150 guests in total', 'From 6 pm', 'All-inclusive: EUR 79 per person', 'DJ and photo booth'],
    },
    tickets: [],
    contact: 'events.thecircle@25hours-hotels.com',
  },
  {
    slug: 'silvester',
    start: '2026-12-31T18:30:00+01:00',
    end: '2027-01-01T03:00:00+01:00',
    title: { de: 'Silvester', en: 'New Year’s Eve' },
    tagline: 'neon 90’s',
    body: {
      de: 'Ein Jahr voller Lachen, Abenteuer und Meilensteine neigt sich dem Ende zu. Lasst uns gemeinsam im 25hours Hotel The Circle in Köln ins neue Jahr feiern – hier findet die größte, wildeste und lauteste Silvesterparty der Stadt statt. NENI und die Monkey Bar bündeln ihre Kräfte, während Hits aus den 90ern, Neonlichter und Retro-Vibes die Kulisse für eine Nacht voller Tanz bilden. Dress code: Come as you are – but add a little 90s touch.',
      en: 'A year full of laughter, adventures and milestones is coming to an end. Let’s ring in the new year together at the 25hours Hotel The Circle in Cologne – home of the biggest, wildest and loudest New Year’s Eve party in town. NENI and the Monkey Bar join forces while 90s hits, neon lights and retro vibes set the scene for a night of dancing. Dress code: Come as you are – but add a little 90s touch.',
    },
    tickets: [
      {
        label: { de: 'Full Version', en: 'Full Version' }, price: 254,
        window: { de: '31.12. 18:30 – 1.1. 3:00', en: '31 Dec 6:30 pm – 1 Jan 3 am' },
        includes: {
          de: 'Aperitif, 5-Gänge-Menü im NENI, Mitternachtssnack, Mitternachts-Prosecco, Bier, Wein, alkoholfreie Getränke, Kaffee',
          en: 'Aperitif, 5-course menu at NENI, midnight snack, midnight prosecco, beer, wine, soft drinks, coffee',
        },
        url: 'https://rausgegangen.de/events/new-years-eve-2026-neon-90s-full-version-0/',
      },
      {
        label: { de: 'Light Version', en: 'Light Version' }, price: 159,
        window: { de: '31.12. 21:30 – 1.1. 3:00', en: '31 Dec 9:30 pm – 1 Jan 3 am' },
        includes: {
          de: 'Aperitif, Mitternachtssnack, Mitternachts-Prosecco, Bier, Wein, alkoholfreie Getränke',
          en: 'Aperitif, midnight snack, midnight prosecco, beer, wine, soft drinks',
        },
        url: 'https://rausgegangen.de/en/events/new-years-eve-2026-neon-90s-light-version-0/',
      },
    ],
    image: 'https://monkeybarkoeln.de/wp-content/uploads/sites/12/2026/10/261005_CIR_NYE_Rausgegangen-Full.png',
  },
];
