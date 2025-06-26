import { useTRPC } from "@/trpc/react";
import { useQuery } from "@tanstack/react-query";
import type { Product } from "../types/product";

export function useProductBySlug(slug: string) {
  const trpc = useTRPC();
  
  // Создаем опции запроса с помощью queryOptions
  const productQueryOptions = trpc.products.getBySlug.queryOptions({ slug });
  
  // Используем опции с хуком useQuery
  const { data, isPending, error, refetch } = useQuery(productQueryOptions);
  
  return {
    product: data as Product | undefined,
    isLoading: isPending,
    error,
    refetch,
  };
} 