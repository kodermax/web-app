import { useTRPC } from "@/trpc/react";
import { useQuery } from "@tanstack/react-query";

export function useProductCategoryHierarchy(productSlug: string) {
    const trpc = useTRPC();

    // Создаем опции запроса с помощью queryOptions
    const categoryHierarchyQueryOptions = trpc.products.getCategoryHierarchy.queryOptions({
        productSlug
    });

    // Используем опции с хуком useQuery, но только если productSlug не пустой
    const { data: categoryHierarchy, isPending, error } = useQuery({
        ...categoryHierarchyQueryOptions,
        enabled: !!productSlug, // Запрос выполняется только если productSlug не пустой
    });

    return {
        categoryHierarchy,
        isLoading: isPending,
        error,
    };
} 