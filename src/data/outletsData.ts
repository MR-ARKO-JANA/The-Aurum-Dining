export interface OutletMenuItem {
  name: string;
  price: number;
}

export interface OutletMenuCategory {
  title: string;
  items: OutletMenuItem[];
}

export interface OutletFavourite {
  name: string;
  image: string;
}

export interface OutletInfo {
  slug: 'kolkata' | 'salt-lake' | 'ballygunge';
  index: string;
  name: string;
  area: string;
  tagline: string;
  cardImage: string;
  heroImage: string;
  address: string;
  established: string;
  hours: string;
  phone: string;
  directionsNote: string;
  ambienceSummary: string;
  cateringSummary: string;
  capacityLabel: string;
  offer: {
    dishName: string;
    discount: string;
    terms: string;
    image: string;
  };
  favourites: OutletFavourite[];
  story: string;
  menuCategories: OutletMenuCategory[];
}

const SHARED_MENU_CATEGORIES: OutletMenuCategory[] = [
  {
    title: 'Starters',
    items: [
      { name: 'Kolkata Fish Fry', price: 190 },
      { name: 'Mochar Chop', price: 120 },
      { name: 'Chicken Cutlet', price: 160 },
      { name: 'Beguni', price: 80 },
    ],
  },
  {
    title: 'Rice & breads',
    items: [
      { name: 'Steamed Rice', price: 90 },
      { name: 'Basanti Pulao', price: 180 },
      { name: 'Luchi (4 pcs)', price: 100 },
      { name: 'Radhaballabhi (2 pcs)', price: 110 },
    ],
  },
  {
    title: 'Fish & meat',
    items: [
      { name: 'Shorshe Ilish', price: 450 },
      { name: 'Chingri Malaikari', price: 390 },
      { name: 'Kosha Mangsho', price: 360 },
      { name: 'Chicken Jhol', price: 250 },
    ],
  },
  {
    title: 'Vegetarian & dal',
    items: [
      { name: 'Shukto', price: 150 },
      { name: 'Chhanar Dalna', price: 190 },
      { name: 'Aloo Posto', price: 160 },
      { name: 'Cholar Dal', price: 110 },
    ],
  },
  {
    title: 'Desserts & drinks',
    items: [
      { name: 'Mishti Doi', price: 90 },
      { name: 'Rasgulla (2 pcs)', price: 60 },
      { name: 'Nolen Gur Sandesh', price: 100 },
      { name: 'Aam Pora Shorbot', price: 110 },
    ],
  },
];

