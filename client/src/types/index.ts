export interface Product {
  id: string;
  slug: string;
  brand: string;
  name: string;
  price: number;
  mrp?: number;
  discountPercent?: number;
  image: string;
  category: string;
  tags?: string[]; // e.g. "BESTSELLER", "NEW"
  description?: string;
  details?: string[];
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  image: string;
}