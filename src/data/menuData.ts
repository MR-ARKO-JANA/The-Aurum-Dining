export type MenuEditionId = 'edition-3' | 'new-menu' | 'descriptive';

export type DietaryType = 'Veg' | 'Non-Veg';

export interface MenuItem {
  id: string;
  name: string;
  category: string;
  edition: MenuEditionId;
  dietary: DietaryType;
  price: number;
  description: string;
  isSignature?: boolean;
  image?: string;
}

export interface MenuEditionMeta {
  id: MenuEditionId;
  label: string;
  subtitle: string;
}

export const MENU_EDITIONS: MenuEditionMeta[] = [
  {
    id: 'edition-3',
    label: 'Luxury Edition 3',
    subtitle: 'Our flagship multi-cuisine fine dining collection',
  },
  {
    id: 'new-menu',
    label: 'New Menu',
    subtitle: 'Seasonal chef introductions & contemporary plates',
  },
  {
    id: 'descriptive',
    label: "Chef's Descriptive Menu",
    subtitle: 'Tasting notes, origin stories & pairing highlights',
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // === LUXURY EDITION 3 ===
  {
    id: 'ed3-kasundi-prawns',
    name: 'Kasundi Grilled Prawns',
    category: 'Tandoor & Charcoal',
    edition: 'edition-3',
    dietary: 'Non-Veg',
    price: 645,
    description: 'Jumbo tiger prawns marinated in aged Bengal mustard kasundi, charred over glowing coals with garlic butter.',
    isSignature: true,
    image: '/media/signature-1.jpg',
  },
  {
    id: 'ed3-mutton-gilafi',
    name: 'Mutton Gilafi Kebab',
    category: 'Tandoor & Charcoal',
    edition: 'edition-3',
    dietary: 'Non-Veg',
    price: 595,
    description: 'Hand-minced tender lamb skewers cloaked in tri-color bell peppers, fresh coriander, and saffron-kissed spices.',
    isSignature: true,
    image: '/media/herb-cutlet.jpg',
  },
  {
    id: 'ed3-murgh-kalmi',
    name: 'Murgh Kalmi Kebab',
    category: 'Tandoor & Charcoal',
    edition: 'edition-3',
    dietary: 'Non-Veg',
    price: 495,
    description: 'Cashew and hung-curd marinated chicken drumsticks roasted in the clay oven until smoky and golden.',
    isSignature: true,
    image: '/media/signature-2.jpg',
  },
  {
    id: 'ed3-paneer-zafrani',
    name: 'Zafrani Paneer Tikka',
    category: 'Tandoor & Charcoal',
    edition: 'edition-3',
    dietary: 'Veg',
    price: 425,
    description: 'House-pressed malai paneer marinated in Kashmiri saffron, cardamom, and hung curd, blistered in the tandoor.',
    image: '/media/chef-plating.jpg',
  },
  {
    id: 'ed3-chingri-malai',
    name: 'Chingri Macher Malai Curry',
    category: 'Royal Bengali Heritage',
    edition: 'edition-3',
    dietary: 'Non-Veg',
    price: 675,
    description: 'Succulent prawns simmered gently in fresh coconut cream, whole green cardamom, bay leaf, and golden ghee.',
    isSignature: true,
    image: '/media/signature-7.jpg',
  },
  {
    id: 'ed3-kosha-mangsho',
    name: 'Aurum Kosha Mangsho',
    category: 'Royal Bengali Heritage',
    edition: 'edition-3',
    dietary: 'Non-Veg',
    price: 625,
    description: 'Slow-braised Bengal-style mutton in caramelized onion, roasted whole spices, and cold-pressed mustard oil.',
    image: '/media/signature-8.jpg',
  },
  {
    id: 'ed3-basanti-pulao',
    name: 'Kesar Basanti Pulao',
    category: 'Royal Bengali Heritage',
    edition: 'edition-3',
    dietary: 'Veg',
    price: 325,
    description: 'Fragrant Gobindobhog rice cooked in pure ghee with saffron strands, toasted cashews, and golden raisins.',
    image: '/media/spread-continental.jpg',
  },
  {
    id: 'ed3-prawn-har-gow',
    name: 'Prawn Har Gow',
    category: 'Oriental Wok & Dimsum',
    edition: 'edition-3',
    dietary: 'Non-Veg',
    price: 445,
    description: 'Translucent crystal-skin dumplings filled with sweet tiger prawn, bamboo shoot, and toasted sesame oil.',
    isSignature: true,
    image: '/media/signature-6.jpg',
  },
  {
    id: 'ed3-chilli-cashew',
    name: 'Wok-Tossed Chilli Cashew Chicken',
    category: 'Oriental Wok & Dimsum',
    edition: 'edition-3',
    dietary: 'Non-Veg',
    price: 475,
    description: 'Flash-seared chicken tossed with sun-dried chillies, roasted cashews, bell peppers, and aged soy glaze.',
    image: '/media/signature-3.jpg',
  },
  {
    id: 'ed3-hakka-noodles',
    name: 'Smoked Garlic Hakka Noodles',
    category: 'Oriental Wok & Dimsum',
    edition: 'edition-3',
    dietary: 'Veg',
    price: 365,
    description: 'Hand-pulled noodles tossed over high wok flames with shiitake mushrooms, baby bok choy, and burnt garlic.',
    image: '/media/signature-4.jpg',
  },
  {
    id: 'ed3-burrata-pizza',
    name: 'Burrata Pizza',
    category: 'Wood-Fired Continental',
    edition: 'edition-3',
    dietary: 'Veg',
    price: 625,
    description: '48-hour fermented sourdough crust with San Marzano tomato sauce, creamy artisanal burrata, and sweet basil.',
    isSignature: true,
    image: '/media/burrata-pizza.jpg',
  },
  {
    id: 'ed3-brioche-burger',
    name: 'Aurum Reserve Brioche Burger',
    category: 'Wood-Fired Continental',
    edition: 'edition-3',
    dietary: 'Non-Veg',
    price: 525,
    description: 'Flame-grilled gourmet patty layered with aged cheddar, caramelized onions, and truffle aioli on toasted brioche.',
    image: '/media/gourmet-burger.jpg',
  },
  {
    id: 'ed3-nolen-gur-sandesh',
    name: 'Nolen Gur Sandesh',
    category: 'Artisanal Desserts',
    edition: 'edition-3',
    dietary: 'Veg',
    price: 295,
    description: 'Silky hand-kneaded chhena infused with winter date-palm jaggery and garnished with roasted pistachio slivers.',
    isSignature: true,
  },
  {
    id: 'ed3-classic-tiramisu',
    name: 'Classic Tiramisu',
    category: 'Artisanal Desserts',
    edition: 'edition-3',
    dietary: 'Veg',
    price: 395,
    description: 'Espresso-soaked savoiardi layered with whipped mascarpone zabaglione and dark Valrhona cocoa.',
    isSignature: true,
  },

  // === NEW MENU ===
  {
    id: 'new-truffle-mushroom-dimsum',
    name: 'Wild Mushroom & Truffle Crystal Dumpling',
    category: 'Oriental Wok & Dimsum',
    edition: 'new-menu',
    dietary: 'Veg',
    price: 415,
    description: 'Steamed translucent parcels of shiitake, oyster mushroom, water chestnut, and black truffle oil.',
    isSignature: true,
    image: '/media/signature-6.jpg',
  },
  {
    id: 'new-pan-seared-bhetki',
    name: 'Gondhoraj Butter-Poached Kolkata Bhetki',
    category: 'Wood-Fired Continental',
    edition: 'new-menu',
    dietary: 'Non-Veg',
    price: 695,
    description: 'Wild-caught Kolkata bhetki fillet glazed in aromatic Gondhoraj lime beurre blanc over herb mash.',
    isSignature: true,
    image: '/media/chef-plating.jpg',
  },
  {
    id: 'new-wok-prawn-noodles',
    name: 'Char-Grilled Tiger Prawn Wok Noodles',
    category: 'Oriental Wok & Dimsum',
    edition: 'new-menu',
    dietary: 'Non-Veg',
    price: 545,
    description: 'Smoky Cantonese-style wheat noodles tossed with charred tiger prawns, scallions, and XO chilli oil.',
    image: '/media/signature-5.jpg',
  },
  {
    id: 'new-awadhi-subz-galouti',
    name: 'Smoked Subz Galouti on Ulte Tawe Paratha',
    category: 'Tandoor & Charcoal',
    edition: 'new-menu',
    dietary: 'Veg',
    price: 445,
    description: 'Melt-in-mouth smoked lotus stem and lentil medallions infused with rose water and royal potli masala.',
    image: '/media/herb-cutlet.jpg',
  },
  {
    id: 'new-saffron-shorba',
    name: 'Imperial Broth & Enoki Hotpot Bowl',
    category: 'Royal Bengali Heritage',
    edition: 'new-menu',
    dietary: 'Veg',
    price: 345,
    description: 'Dual-simmered aromatic herbal broth with enoki mushrooms, silken tofu, and roasted garlic crisp.',
    image: '/media/signature-8.jpg',
  },

  // === CHEF'S DESCRIPTIVE MENU ===
  {
    id: 'desc-kasundi-prawns',
    name: 'Kasundi Grilled Prawns — Chef’s Tasting Note',
    category: 'Tandoor & Charcoal',
    edition: 'descriptive',
    dietary: 'Non-Veg',
    price: 645,
    description: 'Origin: Coastal Bengal meets Charcoal Grill. Aged fermented mustard seeds cut through sweet tiger prawn richness; finished with browned butter and charred lemon.',
    isSignature: true,
    image: '/media/signature-1.jpg',
  },
  {
    id: 'desc-chingri-malai',
    name: 'Chingri Macher Malai Curry — Heritage Note',
    category: 'Royal Bengali Heritage',
    edition: 'descriptive',
    dietary: 'Non-Veg',
    price: 675,
    description: 'Origin: 19th-Century Zamindari Kitchens. First-press coconut milk emulsified gently with green cardamom and ghee—never boiled—to preserve its velvet sheen.',
    isSignature: true,
    image: '/media/signature-7.jpg',
  },
  {
    id: 'desc-burrata-pizza',
    name: 'Burrata Pizza — Artisanal Craft Note',
    category: 'Wood-Fired Continental',
    edition: 'descriptive',
    dietary: 'Veg',
    price: 625,
    description: 'Origin: Naples-inspired 48h Cold Fermentation. High-hydration dough baked at 430°C for an airy cornicione, topped post-oven with cool Pugliese-style burrata.',
    isSignature: true,
    image: '/media/burrata-pizza.jpg',
  },
  {
    id: 'desc-nolen-gur',
    name: 'Nolen Gur Sandesh — Patisserie Note',
    category: 'Artisanal Desserts',
    edition: 'descriptive',
    dietary: 'Veg',
    price: 295,
    description: 'Origin: Winter Harvest of Bengal. Freshly curdled milk kneaded warm with smoky liquid date-palm jaggery for a delicate caramel-floral finish.',
    isSignature: true,
  },
];
