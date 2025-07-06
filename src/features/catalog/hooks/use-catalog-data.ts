import { useTRPC } from "@/trpc/react";
import { useQuery } from "@tanstack/react-query";
import { getBannersByPositionSchema } from "@qco/web-validators";
import type { CatalogDataState } from "../types";

export function useCatalogData(): CatalogDataState {
    const trpc = useTRPC();

    // Получаем корневые категории
    const categoriesQueryOptions = trpc.categories.getRoot.queryOptions();
    const { data: categories, isLoading: categoriesLoading } = useQuery(categoriesQueryOptions);

    // Получаем избранные бренды
    const brandsQueryOptions = trpc.brands.getFeatured.queryOptions({ limit: 6 });
    const { data: brands, isLoading: brandsLoading } = useQuery(brandsQueryOptions);

    // Получаем баннеры для каталога
    const bannersQueryOptions = trpc.banners.getByPosition.queryOptions(
        getBannersByPositionSchema.parse({
            position: "catalog",
            limit: 3,
        })
    );
    const { data: banners, isLoading: bannersLoading } = useQuery(bannersQueryOptions);

    const isLoading = categoriesLoading || brandsLoading || bannersLoading;

    return {
        categories: categories || null,
        brands: brands || null,
        banners: banners || null,
        isLoading,
    };
} 