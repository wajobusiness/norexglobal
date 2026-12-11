import type {
  Division,
  StatItem,
  TestimonialType,
  WhyChooseItem,
  TimelineItem,
  ContactInfo,
  NavItem,
} from '@/types'

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  {
    label: 'Our Businesses',
    href: '/divisions',
    children: [
      { label: 'Norex Supermarket', href: '/divisions#supermarket' },
      { label: 'Kitchen & Home Essentials', href: '/divisions#kitchen' },
      { label: 'Phone Accessories & Shisha Lounge', href: '/divisions#lifestyle' },
    ],
  },
  { label: 'Shop', href: '/shop' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Contact', href: '/contact' },
]

export const DIVISIONS: Division[] = [
  {
    id: 'supermarket',
    name: 'Norex Supermarket',
    slug: 'supermarket',
    tagline: 'Your Everyday Essentials, All in One Place',
    description:
      'From fresh groceries and household staples to premium beverages and personal care products, Norex Supermarket brings you a carefully curated selection of quality goods at honest prices.',
    image: 'https://images.unsplash.com/photo-1534723452862-4c874018d66d?w=1200&q=85',
    color: '#0B3B8F',
    accentColor: '#1a52b8',
    icon: 'ShoppingCart',
    features: [
      'Fresh Groceries & Produce',
      'Household & Cleaning Items',
      'Beverages & Drinks',
      'Snacks & Confectionery',
      'Frozen & Dairy Foods',
      'Personal Care Products',
      'Baby & Infant Products',
      'Daily Essentials',
    ],
    href: '/divisions#supermarket',
  },
  {
    id: 'kitchen',
    name: 'Kitchen & Home Essentials',
    slug: 'kitchen',
    tagline: 'Equip Your Kitchen. Elevate Your Home.',
    description:
      'Transform your cooking and dining experience with our premium kitchen collection. From professional-grade cookware to elegant dining accessories — everything you need for a stunning home.',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&q=85',
    color: '#F97316',
    accentColor: '#fb923c',
    icon: 'UtensilsCrossed',
    features: [
      'Premium Cookware & Pots',
      'Plates, Bowls & Cutlery',
      'Kitchen Appliances',
      'Baking & Cooking Tools',
      'Dining Accessories',
      'Storage Solutions',
      'Kitchen Textiles',
      'Home Decor Essentials',
    ],
    href: '/divisions#kitchen',
  },
  {
    id: 'lifestyle',
    name: 'Phone Accessories & Shisha Lounge',
    slug: 'lifestyle',
    tagline: 'Stay Connected. Live the Lifestyle.',
    description:
      'The ultimate destination for tech accessories and lifestyle indulgence. Browse premium phone accessories and cutting-edge gadgets — then explore our curated shisha collection.',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1200&q=85',
    color: '#0B3B8F',
    accentColor: '#F97316',
    icon: 'Smartphone',
    features: [
      'Phone Cases & Screen Protectors',
      'Chargers & Power Banks',
      'Earphones & Earbuds',
      'Bluetooth Speakers',
      'Smart Gadgets & Wearables',
      'Premium Shisha Products',
      'Shisha Accessories',
      'Lifestyle & Lounge Items',
    ],
    href: '/divisions#lifestyle',
  },
]

export const STATS: StatItem[] = [
  {
    value: 3,
    suffix: '+',
    label: 'Business Divisions',
    description: 'Operating across diverse retail categories under one trusted brand',
  },
  {
    value: 5000,
    suffix: '+',
    label: 'Happy Customers',
    description: 'Thousands of satisfied shoppers trust Norex for their daily needs',
  },
  {
    value: 2000,
    suffix: '+',
    label: 'Products Available',
    description: 'A wide selection across all our retail divisions',
  },
  {
    value: 5,
    suffix: '+',
    label: 'Years of Excellence',
    description: 'Building trust and delivering quality retail experiences since day one',
  },
]

