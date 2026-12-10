import { appendFileSync } from 'fs';
const p = '/Users/walex/norexglobal/src/data/site-data.ts';

appendFileSync(p, `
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
  { id: 1, image: 'https://images.unsplash.com/photo-1534723452862-4c874018d66d?w=1920&q=85', label: 'Norex Supermarket', headline: 'One Brand.', subheadline: 'Multiple Retail Experiences.', description: 'From fresh groceries to premium lifestyle products \u2014 Norex Global brings quality retail under one roof.' },
  { id: 2, image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1920&q=85', label: 'Kitchen & Home Essentials', headline: 'Equip Your Kitchen.', subheadline: 'Elevate Your Home.', description: 'Premium cookware, elegant tableware, and smart kitchen solutions for modern living.' },
  { id: 3, image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1920&q=85', label: 'Phone Accessories & Shisha', headline: 'Stay Connected.', subheadline: 'Live the Lifestyle.', description: 'Cutting-edge phone accessories, smart gadgets, and premium shisha products.' },
];
export const NIGERIAN_STATES = ['Abia','Adamawa','Akwa Ibom','Anambra','Bauchi','Bayelsa','Benue','Borno','Cross River','Delta','Ebonyi','Edo','Ekiti','Enugu','FCT - Abuja','Gombe','Imo','Jigawa','Kaduna','Kano','Katsina','Kebbi','Kogi','Kwara','Lagos','Nasarawa','Niger','Ogun','Ondo','Osun','Oyo','Plateau','Rivers','Sokoto','Taraba','Yobe','Zamfara'];
export const BANK_DETAILS = { bankName: 'Zenith Bank PLC', accountName: 'Norex Global Limited', accountNumber: '1234567890', sortCode: '057' };
`);
console.log('part B done');

