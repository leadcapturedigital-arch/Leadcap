export type JuiceCategory = 'Greens' | 'Citrus & Roots' | 'Wellness Shots';

export interface SizeOption {
  label: string;
  volume: string;
  price: number;
}

export interface JuiceProduct {
  id: string;
  name: string;
  category: JuiceCategory;
  note?: string;
  ingredients: string;
  description: string;
  calories: number;
  sugarGrams: number;
  vitaminHighlight: string;
  farmOrigin: string;
  image?: string;
  accentHex: string;
  sizes: SizeOption[];
  isSeasonal?: boolean;
}

export const HERO_IMAGE = '/src/assets/images/hero_juice_counter_1796369893688.jpg';
export const CRAFT_IMAGE = '/src/assets/images/craft_fresh_produce_1796369894891.jpg';

export const SIGNATURE_JUICES: JuiceProduct[] = [
  {
    id: 'green-elixir',
    name: 'Green Elixir',
    category: 'Greens',
    note: 'House Favorite',
    ingredients: 'Lacinato Kale, Baby Spinach, Cucumber, Fuji Apple, Lime, Ginger',
    description:
      'Crisp orchard apple and bright lime balance dense mineral-rich leafy greens with a clean ginger finish.',
    calories: 110,
    sugarGrams: 11,
    vitaminHighlight: '180% Daily Vitamin K',
    farmOrigin: 'Salinas Valley Organic Growers',
    image: '/src/assets/images/juice_emerald_greens_1796369893638.jpg',
    accentHex: '#1F4D36',
    sizes: [
      { label: '12 oz', volume: '355 ml', price: 9.5 },
      { label: '16 oz', volume: '473 ml', price: 11.5 },
    ],
  },
  {
    id: 'golden-glow',
    name: 'Golden Glow',
    category: 'Citrus & Roots',
    note: 'Daily Best Seller',
    ingredients: 'Valencia Orange, Blood Orange, Fresh Turmeric Root, Carrot, Black Pepper',
    description:
      'Sun-ripened California citrus pressed with earthy Hawaiian turmeric and a pinch of cracked pepper.',
    calories: 135,
    sugarGrams: 18,
    vitaminHighlight: '240% Daily Vitamin C',
    farmOrigin: 'Ojai Family Citrus Grove',
    image: '/src/assets/images/juice_solar_citrus_1796369894200.jpg',
    accentHex: '#C26D1F',
    sizes: [
      { label: '12 oz', volume: '355 ml', price: 9.5 },
      { label: '16 oz', volume: '473 ml', price: 11.5 },
    ],
  },
  {
    id: 'root-and-pom',
    name: 'Root & Pom',
    category: 'Citrus & Roots',
    note: 'Small Batch',
    ingredients: 'Red Beetroot, Pomegranate, Honeycrisp Apple, Ginger, Lemon',
    description:
      'Velvety ruby beetroot paired with tart whole-pressed pomegranate arils and warming fresh ginger.',
    calories: 140,
    sugarGrams: 19,
    vitaminHighlight: 'Natural Dietary Nitrates',
    farmOrigin: 'Sonoma County Roots Co-op',
    image: '/src/assets/images/juice_ruby_root_1796369893884.jpg',
    accentHex: '#7D2234',
    sizes: [
      { label: '12 oz', volume: '355 ml', price: 10.0 },
      { label: '16 oz', volume: '473 ml', price: 12.0 },
    ],
  },
];

export const SEASONAL_JUICE: JuiceProduct = {
  id: 'hibiscus-bliss',
  name: 'Hibiscus Bliss',
  category: 'Citrus & Roots',
  note: 'Limited Seasonal Press',
  ingredients: 'Seedless Watermelon, Heirloom Strawberry, Key Lime, Garden Mint',
  description:
    'Pressed in small morning batches while peak harvest strawberries and sweet melon are in season. Bright, hydrating, and crisp.',
  calories: 95,
  sugarGrams: 14,
  vitaminHighlight: 'Electrolytes & Lycopene',
  farmOrigin: 'Watsonville Berry Farms',
  image: '/src/assets/images/juice_seasonal_berry_1796369895275.jpg',
  accentHex: '#B8444A',
  isSeasonal: true,
  sizes: [
    { label: '12 oz', volume: '355 ml', price: 10.0 },
    { label: '16 oz', volume: '473 ml', price: 12.0 },
  ],
};

