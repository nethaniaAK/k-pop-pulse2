import type { Product } from '@/types';

export const products: Product[] = [
  {
    id: 'sk-lightstick',
    name: 'Stray Kids Official Light Stick',
    price: 45.00,
    image: '/images/products/sk-lightstick.jpg',
    category: 'lightstick',
    groupId: 'stray-kids',
  },
  {
    id: 'bts-armybomb',
    name: 'BTS Army Bomb Official Light Stick',
    price: 55.00,
    image: '/images/products/bts-lightstick.jpg',
    category: 'lightstick',
    groupId: 'bts',
  },
  {
    id: 'bp-hammer',
    name: 'BLACKPINK Official Light Stick',
    price: 50.00,
    image: '/images/products/bp-lightstick.jpg',
    category: 'lightstick',
    groupId: 'blackpink',
  },
  {
    id: 'sk-hoodie',
    name: 'Stray Kids Logo Hoodie',
    price: 60.00,
    image: '/images/products/sk-hoodie.jpg',
    category: 'apparel',
    groupId: 'stray-kids',
  },
  {
    id: 'bts-hoodie',
    name: 'BTS Logo Hoodie',
    price: 65.00,
    image: '/images/products/bts-hoodie.jpg',
    category: 'apparel',
    groupId: 'bts',
  },
  {
    id: 'sk-photocard',
    name: 'Stray Kids Photo Card Set',
    price: 18.00,
    image: '/images/products/sk-photocard.jpg',
    category: 'accessories',
    groupId: 'stray-kids',
  },
  {
    id: 'bp-photocard',
    name: 'BLACKPINK Photo Card Set',
    price: 20.00,
    image: '/images/products/bp-photocard.jpg',
    category: 'accessories',
    groupId: 'blackpink',
  },
  {
    id: 'sk-tote',
    name: 'Stray Kids Tote Bag',
    price: 28.00,
    image: '/images/products/sk-tote.jpg',
    category: 'accessories',
    groupId: 'stray-kids',
  },
  {
    id: 'bts-tote',
    name: 'BTS Tote Bag',
    price: 30.00,
    image: '/images/products/bts-tote.jpg',
    category: 'accessories',
    groupId: 'bts',
  },
  {
    id: 'sk-album-5star',
    name: 'Stray Kids - 5-STAR Album',
    price: 25.00,
    image: '/images/products/sk-5star.jpg',
    category: 'album',
    groupId: 'stray-kids',
  },
  {
    id: 'bts-album-proof',
    name: 'BTS - Proof Album',
    price: 35.00,
    image: '/images/products/bts-proof.jpg',
    category: 'album',
    groupId: 'bts',
  },
  {
    id: 'bp-album-bornpink',
    name: 'BLACKPINK - Born Pink Album',
    price: 28.00,
    image: '/images/products/bp-bornpink.jpg',
    category: 'album',
    groupId: 'blackpink',
  },
  {
    id: 'aespa-album-myworld',
    name: 'aespa - MY WORLD Album',
    price: 24.00,
    image: '/images/products/aespa-myworld.jpg',
    category: 'album',
    groupId: 'aespa',
  },
  {
    id: 'twice-album-readytobe',
    name: 'TWICE - Ready to Be Album',
    price: 26.00,
    image: '/images/products/twice-readytobe.jpg',
    category: 'album',
    groupId: 'twice',
  },
  {
    id: 'seventeen-album-fml',
    name: 'SEVENTEEN - FML Album',
    price: 27.00,
    image: '/images/products/svt-fml.jpg',
    category: 'album',
    groupId: 'seventeen',
  },
  {
    id: 'ive-album-ivemine',
    name: 'IVE - I\'ve MINE Album',
    price: 23.00,
    image: '/images/products/ive-mine.jpg',
    category: 'album',
    groupId: 'ive',
  },
];

export const getProductsByGroup = (groupId: string) => {
  return products.filter(product => product.groupId === groupId);
};

export const getProductsByCategory = (category: Product['category']) => {
  return products.filter(product => product.category === category);
};

export const getAllProducts = () => products;
