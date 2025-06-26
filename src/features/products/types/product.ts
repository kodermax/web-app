// Простой интерфейс для продукта на фронтенде
export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  basePrice: number | null;
  salePrice: number | null;
  onSale: boolean;
  image: string | null;
  images: string[];
  category: string | null;
  brand: string | null;
  inStock: boolean;
  isNew: boolean;
  isBestseller: boolean;
  isFeatured: boolean;
  isActive: boolean;
  sku: string | null;
  stock: number | null;
  discountPercent: number | null;
  createdAt: Date;
  updatedAt: Date;
  
  // Дополнительные поля для фронтенда
  rating: number;
  reviewCount: number;
  details: string[];
  
  // Преобразованные поля
  sizes: { name: string; value: string; inStock: boolean }[];
  colors: { name: string; value: string; hex: string }[];
  
  // Дополнительные поля из API
  variants: any[];
  tags: string[];
  features: string[];
  attributes: Record<string, string>;
  relatedProducts: any[];
}

// Функция для преобразования данных API в Product
export function transformProductDetail(productData: any): Product {
  return {
    ...productData,
    onSale: productData.salePrice !== null && productData.salePrice < (productData.basePrice || 0),
    details: productData.features || [],
    rating: 0, // По умолчанию
    reviewCount: 0, // По умолчанию
  };
} 