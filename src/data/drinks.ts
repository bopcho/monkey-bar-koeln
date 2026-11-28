// Source: Barkarte PDF (221017_CIR_MB_Barkarte_Mobil.pdf). Prices in EUR incl. VAT.
// The PDF dates from Oct 2022 — confirm current prices with the bar before launch.
export type Drink = { name: string; price: number; ingredients: string; tag?: 'low' | 'zero'; origin?: string };
export type DrinkGroup = {
  id: 'jungle' | 'urban' | 'epic-nights' | 'monkey-see';
  title: string;
  subtitle: { de: string; en: string };
  drinks: Drink[];
};
export type BarBite = { name: string; price: number; description?: string; diet?: 'V' | 'VN' };

export const cocktails: DrinkGroup[] = [
  {
    id: 'jungle', title: 'Jungle',
    subtitle: { de: 'Monkey’s Cocktail-Safari', en: 'Monkey’s cocktail safari' },
    drinks: [
      { name: 'Mad Monkey Mai Tai', price: 15.5, ingredients: 'Bacardi Rum Blend, Cointreau, Orgeat, Lemon' },
      { name: 'Grey Great Ape', price: 16.5, ingredients: 'Grey Goose Vodka, Honey, Lemon, Lychee, Thomas Henry Spicy Ginger' },
      { name: 'Not Your Honey', price: 15, ingredients: 'Chivas Regal, Melon, Aromatic Bitters, Honey' },
      { name: 'La Perra Rosa', price: 16, ingredients: 'Patrón Silver, Raspberry, Elderflower, Lemon, Vegan Egg White, Cherry Bitters' },
      { name: 'Zero F*cks, Just Stag', price: 16, ingredients: 'Jägermeister Orange, Lemon, Cherry, Orgeat, Thomas Henry Tonic Water' },
    ],
  },
  {
    id: 'urban', title: 'Urban',
    subtitle: { de: 'Internationale Drinks mit Monkey-Twist', en: 'International drinking with a monkey twist' },
    drinks: [
      { name: 'Watermelon Ape', price: 15.5, ingredients: 'Portobello Road Gin, Lemon, Watermelon, Vegan Egg White' },
      { name: 'Forbidden Fruit', price: 15, ingredients: 'Cherry Blossom, 42 Below Vodka, St. Germain Elderflower Liqueur, Thomas Henry Bitter Lemon' },
      { name: 'Basil Highball', price: 15, ingredients: 'Bombay Sapphire Gin, Homemade Basil Cordial, Thomas Henry Soda Water' },
      { name: 'Monkey Spicy Margarita', price: 14, ingredients: 'El Jimador Tequila, Cointreau, Tabasco, Agave, Lemon' },
      { name: 'Tapped Paloma', price: 16, ingredients: 'Patrón Silver, Lime, Salt, Grapefruit Lemonade' },
      { name: 'Fifty Shades of Ape', price: 15.5, ingredients: 'Bombay Sapphire Gin, Lillet Blanc, Lemon, Rose' },
    ],
  },
  {
    id: 'epic-nights', title: 'Epic Nights and Early Mornings',
    subtitle: { de: 'No & Low Alcohol für Erwachsene', en: 'No & low alcohol drinks for grown-ups' },
    drinks: [
      { name: 'Wildberry Monkey', price: 15, tag: 'low', ingredients: 'St. Germain Elderflower Liqueur, Black Currant, Lemon, Crémant de Limoux' },
      { name: 'Bite Me', price: 14.5, tag: 'low', ingredients: 'Apricot Brandy, Lemon, Grapefruit, Thomas Henry Ginger Ale' },
      { name: 'Safe Word', price: 13.5, tag: 'zero', ingredients: 'Pentire Adrift, Martini Floreale, Kaltenthaler Italian Aperitivo, Lime Cordial, Cherry Blossom' },
      { name: 'Mom’s Watching', price: 13.5, tag: 'zero', ingredients: 'Kaltenthaler Juniper, Passion Fruit, Lemon, Vanilla' },
      { name: 'No Comment', price: 13.5, tag: 'zero', ingredients: 'Kaltenthaler Juniper, Lemon, Kaltenthaler Vermouth, Cranberry, Grenadine' },
    ],
  },
  {
    id: 'monkey-see', title: 'Monkey See, Monkey Do',
    subtitle: { de: 'Inspiriert von unseren Freunden', en: 'Inspired by our friends' },
    drinks: [
      { name: 'Ube Island Breeze', price: 16.5, origin: 'Monkey Bar, Dubai', ingredients: 'Patrón Reposado, Disaronno Amaretto, Violet Syrup, Lemon, Vegan Egg White' },
      { name: 'Pink Drift', price: 15, origin: 'Twin Tin Bar, Cologne', ingredients: '42 Below Vodka, Raspberry, Coconut, Lemon, Thomas Henry Soda Water' },
      { name: 'Pornstar Martini', price: 16, origin: 'Townhouse Bar, London', ingredients: '42 Below Vodka, Passion Fruit, Lime, Vanilla, Sparkling Wine' },
    ],
  },
];

export const featured = ['Mad Monkey Mai Tai', 'Watermelon Ape', 'Pornstar Martini'];

export const longdrinks = ['Aperol Spritz', 'Moscow Mule', 'Dark and Stormy', 'Skinny Bitch', 'Vodka Red Bull', 'Cuba Libre', 'Mezcal Mule'];

export const bites: BarBite[] = [
  { name: 'Nuts', price: 4, diet: 'V' },
  { name: 'Loaded Nachos', price: 9, diet: 'VN', description: 'Sriracha Aioli, Avocado Mix, Coriander · add chicken / planted chicken +4' },
  { name: 'Sweet Potato Fries', price: 7, diet: 'VN' },
  { name: 'Popcorn Falafel', price: 10, diet: 'VN', description: 'Lime-Ginger-Soy-Tahina' },
  { name: 'NENI’s Hummus Plate', price: 10.5, diet: 'VN', description: 'Curry Mango, Beetroot or Classic Hummus, Pita Bread' },
  { name: 'Corn Ribs', price: 9.5, diet: 'VN', description: 'Harissa Glaze, Lime, Tahina, Sesame Dukkah, Coriander' },
  { name: 'Chicken Tacos', price: 11, description: 'Pulled Chicken, Pico de Gallo, Amba Sauce · vegan with planted chicken' },
  { name: 'Korean Fried Chicken Bites', price: 9.5, description: 'with Mango Aioli' },
  { name: 'Korean Fried Tofu Bites', price: 9.5, diet: 'VN', description: 'with Mango Aioli' },
  { name: 'Moroccan Cigars', price: 12, description: 'Crispy Filo, Minced Beef, Moroccan Spices, Pine Nuts, Har Bracha Tahina' },
  { name: 'Stockfish Balls (3 pcs.)', price: 10, description: 'Harissa Mayonnaise, Frisée Salad' },
  { name: 'NENI Cheesecake', price: 10, diet: 'V', description: 'Sour Cream, Lime' },
];

export const formatPrice = (p: number, locale: 'de' | 'en') =>
  locale === 'de' ? p.toFixed(p % 1 ? 1 : 0).replace('.', ',') : p.toFixed(p % 1 ? 1 : 0);
