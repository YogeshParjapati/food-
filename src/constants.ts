import { Product, Category } from './types';

export const CATEGORIES: Category[] = [
  { id: '1', name: 'Fruits & Veggies', icon: '🥦', color: '#4ADE80' },
  { id: '2', name: 'Dairy & Bread', icon: '🍞', color: '#FDE047' },
  { id: '3', name: 'Munchies', icon: '🍪', color: '#FB923C' },
  { id: '4', name: 'Cold Drinks', icon: '🥤', color: '#60A5FA' },
  { id: '5', name: 'Meats', icon: '🍗', color: '#F87171' },
  { id: '6', name: 'Pantry', icon: '🍚', color: '#A78BFA' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Fresh Robusta Bananas',
    price: 48,
    category: 'Fruits & Veggies',
    image: 'https://images.unsplash.com/photo-1603833665858-e61d17a86224?q=80&w=400&h=400&auto=format&fit=crop',
    weight: '500g',
    timeToDeliver: '8 mins'
  },
  {
    id: 'p2',
    name: 'Amul Taaza Toned Milk',
    price: 72,
    category: 'Dairy & Bread',
    image: 'https://images.unsplash.com/photo-1563636619-e9107da5a1bb?q=80&w=400&h=400&auto=format&fit=crop',
    weight: '1L',
    timeToDeliver: '10 mins'
  },
  {
    id: 'p3',
    name: 'Lay\'s Classic Salted',
    price: 20,
    category: 'Munchies',
    image: 'https://images.unsplash.com/photo-1566478431373-7821e9366474?q=80&w=400&h=400&auto=format&fit=crop',
    weight: '50g',
    timeToDeliver: '7 mins'
  },
  {
    id: 'p4',
    name: 'Coca-Cola Soft Drink',
    price: 45,
    category: 'Cold Drinks',
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=400&h=400&auto=format&fit=crop',
    weight: '750ml',
    timeToDeliver: '9 mins'
  },
  {
    id: 'p5',
    name: 'Harvest Gold Brown Bread',
    price: 55,
    category: 'Dairy & Bread',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=400&h=400&auto=format&fit=crop',
    weight: '400g',
    timeToDeliver: '12 mins'
  },
  {
    id: 'p6',
    name: 'Fresh Chicken Curry Cut',
    price: 185,
    category: 'Meats',
    image: 'https://images.unsplash.com/photo-1587593810167-a84920ea0781?q=80&w=400&h=400&auto=format&fit=crop',
    weight: '500g',
    timeToDeliver: '15 mins'
  },
  {
    id: 'p7',
    name: 'Washington Red Apples',
    price: 240,
    category: 'Fruits & Veggies',
    image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6bcd6?q=80&w=400&h=400&auto=format&fit=crop',
    weight: '1kg',
    timeToDeliver: '8 mins'
  },
  {
    id: 'p8',
    name: 'Epigamia Greek Yogurt',
    price: 80,
    category: 'Dairy & Bread',
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?q=80&w=400&h=400&auto=format&fit=crop',
    weight: '90g',
    timeToDeliver: '10 mins'
  },
  {
    id: 'p9',
    name: 'Britannia Good Day Cookies',
    price: 30,
    category: 'Munchies',
    image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?q=80&w=400&h=400&auto=format&fit=crop',
    weight: '100g',
    timeToDeliver: '7 mins'
  },
  {
    id: 'p10',
    name: 'Red Bull Energy Drink',
    price: 125,
    category: 'Cold Drinks',
    image: 'https://images.unsplash.com/photo-1543253687-c931c8e01820?q=80&w=400&h=400&auto=format&fit=crop',
    weight: '250ml',
    timeToDeliver: '6 mins'
  },
  {
    id: 'p11',
    name: 'Daawat Rozana Basmati Rice',
    price: 450,
    category: 'Pantry',
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?q=80&w=400&h=400&auto=format&fit=crop',
    weight: '5kg',
    timeToDeliver: '15 mins'
  },
  {
    id: 'p12',
    name: 'Tata Salt Vacuum Evaporated',
    price: 28,
    category: 'Pantry',
    image: 'https://images.unsplash.com/photo-1610348725531-843dff563e2c?q=80&w=400&h=400&auto=format&fit=crop',
    weight: '1kg',
    timeToDeliver: '10 mins'
  }
];
