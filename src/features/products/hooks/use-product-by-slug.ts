import { useTRPC } from "@/trpc/react";
import { useQuery } from "@tanstack/react-query";

export function useProductBySlug(slug: string) {
  const trpc = useTRPC();
  
  // Создаем опции запроса с помощью queryOptions
  const productQueryOptions = trpc.products.getBySlug.queryOptions({ slug });
  
  // Используем опции с хуком useQuery
  const { data, isPending, error, refetch } = useQuery(productQueryOptions);
  
  return {
    product: data,
    isLoading: isPending,
    error,
    refetch,
  };
} 