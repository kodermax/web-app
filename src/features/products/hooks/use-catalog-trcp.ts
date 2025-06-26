"use client"

import { useState, useMemo } from "react"
import { useTRPC } from "@/trpc/react"
import { useQuery } from "@tanstack/react-query"
import type { CatalogFilters } from "../types/catalog"
import type { ProductItem } from "@qco/web-validators"

const initialFilters: CatalogFilters = {
  brands: [],
  priceRange: [0, 500000],
  sizes: [],
  colors: [],
  categories: [],
  inStock: false,
  onSale: false,
}

// Адаптер для преобразования данных из tRPC в ProductItem
const adaptProductData = (product: any): ProductItem => {
  return {
    id: product.id,
    name: product.name,
    slug: product.slug,
    description: product.description,
    basePrice: 0, // У нас нет цены в tRPC ответе, устанавливаем 0
    salePrice: undefined,
    onSale: false,
    image: product.image,
    images: [product.image],
    category: product.brand, // Используем brand как category
    brand: product.brand,
    rating: undefined,
    reviewCount: undefined,
    isNew: false,
    isBestseller: false,
    inStock: product.inStock,
    variants: undefined,
    colors: undefined,
    sizes: undefined,
    tags: undefined,
    features: undefined,
    attributes: undefined,
  }
}

export function useCatalogTRPC(category?: string, subcategory?: string, searchQuery?: string) {
  const trpc = useTRPC()
  const [filters, setFilters] = useState<CatalogFilters>(initialFilters)
  const [sortBy, setSortBy] = useState("newest")

  // Создаем опции запроса для получения всех продуктов
  const productsQueryOptions = trpc.products.list.queryOptions({
    page: 1,
    limit: 100, // Увеличиваем лимит для получения всех продуктов
    search: searchQuery,
    category: category,
  })

  // Используем useQuery для получения данных
  const { data, isPending, error } = useQuery(productsQueryOptions)

  const products = data?.items || []

  // Фильтруем и сортируем продукты
  const filteredProducts = useMemo(() => {
    let filtered = products.map(adaptProductData)

    // Фильтр по подкатегории (если нужен дополнительный фильтр)
    if (subcategory) {
      filtered = filtered.filter((product) => 
        product.description?.toLowerCase().includes(subcategory.toLowerCase())
      )
    }

    // Применяем пользовательские фильтры
    if (filters.brands.length > 0) {
      filtered = filtered.filter((product) => 
        filters.brands.includes(product.brand?.toLowerCase() || "")
      )
    }

    // Фильтр по наличию на складе
    if (filters.inStock) {
      filtered = filtered.filter((product) => product.inStock !== false)
    }

    // Сортировка продуктов
    switch (sortBy) {
      case "name":
        filtered.sort((a, b) => a.name.localeCompare(b.name))
        break
      case "newest":
      default:
        // Сортируем по ID как приближение к дате создания
        filtered.sort((a, b) => b.id.localeCompare(a.id))
        break
    }

    return filtered
  }, [products, category, subcategory, filters, sortBy])

  const updateFilter = (filterType: keyof CatalogFilters, value: any) => {
    setFilters((prev) => ({
      ...prev,
      [filterType]: value,
    }))
  }

  const clearFilters = () => {
    setFilters(initialFilters)
  }

  const removeFilter = (filterType: keyof CatalogFilters, value: string) => {
    if (filterType === "priceRange") {
      setFilters((prev) => ({
        ...prev,
        priceRange: [0, 500000],
      }))
    } else {
      setFilters((prev) => ({
        ...prev,
        [filterType]: (prev[filterType] as string[]).filter((item) => item !== value),
      }))
    }
  }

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
  }
} 