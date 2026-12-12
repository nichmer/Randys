/**
 * All site content lives here: business details, navigation, services, FAQs.
 * Anything in [Brackets] is a placeholder the client still needs to confirm.
 * See README.md → "Client to confirm" before launch.
 */

export const business = {
  // [Confirm] Legal / public business name. "Randy's" is a working name.
  name: "Randy's",
  descriptor: 'Handyman · Remodeling · Heating & Air',
  owner: 'Randy',
  // Leave phone/email empty until confirmed: the site shows a placeholder and
  // links fall back to the contact form.
  phone: '', // e.g. '(314) 555-0100'
  email: '', // e.g. 'randy@example.com'
  serviceArea: '[Service area]', // e.g. 'St. Charles County & West County'
  hours: '[Hours]', // e.g. 'Mon–Fri, 7am–5pm'
  url: 'https://example.com', // [Confirm] final domain; also update astro.config.mjs `site`
};

export const telHref = business.phone ? `tel:${business.phone.replace(/[^\d+]/g, '')}` : '#contact';
export const phoneLabel = business.phone || '[Phone number]';

/** Section show/hide switches. Turn a section back on by setting it to true. */
export const show = {
  about: true,
  faq: true,
  // Off until Randy supplies real project photos and real reviews.
  work: false,
  reviews: false,
};

export const nav = [
  { label: 'Services', href: '#services' },
  { label: 'Comfort', href: '#comfort' },
  { label: 'Process', href: '#process' },
  { label: 'About', href: '#about' },
  { label: 'FAQ', href: '#faq' },
];

/**
 * Service categories. Every service the client listed appears exactly once.
 * `zone` matches a group in HouseDrawing.astro; `cam` frames that part of the
 * drawing (x, y, width, height in the drawing's 800×600 space).
 */
export type Category = {
  id: string;
  title: string;
  short: string;
  blurb: string;
  zone: string;
  cam: [number, number, number, number];
  services: string[];
};

export const categories: Category[] = [
  {
    id: 'heating-cooling',
    title: 'Heating & Air',
    short: 'Heating & Air',
    blurb:
      'Furnaces and air conditioners sold, repaired and cleaned, plus the thermostats, humidifiers and dehumidifiers that keep every room comfortable.',
    zone: 'hvac',
    cam: [70, 330, 540, 260],
    services: [
      'Heating & Air Conditioning',
      'Heating Contractor',
      'Air Conditioning Contractor',
      'Air Conditioning Repair',
      'Air Conditioning Cleaning',
      'Furnace Repair',
      'Furnace Cleaning',
      'Furnace Sales',
      'High-Efficiency Furnaces',
      'Gas Furnaces',
      'Electric Furnaces',
      'Heating System Cleaning',
      'Thermostats',
      'Humidifiers',
      'Dehumidifiers',
    ],
  },
  {
    id: 'kitchens-baths',
    title: 'Kitchens & Baths',
    short: 'Kitchens & Baths',
    blurb:
      'Full kitchen and bathroom remodels, new tile, shower pans and fresh grout, down to the faucet you turn every morning.',
    zone: 'kb',
    cam: [170, 170, 440, 290],
    services: [
      'Kitchen Remodel',
      'Bathroom Remodel',
      'Tile Installation',
      'Shower Pan Replacement',
      'Grout Repair',
      'Plumbing Fixtures',
    ],
  },
  {
    id: 'basements',
    title: 'Basements & Remodels',
    short: 'Basements',
    blurb:
      'Unused square footage turned into a room you actually use. Framing, finishing and full remodels, planned around how you live.',
    zone: 'basement',
    cam: [150, 420, 300, 170],
    services: ['Basement Finishing', 'Basement Remodeling', 'Remodel Contractor'],
  },
  {
    id: 'decks-carpentry',
    title: 'Decks, Fences & Carpentry',
    short: 'Decks & Carpentry',
    blurb:
      'New decks, composite boards and railings, fence repair and the careful carpentry that stops dry rot before it spreads.',
    zone: 'deck',
    cam: [470, 330, 330, 175],
    services: [
      'Deck Builder',
      'Deck Repair',
      'Composite Decking',
      'Deck Railings',
      'Fence Repair',
      'Carpentry',
      'Dry Rot Repair',
    ],
  },
  {
    id: 'doors-windows',
    title: 'Doors & Windows',
    short: 'Doors & Windows',
    blurb:
      'Doors that stick, windows that rattle, screens that tear. Interior, exterior and storm units repaired so they open, close and seal.',
    zone: 'doors',
    cam: [180, 180, 430, 275],
    services: ['Door Repair', 'Storm Door Repair', 'Window Repair', 'Storm Window Repair', 'Screen Repair'],
  },
  {
    id: 'electrical',
    title: 'Electrical',
    short: 'Electrical',
    blurb: 'Switches, outlets and fixtures replaced, upgraded and working the way they should.',
    zone: 'electrical',
    cam: [370, 290, 240, 160],
    services: ['Electrical', 'Electric Switches'],
  },
  {
    id: 'repairs',
    title: 'Repairs & Maintenance',
    short: 'Repairs',
    blurb:
      'The running list on the fridge. Drywall patches, small fixes and the seasonal upkeep that keeps a good house in good shape.',
    zone: 'repairs',
    cam: [0, 0, 800, 600],
    services: ['Handyman', 'Home Repair', 'Home Maintenance', 'Drywall Repair'],
  },
];

