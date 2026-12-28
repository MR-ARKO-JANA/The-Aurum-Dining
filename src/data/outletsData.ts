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
  mapUrl: string;
  mapEmbedUrl: string;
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
  gallery: string[];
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
  {
    title: 'Outlet specials',
    items: [
      { name: 'Mutton Dak Bungalow', price: 420 },
      { name: 'Bhetki Paturi', price: 380 },
    ],
  },
];

export const OUTLETS: OutletInfo[] = [
  {
    slug: 'kolkata',
    index: '01',
    name: 'The Aurum Dining',
    area: 'New Town Action Area IID, Kolkata',
    tagline: 'Heritage Fine Dining Hall • 72 Covers',
    cardImage: '/media/aurubg.png',
    heroImage: '/media/aurubg.png',
    address: 'Street Number 775, AA II, Action Area IID, Rajarhat, Newtown, West Bengal 700161',
    established: '2016',
    hours: 'Daily: 12:00 PM - 10:30 PM',
    phone: '+91 9903249799',
    mapUrl: 'https://maps.app.goo.gl/FP4dDsmrLWhxh4v4A',
    mapEmbedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3558.16958487714!2d88.45706919999999!3d22.622099000000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f89fe4b6b0a5c1%3A0x1e0badd84e79fff2!2sTHE%20AURUM%20Dining%20(A%20UNIT%20OF%20BIMRAT%20STORY%20HOSPITALITY%20PVT%20LTD)!5e1!3m2!1sen!2sin!4v1797109393016!5m2!1sen!2sin',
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
    gallery: [
      '/media/gallery-1.png',
      '/media/gallery-2.png',
      '/media/gallery-3.jpg',
      '/media/gallery-4.jpg',
      '/media/gallery-5.jpg',
      '/media/gallery-6.jpg',
      '/media/gallery-7.jpg',
      '/media/gallery-8.jpg',
    ],
    story:
      'Our first outlet began in 2016 as a small dining room inspired by family recipes. In this brand story, it has grown into a lively gathering place for office lunches, family dinners and festive meals. Guests especially enjoy the slow-cooked mutton and traditional fish preparations.',
    menuCategories: SHARED_MENU_CATEGORIES,
  },
  {
    slug: 'salt-lake',
    index: '02',
    name: 'The Lay Lawn',
    area: 'Ghospara, road, Bhangonpara, Kanchrapara, West Bengal 743145',
    tagline: 'The Lay Lawn Pavilion • Flavors Of Royalty',
    cardImage: '/media/outlet-2-cover.jpg',
    heroImage: '/media/outlet-2-cover.jpg',
    address: 'Ghospara, road, Bhangonpara, Kanchrapara, West Bengal 743145',
    established: '2020',
    hours: 'Daily: 11:30 AM - 10:00 PM',
    phone: '+91 9903249799',
    mapUrl: 'https://maps.app.goo.gl/bR5rLHzitis46vXS8',
    mapEmbedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3549.522518122923!2d88.42077847531175!3d22.95393477922195!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f895001d3e8901%3A0xf443602648e61b3e!2sThe%20Lay%20lawn%20(Served%20by%20BIMRAT%20STORY%20HOSPITALITY%20PVTLTD.)!5e1!3m2!1sen!2sin!4v1798483278356!5m2!1sen!2sin',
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
      { name: 'Lucknow Style Biryani', image: '/media/outlet2-fav-1.jpg' },
      { name: 'Awadhi Seekh Kebab', image: '/media/outlet2-fav-2.jpg' },
      { name: 'Chicken Ala Kiev', image: '/media/outlet2-fav-3.jpg' },
      { name: 'Drums of Heaven', image: '/media/outlet2-fav-4.jpg' },
      { name: 'Star-Anise Hakka Noodles', image: '/media/outlet2-fav-5.jpg' },
    ],
    gallery: ['/media/outlet-2-cover.jpg'],
    story:
      'Opened in 2020, this branch brings homestyle Bengali cooking to the Sector V neighbourhood. Its relaxed atmosphere is designed for colleagues, students and families. The creamy prawn curry and fragrant pulao are local favourites.',
    menuCategories: SHARED_MENU_CATEGORIES,
  },
  {
    slug: 'ballygunge',
    index: '03',
    name: 'Kabuli Darbar',
    area: 'Bagmore, Halisahar, Kanchrapara • Opposite SBI Bank',
    tagline: 'Biriyani and Kababs • Co-partner The Lay Lawn',
    cardImage: '/media/outlet-3-cover.jpg',
    heroImage: '/media/outlet-3-cover.jpg',
    address:
      'ground floor, The Lay Lawn, 11/9/10 BHAGONPARA ROAD, Ghoshpara Rd, opposite to SBI bank, BAGMORE, Halisahar, Kanchrapara, West Bengal 743145',
    established: '2023',
    hours: 'Daily: 12:00 PM - 11:00 PM',
    phone: '+91 9903249799',
    mapUrl: 'https://maps.app.goo.gl/ZfRqBkrf9qBqu6FK8',
    mapEmbedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3549.5223108441664!2d88.42077617531173!3d22.953942679221175!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f895b84b119aef%3A0x47d3c490bbc88ab6!2sKabuli%20Darbar%20Co%20partner%20The%20Lay%20Lawn!5e1!3m2!1sen!2sin!4v1798485114613!5m2!1sen!2sin',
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
      { name: 'Murgh Butter Masala', image: '/media/outlet3-fav-1.jpg' },
      { name: 'Wok Hakka Noodles', image: '/media/outlet3-fav-2.jpg' },
      { name: 'Kabuli Dum Biryani', image: '/media/outlet3-fav-3.jpg' },
      { name: 'Afghani Tengri Kebab', image: '/media/outlet3-fav-4.jpg' },
      { name: 'Caesar Salad', image: '/media/outlet3-fav-5.jpg' },
    ],
    gallery: ['/media/outlet-3-cover.jpg', '/media/outlet-3-signboard.jpg'],
    story:
      'Established in 2023, Kabuli Darbar (Co-partner The Lay Lawn) in Kanchrapara Bagmore celebrates royal biriyani, smoky Awadhi kebabs, and warm family hospitality.',
    menuCategories: SHARED_MENU_CATEGORIES,
  },
];
