export interface PlatterDish {
  id: string;
  name: string;
  subtitle: string;
  cuisine: string;
  price: number;
  dietary: 'Non-Veg' | 'Veg';
  description: string;
  tags: string[];
  image: string;
}

export interface CulinaryStage {
  id: string;
  step: string;
  label: string;
  title: string;
  description: string;
  ctaText: string;
  ctaHref: string;
  image: string;
  video?: string;
  accentNote: string;
}

export interface FlameBestSeller {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  dietary: 'Non-Veg' | 'Veg';
  image: string;
  chefNote: string;
  ingredients: string[];
}

export interface AmbiencePanel {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  capacity: string;
  image: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const CONTACT = {
  brand: 'The Aurum Dining',
  parentBrand: 'by The Lay Lawn',
  phoneDisplay: '+91 9903249799',
  phoneRaw: '9903249799',
  telHref: 'tel:+919903249799',
  address: 'New Town Action Area II, Kolkata, West Bengal',
  mapsHref:
    'https://www.google.com/maps/search/?api=1&query=New+Town+Action+Area+II+Kolkata',
  hours: '12:00 PM – 11:30 PM • Open All Days',
};

export const MARQUEE_ITEMS = [
  'ROYAL BENGALI HERITAGE',
  'MUGHLAI & TANDOOR',
  'ORIENTAL WOK & DIMSUM',
  'ARTISANAL WOOD-FIRED CONTINENTAL',
  'THE LAY LAWN OUTDOOR DINING',
  'BESPOKE LUXURY CATERING',
  'NEW TOWN ACTION AREA II • KOLKATA',
];

export const PLATTER_DISHES: PlatterDish[] = [
  {
    id: 'kasundi-grilled-prawns',
    name: 'Kasundi Grilled Prawns',
    subtitle: 'কাসুন্দি গ্রিলড চিংড়ি',
    cuisine: 'Bengali Coastal Grill',
    price: 645,
    dietary: 'Non-Veg',
    description:
      'Jumbo tiger prawns marinated in aged Bengal mustard kasundi, charred over glowing coals and finished with browned garlic butter.',
    tags: ['Signature', 'Charcoal Grill', 'Coastal'],
    image: '/media/signature-1.jpg',
  },
  {
    id: 'mutton-gilafi-kebab',
    name: 'Mutton Gilafi Kebab',
    subtitle: 'মাটন গিলাফি কাবাব',
    cuisine: 'Awadhi Tandoor',
    price: 595,
    dietary: 'Non-Veg',
    description:
      'Hand-minced tender lamb skewers cloaked in finely diced bell peppers, fresh coriander, and saffron-kissed royal spices.',
    tags: ['Tandoor', 'Slow-Spiced', 'House Favorite'],
    image: '/media/herb-cutlet.jpg',
  },
  {
    id: 'chingri-malai-curry',
    name: 'Chingri Macher Malai Curry',
    subtitle: 'চিংড়ি মাছের মালাইকারি',
    cuisine: 'Royal Bengali',
    price: 675,
    dietary: 'Non-Veg',
    description:
      'Succulent prawns simmered gently in fresh coconut cream, whole cardamom, bay leaf, and golden ghee.',
    tags: ['Heritage', 'Velvety Coconut', 'Mild'],
    image: '/media/signature-7.jpg',
  },
  {
    id: 'murgh-kalmi-kebab',
    name: 'Murgh Kalmi Kebab',
    subtitle: 'মুর্গ কলমি কাবাব',
    cuisine: 'Mughlai Clay Oven',
    price: 495,
    dietary: 'Non-Veg',
    description:
      'Cashew and hung-curd marinated chicken drumsticks roasted in our clay tandoor until smoky, juicy, and golden.',
    tags: ['Clay Oven', 'Cashew Marinade', 'Smoky'],
    image: '/media/signature-2.jpg',
  },
  {
    id: 'prawn-har-gow',
    name: 'Prawn Har Gow',
    subtitle: 'প্রন হার গাউ',
    cuisine: 'Cantonese Dimsum',
    price: 445,
    dietary: 'Non-Veg',
    description:
      'Translucent crystal-skin dumplings filled with sweet tiger prawn, bamboo shoot, and sesame oil, steamed to order.',
    tags: ['Steamed', 'Artisanal Dimsum', 'Delicate'],
    image: '/media/signature-6.jpg',
  },
  {
    id: 'burrata-pizza',
    name: 'Burrata Pizza',
    subtitle: 'বুরাটা পিৎজা',
    cuisine: 'Wood-Fired Italian',
    price: 625,
    dietary: 'Veg',
    description:
      '48-hour fermented sourdough crust topped with San Marzano tomato sauce, creamy artisanal burrata, and sweet basil.',
    tags: ['Wood-Fired', 'Vegetarian', 'Artisanal'],
    image: '/media/burrata-pizza.jpg',
  },
  {
    id: 'nolen-gur-sandesh',
    name: 'Nolen Gur Sandesh',
    subtitle: 'নলেন গুড়ের সন্দেশ',
    cuisine: 'Bengali Confection',
    price: 295,
    dietary: 'Veg',
    description:
      'Silky hand-kneaded chhena infused with winter date-palm jaggery and garnished with roasted pistachio slivers.',
    tags: ['Dessert', 'Heritage Sweet', 'Vegetarian'],
    image: '/media/chef-plating.jpg',
  },
  {
    id: 'classic-tiramisu',
    name: 'Classic Tiramisu',
    subtitle: 'ক্লাসিক তিরামিসু',
    cuisine: 'European Patisserie',
    price: 395,
    dietary: 'Veg',
    description:
      'Espresso-soaked savoiardi layered with whipped mascarpone zabaglione and a generous dusting of dark Valrhona cocoa.',
    tags: ['Patisserie', 'Espresso', 'Vegetarian'],
    image: '/media/spread-continental.jpg',
  },
];

export const CULINARY_STAGES: CulinaryStage[] = [
  {
    id: 'arrival',
    step: '01',
    label: 'THE ARRIVAL',
    title: 'Warm Gold & Evening Calm',
    description:
      'Step beneath woven cane lanterns and lotus-carved sandstone into New Town’s most intimate dining sanctuary—where amber light sets the mood before the first course arrives.',
    ctaText: 'Explore Ambience',
    ctaHref: '#ambience',
    image: '/media/hero-ambience-1.png',
    video: '/media/arrival-ambience.mp4',
    accentNote: 'Sanctuary of Warm Hospitality',
  },
  {
    id: 'crafted-by-fire',
    step: '02',
    label: 'CRAFTED BY FIRE',
    title: 'Charcoal, Clay Oven & Wok',
    description:
      'Whole star anise, cinnamon bark, dry red chillies, bay leaf, and green cardamom bloom in seasoned cast iron and glowing charcoal—infusing every kebab and wok toss with unmistakable aroma.',
    ctaText: 'See Flame Best-Sellers',
    ctaHref: '#best-sellers',
    image: '/media/signature-3.jpg',
    video: '/media/charcoal-spices.mp4',
    accentNote: 'Live Charcoal & Whole Spices',
  },
  {
    id: 'the-pour',
    step: '03',
    label: 'THE POUR',
    title: 'Precision at the Pass',
    description:
      'Silky gravies, saffron reductions, and hand-picked microgreens are finished tableside and at the pass—balancing heritage richness with contemporary finesse.',
    ctaText: 'Watch Kitchen Film',
    ctaHref: '#our-story',
    image: '/media/chef-plating.jpg',
    video: '/media/kitchen-finishing.mp4',
    accentNote: 'Chef’s Finishing Touch',
  },
  {
    id: 'royal-feast',
    step: '04',
    label: 'THE ROYAL FEAST',
    title: 'Celebrations on The Lay Lawn',
    description:
      'From intimate candlelit dinners to grand milestone banquets under the open sky, every table is curated with multi-cuisine abundance and seamless service.',
    ctaText: 'Explore Outlets',
    ctaHref: '#ambience',
    image: '/media/banquet-toast.jpg',
    video: '/media/outlets-feast.mp4',
    accentNote: 'Fine Dining & Bespoke Catering',
  },
];

export const FLAME_BEST_SELLERS: FlameBestSeller[] = [
  {
    id: 'flame-kasundi-prawns',
    name: 'Kasundi Grilled Prawns',
    subtitle: 'Charcoal-seared tiger prawns',
    price: 645,
    dietary: 'Non-Veg',
    image: '/media/signature-1.jpg',
    chefNote:
      'Marinated for 4 hours in house-fermented Bengal mustard kasundi, charred over binchotan-style coals for a smoky caramel crust.',
    ingredients: ['Jumbo Tiger Prawns', 'Bengal Kasundi', 'Garlic Butter', 'Kaffir Lime'],
  },
  {
    id: 'flame-gilafi-kebab',
    name: 'Mutton Gilafi Kebab',
    subtitle: 'Jewelled Awadhi seekh',
    price: 595,
    dietary: 'Non-Veg',
    image: '/media/herb-cutlet.jpg',
    chefNote:
      'Finely hand-minced lamb shoulder wrapped in a vibrant mosaic of bell peppers and herbs, blistered inside our 450°C clay tandoor.',
    ingredients: ['Tender Lamb Mince', 'Tri-Color Peppers', 'Saffron', 'Roasted Cumin'],
  },
  {
    id: 'flame-chilli-cashew',
    name: 'Wok-Tossed Chilli Cashew Chicken',
    subtitle: 'Blistered dry red chilli & wok hei',
    price: 475,
    dietary: 'Non-Veg',
    image: '/media/signature-3.jpg',
    chefNote:
      'Flash-seared in a smoking carbon-steel wok with sun-dried Sichuan chillies, toasted cashews, and aged dark soy glaze.',
    ingredients: ['Chicken Thigh', 'Sun-Dried Chillies', 'Roasted Cashews', 'Spring Onion'],
  },
  {
    id: 'flame-burrata-pizza',
    name: 'Wood-Fired Burrata Pizza',
    subtitle: '48-hour sourdough crust',
    price: 625,
    dietary: 'Veg',
    image: '/media/burrata-pizza.jpg',
    chefNote:
      'Leopard-spotted blistered crust straight from our stone deck oven, crowned with cool creamy burrata and basil oil.',
    ingredients: ['Sourdough Crust', 'San Marzano Tomato', 'Artisanal Burrata', 'Fresh Basil'],
  },
  {
    id: 'flame-wok-noodles',
    name: 'Smoked Garlic Hakka Noodles',
    subtitle: 'High-flame wok specialty',
    price: 365,
    dietary: 'Veg',
    image: '/media/signature-4.jpg',
    chefNote:
      'Hand-pulled noodles tossed over roaring wok flames with shiitake mushrooms, baby bok choy, and toasted sesame.',
    ingredients: ['Artisan Noodles', 'Shiitake Mushroom', 'Baby Bok Choy', 'Burnt Garlic'],
  },
  {
    id: 'flame-brioche-burger',
    name: 'Aurum Reserve Brioche Burger',
    subtitle: 'Flame-grilled gourmet patty',
    price: 525,
    dietary: 'Non-Veg',
    image: '/media/gourmet-burger.jpg',
    chefNote:
      'Double-seared tenderloin & herb patty layered with aged cheddar, caramelized onions, and truffle aioli on toasted brioche.',
    ingredients: ['Toasted Brioche', 'Flame-Grilled Patty', 'Aged Cheddar', 'Truffle Aioli'],
  },
];

export const AMBIENCE_PANELS: AmbiencePanel[] = [
  {
    id: 'fine-dining-hall',
    index: '01',
    title: 'Fine Dining Hall',
    subtitle: 'Indoor Sanctuary • 72 Covers',
    description:
      'Warm cane pendant lighting, emerald velvet seating, and lotus bas-relief artistry create a refined indoor setting for family dinners and corporate hosting.',
    capacity: 'Intimate Tables & Private Alcoves',
    image: '/media/hero-ambience-1.png',
  },
  {
    id: 'the-lay-lawn',
    index: '02',
    title: 'The Lay Lawn',
    subtitle: 'Garden Pavilion • 180+ Guests',
    description:
      'Surrounded by lush greenery in New Town Action Area II, our open-air lawn transitions effortlessly from golden-hour mocktails to starlit celebrations.',
    capacity: 'Open-Air Dining & Milestone Soirées',
    image: '/media/hero-ambience-2.png',
  },
  {
    id: 'bespoke-catering',
    index: '03',
    title: 'Bespoke Catering',
    subtitle: 'Off-Site & Banquet • 50 to 1,000+ Guests',
    description:
      'Full-service luxury catering across Kolkata—featuring live tandoor stations, artisanal chaat counters, plated sit-down service, and custom wedding menus.',
    capacity: 'Weddings, Receptions & Corporate Galas',
    image: '/media/banquet-toast.jpg',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Where is The Aurum Dining by The Lay Lawn located?',
    answer:
      'We are located in New Town Action Area II, Kolkata. Tap "Get Directions" in our Contact section or footer to open our exact pin on Google Maps.',
  },
  {
    question: 'How do I reserve a table or inquire about private dining?',
    answer:
      'We keep reservations personal and effortless—simply call us directly at +91 9903249799 with your preferred date, time, and party size.',
  },
  {
    question: 'Do you offer vegetarian and Jain-friendly options?',
    answer:
      'Yes. Across our Bengali Heritage, Tandoor, Oriental Wok, and Wood-Fired Continental menus, we offer an extensive selection of dedicated vegetarian dishes prepared in separate cookware on request.',
  },
  {
    question: 'Does The Aurum Dining provide outdoor catering across Kolkata?',
    answer:
      'Yes, Bespoke Catering by The Lay Lawn serves weddings, engagements, and corporate galas across Kolkata with live culinary stations, uniformed hospitality staff, and custom menu curation.',
  },
  {
    question: 'What are your daily dining hours?',
    answer:
      'We welcome guests daily from 12:00 PM to 11:30 PM for lunch, afternoon gatherings, and dinner.',
  },
];
