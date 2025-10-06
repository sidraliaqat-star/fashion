import type { Product } from '../types';

export const products: Product[] = [
  {
    id: '1',
    title: 'Elegant Evening Dress',
    description: 'Silk evening dress with delicate embroidery.',
    price: 129.99,
    image: '/products/dress.jpg',
  },
  {
    id: '2',
    title: 'Classic Leather Bag',
    description: 'Handmade leather bag, perfect for events.',
    price: 89.99,
    image: '/products/bag.jpg',
  },
  {
    id: '3',
    title: 'Signature Heels',
    description: 'Comfortable yet stylish heels for long wear.',
    price: 69.99,
    image: '/products/shoes.jpg',
  }
];

export function getProductById(id: string) {
  return products.find(p => p.id === id);
}
