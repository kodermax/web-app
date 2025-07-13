import { useTRPC } from "@/trpc/react";
import { useQuery } from "@tanstack/react-query";

export function useCategoryHierarchy(categorySlug: string) {
    const trpc = useTRPC();

    // Создаем опции запроса с помощью queryOptions
    const categoryHierarchyQueryOptions = trpc.categories.getCategoryHierarchy.queryOptions({
        categorySlug
    });

    // Используем опции с хуком useQuery, но только если categorySlug не пустой
    const { data: categoryHierarchy, isPending, error } = useQuery({
        ...categoryHierarchyQueryOptions,
        enabled: !!categorySlug, // Запрос выполняется только если categorySlug не пустой
    });

    return {
        categoryHierarchy,
        isLoading: isPending,
        error,
    };
} 