export const OUTLETS: OutletInfo[] = [
  {
    slug: 'kolkata',
    index: '01',
    name: 'Kolkata',
    area: 'Park Street, Kolkata',
    tagline: 'Heritage Fine Dining Hall • 72 Covers',
    cardImage: '/media/hero-ambience-1.png',
    heroImage: '/media/hero-ambience-1.png',
    address: '24 Demo Lane, Park Street area, Kolkata 700016',
    established: '2016',
    hours: 'Daily: 12:00 PM - 10:30 PM',
    phone: '+91 00000 00001',
    directionsNote: 'Directions: disabled until real map URL is supplied.',
    ambienceSummary:
      'Warm cane pendant lighting, emerald velvet seating, and lotus bas-relief artistry create a refined indoor sanctuary for family dinners and corporate hosting.',
    cateringSummary:
      'Private alcove dining and bespoke heritage catering menus curated for intimate milestone gatherings and executive luncheons.',
    capacityLabel: 'Intimate Tables & Private Alcoves • 72 Covers',
    offer: {
      dishName: 'Kosha Mangsho',
      discount: '30% OFF',
      terms: 'Dine-in only • Sample offer, dates pending',
      image: '/media/signature-1.jpg',
    },
    favourites: [
      { name: 'Kosha Mangsho', image: '/media/signature-1.jpg' },
      { name: 'Shorshe Ilish', image: '/media/signature-7.jpg' },
      { name: 'Kolkata Fish Fry', image: '/media/signature-2.jpg' },
    ],
    story:
      'Our first outlet began in 2016 as a small dining room inspired by family recipes. In this brand story, it has grown into a lively gathering place for office lunches, family dinners and festive meals. Guests especially enjoy the slow-cooked mutton and traditional fish preparations.',
    menuCategories: [
      ...SHARED_MENU_CATEGORIES,
      {
        title: 'Outlet specials',
        items: [
          { name: 'Mutton Dak Bungalow', price: 420 },
          { name: 'Bhetki Paturi', price: 380 },
        ],
      },
    ],
  },
  {
    slug: 'salt-lake',
    index: '02',
    name: 'Salt Lake',
    area: 'Sector V, Salt Lake',
    tagline: 'The Lay Lawn Pavilion • 180+ Guests',
    cardImage: '/media/hero-ambience-2.png',
    heroImage: '/media/hero-ambience-2.png',
    address: '18 Demo Avenue, Sector V, Salt Lake, Kolkata 700091',
    established: '2020',
    hours: 'Daily: 11:30 AM - 10:00 PM',
    phone: '+91 00000 00002',
    directionsNote: 'Directions: disabled until real map URL is supplied.',
    ambienceSummary:
      'Surrounded by lush greenery, our open-air garden pavilion and relaxed dining hall transition effortlessly from daytime team lunches to starlit dinners.',
    cateringSummary:
      'Corporate hospitality, live Bengali & tandoor counters, and celebratory lawn banquets tailored for Sector V teams and families.',
    capacityLabel: 'Open-Air Lawn & Relaxed Dining • 180+ Guests',
    offer: {
      dishName: 'Chingri Malaikari',
      discount: '40% OFF',
      terms: 'Dine-in only • Sample offer, dates pending',
      image: '/media/signature-7.jpg',
    },
    favourites: [
      { name: 'Chingri Malaikari', image: '/media/signature-7.jpg' },
      { name: 'Chicken Dak Bungalow', image: '/media/herb-cutlet.jpg' },
      { name: 'Basanti Pulao', image: '/media/spread-continental.jpg' },
    ],
    story:
      'Opened in 2020, this branch brings homestyle Bengali cooking to the Sector V neighbourhood. Its relaxed atmosphere is designed for colleagues, students and families. The creamy prawn curry and fragrant pulao are local favourites.',
    menuCategories: [
      ...SHARED_MENU_CATEGORIES,
      {
        title: 'Outlet specials',
        items: [
          { name: 'Chicken Dak Bungalow', price: 310 },
          { name: 'Chitol Muitha', price: 340 },
        ],
      },
    ],
  },
  {
    slug: 'ballygunge',
    index: '03',
    name: 'Ballygunge',
    area: 'Gariahat, Ballygunge',
    tagline: 'Contemporary Banquet & Bespoke Catering',
    cardImage: '/media/banquet-toast.jpg',
    heroImage: '/media/banquet-toast.jpg',
    address: '36 Demo Road, Gariahat area, Ballygunge, Kolkata 700019',
    established: '2023',
    hours: 'Daily: 12:00 PM - 11:00 PM',
    phone: '+91 00000 00003',
    directionsNote: 'Directions: disabled until real map URL is supplied.',
    ambienceSummary:
      'A contemporary South Kolkata dining room celebrating leisurely Bengali hospitality, warm brass accents, and curated family seating.',
    cateringSummary:
      'Full-service luxury bespoke catering for weddings, receptions, and South Kolkata milestone soirées (50 to 1,000+ guests).',
    capacityLabel: 'Weddings, Receptions & Family Dining',
    offer: {
      dishName: 'Bhetki Paturi',
      discount: '25% OFF',
      terms: 'Dine-in only • Sample offer, dates pending',
      image: '/media/chef-plating.jpg',
    },
    favourites: [
      { name: 'Bhetki Paturi', image: '/media/chef-plating.jpg' },
      { name: 'Daab Chingri', image: '/media/signature-1.jpg' },
      { name: 'Mishti Doi', image: '/media/signature-6.jpg' },
    ],
    story:
      'Established in 2023, the Ballygunge outlet celebrates leisurely Bengali dining with a contemporary interior. Families and weekend diners return for banana-leaf fish, coconut prawn curry and classic desserts.',
    menuCategories: [
      ...SHARED_MENU_CATEGORIES,
      {
        title: 'Outlet specials',
        items: [
          { name: 'Bhetki Paturi', price: 380 },
          { name: 'Daab Chingri', price: 490 },
        ],
      },
    ],
  },
];
