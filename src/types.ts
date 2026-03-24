export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  weight?: string;
  timeToDeliver: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export interface CartItem extends Product {
  quantity: number;
}
