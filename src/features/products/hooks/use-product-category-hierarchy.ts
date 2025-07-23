import { useQuery } from "@tanstack/react-query";
import { useTRPC } from "@/trpc/react";

export function useProductCategoryHierarchy(productSlug?: string) {
  const trpc = useTRPC();

  // Всегда создаем опции запроса, но делаем их зависимыми от productSlug
  const categoryHierarchyQueryOptions = trpc.products.getCategoryHierarchy.queryOptions({
    productSlug: productSlug || "", // Передаем пустую строку если productSlug не определен
  });

  // Хук useQuery всегда вызывается, но запрос выполняется только если productSlug определен
  const {
    data: categoryHierarchy,
    isPending,
    error,
  } = useQuery({
    ...categoryHierarchyQueryOptions,
    enabled: !!productSlug, // Запрос выполняется только если productSlug не пустой
  });

  return {
    categoryHierarchy: productSlug ? categoryHierarchy : undefined,
    isLoading: productSlug ? isPending : false,
    error: productSlug ? error : undefined,
  };
}
