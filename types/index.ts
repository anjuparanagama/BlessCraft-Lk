export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  height?: string;
  width?: string;
  depth?: string;
  description: string;
  featured: boolean;
  isAvailable?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Category {
  id: number;
  name: string;
  image: string;
}

export interface Banner {
  id: number;
  image: string;
  heading: string;
  subheading: string;
}
