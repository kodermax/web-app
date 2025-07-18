import { useQuery } from "@tanstack/react-query";
import { useTRPC } from "@/trpc/react";
import type { ProductAttribute } from "@qco/web-validators";

export function useProductAttributes(slug: string) {
    const trpc = useTRPC();

    // Создаем опции запроса с помощью queryOptions
    const attributesQueryOptions = trpc.products.getAttributes.queryOptions({ slug });

    // Используем опции с хуком useQuery
    const { data, isPending, error, refetch } = useQuery(attributesQueryOptions);

    return {
        attributes: data || [],
        isLoading: isPending,
        error,
        refetch,
    };
} 