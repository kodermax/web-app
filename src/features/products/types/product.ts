export interface Product {
  id: string;
  name: string;
  brand: string;
  basePrice: number;
  salePrice?: number;
  onSale: boolean;
  description: string;
  details: string[];
  sizes: { name: string; value: string; inStock: boolean }[];
  colors: { name: string; value: string; hex: string }[];
  images: string[];
  category: string;
  subcategory: string;
  inStock: boolean;
  rating: number;
  reviewCount: number;
  isNew: boolean;
} 