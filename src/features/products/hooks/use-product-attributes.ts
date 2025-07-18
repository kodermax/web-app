import { useQuery } from "@tanstack/react-query";
import { useTRPC } from "@/trpc/react";
import type { ProductAttribute } from "@qco/web-validators";

export function useProductAttributes(slug?: string) {
    const trpc = useTRPC();

    // Создаем опции запроса с помощью queryOptions только если slug определен
    const attributesQueryOptions = slug
        ? trpc.products.getAttributes.queryOptions({ slug })
        : null;

    // Используем опции с хуком useQuery, но только если slug не пустой
    const { data, isPending, error, refetch } = useQuery({
        ...attributesQueryOptions!,
        enabled: !!slug && !!attributesQueryOptions, // Запрос выполняется только если slug не пустой и опции существуют
    });

    return {
        attributes: data || [],
        isLoading: isPending,
        error,
        refetch,
    };
} 