export const allServices = categories.flatMap((c) => c.services.map((s) => ({ name: s, category: c })));
export const serviceCount = allServices.length;

export const pillars = [
  {
    title: 'Repair',
    text: 'Sticking doors, cracked grout, dead switches, rotted boards. The small jobs other contractors pass on.',
  },
  {
    title: 'Remodel',
    text: 'Kitchens, bathrooms, basements and decks, planned and built with the same care as the smallest fix.',
  },
  {
    title: 'Heat & Cool',
    text: 'Furnace and air conditioning sales, repair and cleaning, so the house stays comfortable in every season.',
  },
];

export const process = [
  {
    title: 'Tell Randy what is going on',
    text: 'Call, or send the request form with a few details and photos if you have them.',
  },
  {
    title: 'He takes a look',
    text: 'A walkthrough at your home to see the job in person and talk through options.',
  },
  {
    title: 'A clear plan and price',
    text: 'You know what will be done and what it costs before any work starts.',
  },
  {
    title: 'The work gets done',
    text: 'One point of contact from the first call to the final walkthrough.',
  },
];

export const faqs = [
  {
    q: 'Do you take small jobs?',
    a: 'Yes. Small repairs are a big part of the work: a sticking door, a torn screen, a switch that stopped working. [Client to confirm: any minimum job size or trip charge.]',
  },
  {
    q: 'Can you replace my furnace?',
    a: 'Randy sells and services gas, electric and high-efficiency furnaces, and can help you choose the right one for your home and budget.',
  },
  {
    q: 'How often should my furnace and AC be cleaned?',
    a: 'Most manufacturers recommend once a year: the furnace before heating season and the air conditioner before summer. A clean system runs more efficiently and is less likely to fail on the coldest or hottest day.',
  },
  {
    q: 'What areas do you serve?',
    a: '[Client to confirm: towns, counties or zip codes served.]',
  },
  {
    q: 'Are you licensed and insured?',
    a: '[Client to confirm: license numbers and insurance coverage before this answer goes live.]',
  },
  {
    q: 'How do estimates work?',
    a: '[Client to confirm: whether estimates are free, how quotes are delivered, and typical lead time.]',
  },
];

export const seasons = {
  heating: { label: 'Heating season', from: 9, to: 3 }, // Oct → Mar (0-indexed months)
  cooling: { label: 'Cooling season', from: 4, to: 8 }, // May → Sep
  tuneUps: [
    { month: 3, label: 'AC cleaning', note: 'Before the first hot week' },
    { month: 8, label: 'Furnace cleaning', note: 'Before the first cold night' },
  ],
};