export const WHY_CHOOSE: WhyChooseItem[] = [
  {
    icon: 'BadgeCheck',
    title: 'Quality You Can Trust',
    description:
      'Every product is carefully selected to meet our high standards. We partner with reputable brands and suppliers.',
  },
  {
    icon: 'Tag',
    title: 'Competitive Pricing',
    description:
      'Great quality at honest prices. We work hard to offer transparent, fair pricing across all categories.',
  },
  {
    icon: 'Star',
    title: 'Premium Retail Experience',
    description:
      'From beautifully arranged stores to friendly, knowledgeable staff — shopping at Norex is effortlessly enjoyable.',
  },
  {
    icon: 'Headphones',
    title: 'Excellent Customer Service',
    description:
      'Our dedicated team is always ready to assist — from product recommendations to order enquiries.',
  },
  {
    icon: 'LayoutGrid',
    title: 'Wide Product Selection',
    description:
      'Three full business divisions mean you can meet most of your retail needs in one trusted place.',
  },
  {
    icon: 'MapPin',
    title: 'Convenient Shopping',
    description:
      'Visit our physical stores or shop online and get orders delivered. Quality retail, wherever you are.',
  },
]

export const TESTIMONIALS = [
  { id: '1', name: 'Adaeze Okonkwo', role: 'Regular Customer', avatar: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=100&q=80', content: "Shopping at Norex Supermarket for over two years. Fresh produce, great prices, always helpful staff.", rating: 5, division: 'Supermarket' },
  { id: '2', name: 'Chukwuemeka Nwachukwu', role: 'Home Chef', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80', content: 'The kitchen section at Norex is phenomenal. Premium cookware at very reasonable prices.', rating: 5, division: 'Kitchen & Home' },
  { id: '3', name: 'Fatima Aliyu', role: 'Tech Enthusiast', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&q=80', content: 'Found exactly the earbuds I was looking for. Great selection, genuine products, helpful staff.', rating: 5, division: 'Phone & Lifestyle' },
  { id: '4', name: 'Olumide Adeyemi', role: 'Business Owner', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80', content: 'I bulk-buy from Norex for my restaurant. Consistency in quality and fair pricing make them indispensable.', rating: 5, division: 'Supermarket' },
  { id: '5', name: 'Ngozi Eze', role: 'Interior Decorator', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=80', content: 'The home essentials range at Norex is curated with such taste. Beautiful products, always in stock.', rating: 5, division: 'Kitchen & Home' },
];

export const TIMELINE = [
  { year: '2019', title: 'Foundation', description: 'Norex Global Limited was founded with a vision to create a premium, multi-category retail brand Nigerians could trust.' },
  { year: '2020', title: 'Supermarket Launch', description: 'Opened our flagship supermarket offering groceries, household items, and daily essentials.' },
  { year: '2021', title: 'Kitchen Division', description: 'Launched our Kitchen & Home Essentials division, bringing premium cookware and home products.' },
  { year: '2022', title: 'Lifestyle Expansion', description: 'Entered the lifestyle space with our Phone Accessories & Shisha Lounge division.' },
  { year: '2023', title: 'Digital Presence', description: 'Launched our e-commerce platform with nationwide delivery.' },
  { year: '2024', title: 'Growing Strong', description: 'Serving thousands of customers and cementing our position in Nigerian retail.' },
];

export const CONTACT_INFO = {
  address: 'Plot No 7171, 3 Road New, Extension, Estate, Lugbe 900127, Federal Capital Territory',
  phone: ['+234 805 826 0113', '+234 902 370 0155'],
  email: 'info@norexglobal.org',
  emails: ['info@norexglobal.org', 'info@norexglobal.net'],
  hours: { weekdays: 'Monday – Friday: 8:00 AM – 9:00 PM', weekends: 'Saturday – Sunday: 9:00 AM – 8:00 PM' },
};

export const GALLERY_CATEGORIES = [
  { label: 'All', value: 'all' },
  { label: 'Supermarket', value: 'supermarket' },
  { label: 'Kitchen & Home', value: 'kitchen' },
  { label: 'Phone & Lifestyle', value: 'lifestyle' },
  { label: 'Store Interior', value: 'interior' },
];
export const GALLERY_IMAGES = [
  { id: '1', src: 'https://images.unsplash.com/photo-1534723452862-4c874018d66d?w=800&q=80', alt: 'Norex Supermarket', category: 'supermarket', width: 800, height: 600 },
  { id: '2', src: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80', alt: 'Premium kitchen cookware', category: 'kitchen', width: 800, height: 1000 },
  { id: '3', src: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80', alt: 'Phone accessories', category: 'lifestyle', width: 800, height: 600 },
  { id: '4', src: 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=800&q=80', alt: 'Supermarket aisles', category: 'supermarket', width: 800, height: 600 },
  { id: '5', src: 'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=800&q=80', alt: 'Kitchen dining setup', category: 'kitchen', width: 800, height: 1000 },
  { id: '6', src: 'https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?w=800&q=80', alt: 'Mobile accessories', category: 'lifestyle', width: 800, height: 600 },
  { id: '7', src: 'https://images.unsplash.com/photo-1563291074-2bf8677ac0e5?w=800&q=80', alt: 'Store interior', category: 'interior', width: 800, height: 600 },
  { id: '8', src: 'https://images.unsplash.com/photo-1543168256-418811576931?w=800&q=80', alt: 'Grocery products', category: 'supermarket', width: 800, height: 1000 },
  { id: '9', src: 'https://images.unsplash.com/photo-1565538810643-b5bdb714032a?w=800&q=80', alt: 'Premium cookware', category: 'kitchen', width: 800, height: 600 },
  { id: '10', src: 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=800&q=80', alt: 'Shisha lounge', category: 'lifestyle', width: 800, height: 1000 },
  { id: '11', src: 'https://images.unsplash.com/photo-1620207418302-439b387441b0?w=800&q=80', alt: 'Store experience', category: 'interior', width: 800, height: 600 },
  { id: '12', src: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800&q=80', alt: 'Fresh food', category: 'supermarket', width: 800, height: 600 },
];
export const HERO_SLIDES = [
  { id: 1, image: 'https://images.unsplash.com/photo-1534723452862-4c874018d66d?w=1920&q=85', label: 'Norex Supermarket', headline: 'One Brand.', subheadline: 'Multiple Retail Experiences.', description: 'From fresh groceries to premium lifestyle products — Norex Global brings quality retail under one roof.' },
  { id: 2, image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1920&q=85', label: 'Kitchen & Home Essentials', headline: 'Equip Your Kitchen.', subheadline: 'Elevate Your Home.', description: 'Premium cookware, elegant tableware, and smart kitchen solutions for modern living.' },
  { id: 3, image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1920&q=85', label: 'Phone Accessories & Shisha', headline: 'Stay Connected.', subheadline: 'Live the Lifestyle.', description: 'Cutting-edge phone accessories, smart gadgets, and premium shisha products.' },
];
export const NIGERIAN_STATES = ['Abia','Adamawa','Akwa Ibom','Anambra','Bauchi','Bayelsa','Benue','Borno','Cross River','Delta','Ebonyi','Edo','Ekiti','Enugu','FCT - Abuja','Gombe','Imo','Jigawa','Kaduna','Kano','Katsina','Kebbi','Kogi','Kwara','Lagos','Nasarawa','Niger','Ogun','Ondo','Osun','Oyo','Plateau','Rivers','Sokoto','Taraba','Yobe','Zamfara'];
export const BANK_DETAILS = { bankName: 'Zenith Bank PLC', accountName: 'Norex Global Limited', accountNumber: '1234567890', sortCode: '057' };
