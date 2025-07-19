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

// Адаптер для преобразования данных из tRPC в формат компонентов
const adaptProductData = (product: any) => {
  return {
    id: product.id,
    name: product.name,
    slug: product.slug,
    description: product.description || "",
    basePrice: product.basePrice || 0,
    salePrice: product.salePrice,
    onSale: product.salePrice && product.salePrice < (product.basePrice || 0),
    image: product.image,
    images: product.images || [],
    category: product.category || "",
    brand: product.brand || "",
    rating: product.rating || 0,
    reviewCount: product.reviewCount || 0,
    isNew: product.isNew || false,
    isBestseller: product.isBestseller || false,
    inStock: product.stock > 0,
    variants: product.variants || [],
    colors: product.colors || [],
    sizes: product.sizes || [],
    tags: product.tags || [],
    features: product.features || [],
    attributes: product.attributes || {},
  };
};

export function useCatalogTRPC(
  category?: string,
  subcategory?: string,
  searchQuery?: string,
) {
  const trpc = useTRPC();
  const [filters, setFilters] = useState<CatalogFilters>(initialFilters);
  const [sortBy, setSortBy] = useState("newest");

  // Создаем опции запроса для получения продуктов по категории
  const productsQueryOptions = trpc.products.getByCategory.queryOptions({
    categorySlug: category || "all",
    limit: 100, // Увеличиваем лимит для получения всех продуктов
    offset: 0,
    sort: sortBy,
  });

  // Используем useQuery для получения данных
  const { data, isPending, error } = useQuery({
    ...productsQueryOptions,
    enabled: true,
  });

  const products = data?.products || [];

  // Фильтруем и сортируем продукты
  const filteredProducts = useMemo(() => {
    let filtered = products.map(adaptProductData);

    // Фильтр по подкатегории (если нужен дополнительный фильтр)
    if (subcategory) {
      filtered = filtered.filter((product) =>
        product.description?.toLowerCase().includes(subcategory.toLowerCase()),
      );
    }

    // Применяем пользовательские фильтры
    if (filters.brands.length > 0) {
      filtered = filtered.filter((product) =>
        filters.brands.includes(product.brand?.toLowerCase() || ""),
      );
    }

    // Фильтр по наличию на складе
    if (filters.inStock) {
      filtered = filtered.filter((product) => product.inStock !== false);
    }

    // Фильтр по скидкам
    if (filters.onSale) {
      filtered = filtered.filter((product) => product.onSale);
    }

    // Фильтр по цене
    if (filters.priceRange[0] > 0 || filters.priceRange[1] < 500000) {
      filtered = filtered.filter((product) => {
        const price = product.salePrice || product.basePrice;
        return price >= filters.priceRange[0] && price <= filters.priceRange[1];
      });
    }

    // Фильтр по атрибутам
    const activeAttributes = Object.entries(filters.attributes).filter(
      ([_, values]) => values.length > 0
    );

    if (activeAttributes.length > 0) {
      filtered = filtered.filter((product) => {
        return activeAttributes.every(([attributeSlug, selectedValues]) => {
          // Проверяем, есть ли у продукта значение для этого атрибута
          const productAttributeValue = product.attributes?.[attributeSlug];
          if (!productAttributeValue) return false;

          // Проверяем, соответствует ли значение выбранным фильтрам
          return selectedValues.includes(productAttributeValue);
        });
      });
    }

    return filtered;
  }, [products, category, subcategory, filters, sortBy]);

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
