import { useTRPC } from "@/trpc/react";
import { useQuery } from "@tanstack/react-query";

export function useProductCategoryHierarchy(productSlug: string) {
    const trpc = useTRPC();

    // Создаем опции запроса с помощью queryOptions
    const categoryHierarchyQueryOptions = trpc.products.getCategoryHierarchy.queryOptions({
        productSlug
    });

    // Используем опции с хуком useQuery
    const { data: categoryHierarchy, isPending, error } = useQuery(categoryHierarchyQueryOptions);

    return {
        categoryHierarchy,
        isLoading: isPending,
        error,
    };
} 