export const BAR_MENU_JUICES: JuiceProduct[] = [
  {
    id: 'crisp-celery',
    name: 'Crisp Celery & Mint',
    category: 'Greens',
    ingredients: 'Organic Celery Hearts, English Cucumber, Spearmint, Meyer Lemon',
    description: 'Clean, mineral-forward hydration with zero fruit sugars and cool garden mint.',
    calories: 55,
    sugarGrams: 4,
    vitaminHighlight: 'Hydrating Potassium',
    farmOrigin: 'Half Moon Bay Farms',
    accentHex: '#2E6146',
    sizes: [
      { label: '12 oz', volume: '355 ml', price: 8.5 },
      { label: '16 oz', volume: '473 ml', price: 10.5 },
    ],
  },
  {
    id: 'orchard-greens',
    name: 'Orchard Greens',
    category: 'Greens',
    ingredients: 'Romaine, Parsley, Granny Smith Apple, Fennel Bulb, Lemon',
    description: 'A gentler green blend lifted by crisp green apple and aromatic sweet fennel.',
    calories: 100,
    sugarGrams: 12,
    vitaminHighlight: 'Chlorophyll & Folate',
    farmOrigin: 'Petaluma Greenhouses',
    accentHex: '#3A6B4C',
    sizes: [
      { label: '12 oz', volume: '355 ml', price: 9.0 },
      { label: '16 oz', volume: '473 ml', price: 11.0 },
    ],
  },
  {
    id: 'valencia-cayenne',
    name: 'Valencia & Cayenne',
    category: 'Citrus & Roots',
    ingredients: 'Valencia Orange, Ruby Grapefruit, Raw Agave, Crushed Cayenne',
    description: 'Bright morning citrus followed by a subtle, lingering warmth of red cayenne.',
    calories: 125,
    sugarGrams: 17,
    vitaminHighlight: '210% Daily Vitamin C',
    farmOrigin: 'Ojai Family Citrus Grove',
    accentHex: '#C96124',
    sizes: [
      { label: '12 oz', volume: '355 ml', price: 9.0 },
      { label: '16 oz', volume: '473 ml', price: 11.0 },
    ],
  },
  {
    id: 'charcoal-lemonade',
    name: 'Charcoal Lemonade',
    category: 'Citrus & Roots',
    ingredients: 'Meyer Lemon, Activated Coconut Charcoal, Raw Maple, Filtered Spring Water',
    description: 'Lightly sweetened tart lemonade with food-grade coconut charcoal.',
    calories: 70,
    sugarGrams: 10,
    vitaminHighlight: 'Cold-Pressed Lemon Zest',
    farmOrigin: 'Capay Valley Citrus',
    accentHex: '#343A36',
    sizes: [
      { label: '12 oz', volume: '355 ml', price: 8.5 },
      { label: '16 oz', volume: '473 ml', price: 10.5 },
    ],
  },
  {
    id: 'ginger-fire-shot',
    name: 'Ginger Turmeric Shot',
    category: 'Wellness Shots',
    ingredients: 'Peruvian Ginger Root, Fresh Turmeric, Lemon, Cayenne',
    description: 'Concentrated 2 oz cold-pressed root tonic for crisp morning warmth.',
    calories: 25,
    sugarGrams: 2,
    vitaminHighlight: 'Active Gingerols',
    farmOrigin: 'Kauai & Capay Roots',
    accentHex: '#B66F1D',
    sizes: [{ label: '2 oz', volume: '60 ml', price: 4.5 }],
  },
  {
    id: 'wheatgrass-lemon-shot',
    name: 'Wheatgrass & Lemon Shot',
    category: 'Wellness Shots',
    ingredients: 'Freshly Snipped Wheatgrass, Meyer Lemon, Peppermint Oil',
    description: 'Pressed to order from living trays for pure green chlorophyll vitality.',
    calories: 20,
    sugarGrams: 1,
    vitaminHighlight: 'Pure Chlorophyll',
    farmOrigin: 'Local Hydroponic Trays',
    accentHex: '#245838',
    sizes: [{ label: '2 oz', volume: '60 ml', price: 4.5 }],
  },
];

export const ALL_JUICES: JuiceProduct[] = [
  ...SIGNATURE_JUICES,
  SEASONAL_JUICE,
  ...BAR_MENU_JUICES,
];
