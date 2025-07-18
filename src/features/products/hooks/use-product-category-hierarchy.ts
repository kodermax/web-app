import { useQuery } from "@tanstack/react-query";
import { useTRPC } from "@/trpc/react";

export function useProductCategoryHierarchy(productSlug?: string) {
  const trpc = useTRPC();

  // Создаем опции запроса с помощью queryOptions только если productSlug определен
  const categoryHierarchyQueryOptions = productSlug
    ? trpc.products.getCategoryHierarchy.queryOptions({
      productSlug,
    })
    : null;

  // Используем опции с хуком useQuery, но только если productSlug не пустой
  const {
    data: categoryHierarchy,
    isPending,
    error,
  } = useQuery({
    ...categoryHierarchyQueryOptions!,
    enabled: !!productSlug && !!categoryHierarchyQueryOptions, // Запрос выполняется только если productSlug не пустой и опции существуют
  });

  return {
    categoryHierarchy,
    isLoading: isPending,
    error,
  };
}
