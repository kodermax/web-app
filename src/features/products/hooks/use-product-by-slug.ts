import { useTRPC } from "@/trpc/react";
import { useQuery } from "@tanstack/react-query";
import type { Product } from "../types/product";

export function useProductBySlug(slug: string) {
  const trpc = useTRPC();
  
  // Создаем опции запроса с помощью queryOptions
  const productQueryOptions = trpc.products.getBySlug.queryOptions({ slug });
  
  // Используем опции с хуком useQuery
  const { data, isPending, error, refetch } = useQuery(productQueryOptions);
  
  // Преобразуем данные в формат, ожидаемый фронтендом
  const product: Product | undefined = data ? {
    id: (data as any).id,
    name: (data as any).name,
    slug: (data as any).slug,
    description: (data as any).description || null,
    basePrice: (data as any).basePrice || 0,
    salePrice: (data as any).salePrice || null,
    onSale: ((data as any).salePrice !== null && (data as any).salePrice !== undefined) && (data as any).salePrice < ((data as any).basePrice || 0),
    image: (data as any).image || null,
    images: (data as any).images?.map((img: any) => img.url) || [],
    category: (data as any).category || null,
    brand: (data as any).brand || null,
    inStock: (data as any).inStock || false,
    isNew: (data as any).isNew || false,
    isBestseller: (data as any).isBestseller || false,
    isFeatured: (data as any).isFeatured || false,
    isActive: (data as any).isActive || false,
    sku: (data as any).sku || null,
    stock: (data as any).stock || null,
    discountPercent: (data as any).discountPercent || null,
    createdAt: (data as any).createdAt || new Date(),
    updatedAt: (data as any).updatedAt || new Date(),
    rating: 0,
    reviewCount: 0,
    details: (data as any).features || [],
    sizes: (data as any).sizes?.map((size: string) => ({
      name: size,
      value: size,
      inStock: true
    })) || [],
    colors: (data as any).colors?.map((color: string) => ({
      name: color,
      value: color,
      hex: "#000000"
    })) || [],
    variants: (data as any).variants || [],
    tags: (data as any).tags || [],
    features: (data as any).features || [],
    attributes: (data as any).attributes || {},
    relatedProducts: (data as any).relatedProducts || [],
  } : undefined;
  
  return {
    product,
    isLoading: isPending,
    error,
    refetch,
  };
} 