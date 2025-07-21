"use client";

import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { useTRPC } from "@/trpc/react";
import type { CatalogFilters } from "../types/catalog";

const initialFilters: CatalogFilters = {
  brands: [],
  priceRange: [0, 500000],
  sizes: [],
  colors: [],
  categories: [],
  inStock: false,
  onSale: false,
  attributes: {}, // Добавляем поддержку атрибутов
};

export function useCatalogTRPC(
  category?: string,
  subcategory?: string,
  searchQuery?: string,
) {
  const trpc = useTRPC();
  const [filters, setFilters] = useState<CatalogFilters>(initialFilters);
  const [sortBy, setSortBy] = useState<"newest" | "price-asc" | "price-desc" | "name-asc" | "name-desc" | "popular">("newest");

  // Создаем опции запроса для получения продуктов по категории с фильтрами
  const productsQueryOptions = trpc.products.getByCategory.queryOptions({
    categorySlug: category || "all",
    limit: 100, // Увеличиваем лимит для получения всех продуктов
    offset: 0,
    sort: sortBy,
    filters: {
      brands: filters.brands.length > 0 ? filters.brands : undefined,
      priceRange: (filters.priceRange[0] > 0 || filters.priceRange[1] < 500000) ? filters.priceRange : undefined,
      sizes: filters.sizes.length > 0 ? filters.sizes : undefined,
      colors: filters.colors.length > 0 ? filters.colors : undefined,
      inStock: filters.inStock || undefined,
      onSale: filters.onSale || undefined,
      attributes: Object.keys(filters.attributes).length > 0 ? filters.attributes : undefined,
    },
  });

  // Используем useQuery для получения данных
  const { data, isPending, error } = useQuery(productsQueryOptions);

  const products = data?.products || [];

  // Просто фильтруем по подкатегории, если нужно
  const filteredProducts = useMemo(() => {
    let filtered = products;

    // Фильтр по подкатегории (если нужен дополнительный фильтр)
    if (subcategory) {
      filtered = filtered.filter((product) =>
        product.description?.toLowerCase().includes(subcategory.toLowerCase()),
      );
    }

    return filtered;
  }, [products, subcategory]);

  const updateFilter = (filterType: keyof CatalogFilters, value: any) => {
    setFilters((prev) => ({
      ...prev,
      [filterType]: value,
    }));
  };

  const clearFilters = () => {
    setFilters(initialFilters);
  };

  const removeFilter = (
    filterType: keyof CatalogFilters,
    value: string | boolean,
  ) => {
    if (filterType === "priceRange") {
      setFilters((prev) => ({
        ...prev,
        priceRange: [0, 500000],
      }));
    } else if (filterType === "inStock" || filterType === "onSale") {
      setFilters((prev) => ({
        ...prev,
        [filterType]: false,
      }));
    } else {
      setFilters((prev) => ({
        ...prev,
        [filterType]: (prev[filterType] as string[]).filter(
          (item) => item !== value,
        ),
      }));
    }
  };

  return {
    filters,
    sortBy,
    setSortBy,
    filteredProducts,
    updateFilter,
    clearFilters,
    removeFilter,
    isPending,
    error,
  };
}
