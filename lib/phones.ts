import { Phone } from '@/types';

export const phones: Phone[] = [
  {
    id: 'iphone-15-pro',
    name: 'iPhone 15 Pro',
    brand: 'Apple',
    price: 345000,
    image: 'https://picsum.photos/seed/iphone15pro/400/400',
    specs: {
      ram: '8GB',
      storage: '256GB',
      battery: '3274 mAh',
      display: '6.1" Super Retina',
      camera: '48MP Triple Camera'
    },
    inStock: true
  },
  {
    id: 'samsung-galaxy-s24-ultra',
    name: 'Galaxy S24 Ultra',
    brand: 'Samsung',
    price: 385000,
    image: 'https://picsum.photos/seed/s24ultra/400/400',
    specs: {
      ram: '12GB',
      storage: '512GB',
      battery: '5000 mAh',
      display: '6.8" Dynamic AMOLED',
      camera: '200MP Quad Camera'
    },
    inStock: true
  },
  {
    id: 'xiaomi-14',
    name: 'Xiaomi 14',
    brand: 'Xiaomi',
    price: 245000,
    image: 'https://picsum.photos/seed/xiaomi14/400/400',
    specs: {
      ram: '12GB',
      storage: '512GB',
      battery: '4610 mAh',
      display: '6.36" OLED 120Hz',
      camera: '50MP Leica Triple'
    },
    inStock: true
  },
  {
    id: 'oppo-reno-11-pro',
    name: 'Reno 11 Pro',
    brand: 'OPPO',
    price: 155000,
    image: 'https://picsum.photos/seed/opporeno11/400/400',
    specs: {
      ram: '12GB',
      storage: '256GB',
      battery: '4600 mAh',
      display: '6.7" Curved OLED',
      camera: '50MP Portrait Triple'
    },
    inStock: false
  },
  {
    id: 'samsung-galaxy-a55',
    name: 'Galaxy A55 5G',
    brand: 'Samsung',
    price: 138000,
    image: 'https://picsum.photos/seed/galaxya55/400/400',
    specs: {
      ram: '8GB',
      storage: '256GB',
      battery: '5000 mAh',
      display: '6.6" Super AMOLED',
      camera: '50MP Triple Camera'
    },
    inStock: true
  },
  {
    id: 'iphone-14',
    name: 'iPhone 14',
    brand: 'Apple',
    price: 225000,
    image: 'https://picsum.photos/seed/iphone14/400/400',
    specs: {
      ram: '6GB',
      storage: '128GB',
      battery: '3279 mAh',
      display: '6.1" Super Retina',
      camera: '12MP Dual Camera'
    },
    inStock: true
  },
  {
    id: 'realme-12-pro-plus',
    name: '12 Pro+ 5G',
    brand: 'Realme',
    price: 125000,
    image: 'https://picsum.photos/seed/realme12/400/400',
    specs: {
      ram: '8GB',
      storage: '256GB',
      battery: '5000 mAh',
      display: '6.7" 120Hz Curved',
      camera: '64MP Periscope Portrait'
    },
    inStock: true
  },
  {
    id: 'xiaomi-redmi-note-13-pro',
    name: 'Redmi Note 13 Pro 5G',
    brand: 'Xiaomi',
    price: 98000,
    image: 'https://picsum.photos/seed/redminote13/400/400',
    specs: {
      ram: '8GB',
      storage: '256GB',
      battery: '5100 mAh',
      display: '6.67" AMOLED 1.5K',
      camera: '200MP Triple Camera'
    },
    inStock: true
  }
];
