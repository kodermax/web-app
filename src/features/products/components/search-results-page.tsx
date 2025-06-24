"use client"

import type React from "react"

import { useState, useMemo } from "react"
import { Search, Filter, SortAsc, AlertCircle, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import ProductCard from "./product-card"
import { products } from "@/src/data/products"
import { useRouter, useSearchParams } from "next/navigation"

interface SearchFilters {
  category?: string
  brand?: string
  minPrice?: number
  maxPrice?: number
  sort: string
}

interface SearchResultsPageProps {
  searchQuery: string
  filters: SearchFilters
}

const popularSearches = [
  "платье",
  "джинсы",
  "кроссовки",
  "сумка",
  "куртка",
  "рубашка",
  "юбка",
  "ботинки",
  "свитер",
  "брюки",
]

const searchSuggestions = [
  { query: "платье", count: 156 },
  { query: "джинсы", count: 89 },
  { query: "кроссовки", count: 234 },
  { query: "сумка", count: 67 },
]

export default function SearchResultsPage({ searchQuery, filters }: SearchResultsPageProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [currentQuery, setCurrentQuery] = useState(searchQuery)

  // Фильтрация товаров по поисковому запросу
  const filteredProducts = useMemo(() => {
    let filtered = products

    // Поиск по названию, описанию, бренду
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(
        (product) =>
          product.name.toLowerCase().includes(query) ||
          product.description?.toLowerCase().includes(query) ||
          product.brand.toLowerCase().includes(query) ||
          product.category.toLowerCase().includes(query),
      )
    }

    // Применение фильтров
    if (filters.category) {
      filtered = filtered.filter((product) => product.category === filters.category)
    }
    if (filters.brand) {
      filtered = filtered.filter((product) => product.brand === filters.brand)
    }
    if (filters.minPrice) {
      filtered = filtered.filter((product) => product.price >= filters.minPrice!)
    }
    if (filters.maxPrice) {
      filtered = filtered.filter((product) => product.price <= filters.maxPrice!)
    }

    // Сортировка
    switch (filters.sort) {
      case "price-asc":
        filtered.sort((a, b) => a.price - b.price)
        break
      case "price-desc":
        filtered.sort((a, b) => b.price - a.price)
        break
      case "name":
        filtered.sort((a, b) => a.name.localeCompare(b.name))
        break
      case "newest":
        filtered.sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime())
        break
      default: // relevance
        // Для релевантности можно добавить более сложную логику
        break
    }

    return filtered
  }, [searchQuery, filters])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (currentQuery.trim()) {
      const params = new URLSearchParams(searchParams)
      params.set("q", currentQuery.trim())
      router.push(`/search?${params.toString()}`)
    }
  }

  const handleFilterChange = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams)
    if (value) {
      params.set(key, value)
    } else {
      params.delete(key)
    }
    router.push(`/search?${params.toString()}`)
  }

  const clearFilters = () => {
    const params = new URLSearchParams()
    if (searchQuery) params.set("q", searchQuery)
    router.push(`/search?${params.toString()}`)
  }

  const hasActiveFilters = filters.category || filters.brand || filters.minPrice || filters.maxPrice

  return (
    <div className="space-y-6">
      {/* Поисковая строка */}
      <Card>
        <CardContent className="p-6">
          <form onSubmit={handleSearch} className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                type="text"
                placeholder="Поиск товаров..."
                value={currentQuery}
                onChange={(e) => setCurrentQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button type="submit">Найти</Button>
          </form>
        </CardContent>
      </Card>

      {/* Результаты поиска */}
      {searchQuery && (
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Результаты поиска: "{searchQuery}"</h1>
            <p className="text-muted-foreground mt-1">Найдено товаров: {filteredProducts.length}</p>
          </div>

          {/* Сортировка */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <SortAsc className="h-4 w-4" />
              <Select value={filters.sort} onValueChange={(value) => handleFilterChange("sort", value)}>
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="relevance">По релевантности</SelectItem>
                  <SelectItem value="price-asc">Цена: по возрастанию</SelectItem>
                  <SelectItem value="price-desc">Цена: по убыванию</SelectItem>
                  <SelectItem value="name">По названию</SelectItem>
                  <SelectItem value="newest">Сначала новые</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      )}

      {/* Активные фильтры */}
      {hasActiveFilters && (
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-sm font-medium">Активные фильтры:</span>
          {filters.category && (
            <Badge variant="secondary" className="gap-1">
              Категория: {filters.category}
              <button onClick={() => handleFilterChange("category", "")}>×</button>
            </Badge>
          )}
          {filters.brand && (
            <Badge variant="secondary" className="gap-1">
              Бренд: {filters.brand}
              <button onClick={() => handleFilterChange("brand", "")}>×</button>
            </Badge>
          )}
          {(filters.minPrice || filters.maxPrice) && (
            <Badge variant="secondary" className="gap-1">
              Цена: {filters.minPrice || 0}₽ - {filters.maxPrice || "∞"}₽
              <button
                onClick={() => {
                  handleFilterChange("minPrice", "")
                  handleFilterChange("maxPrice", "")
                }}
              >
                ×
              </button>
            </Badge>
          )}
          <Button variant="ghost" size="sm" onClick={clearFilters}>
            Очистить все
          </Button>
        </div>
      )}

      {/* Фильтры */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Фильтры
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Select value={filters.category || "all"} onValueChange={(value) => handleFilterChange("category", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Категория" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Все категории</SelectItem>
                <SelectItem value="Одежда">Одежда</SelectItem>
                <SelectItem value="Обувь">Обувь</SelectItem>
                <SelectItem value="Аксессуары">Аксессуары</SelectItem>
              </SelectContent>
            </Select>

            <Select value={filters.brand || "all"} onValueChange={(value) => handleFilterChange("brand", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Бренд" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Все бренды</SelectItem>
                <SelectItem value="Chanel">Chanel</SelectItem>
                <SelectItem value="Gucci">Gucci</SelectItem>
                <SelectItem value="Prada">Prada</SelectItem>
                <SelectItem value="Louis Vuitton">Louis Vuitton</SelectItem>
              </SelectContent>
            </Select>

            <Input
              type="number"
              placeholder="Цена от"
              value={filters.minPrice || ""}
              onChange={(e) => handleFilterChange("minPrice", e.target.value)}
            />

            <Input
              type="number"
              placeholder="Цена до"
              value={filters.maxPrice || ""}
              onChange={(e) => handleFilterChange("maxPrice", e.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      {/* Результаты или пустое состояние */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : searchQuery ? (
        /* Пустые результаты поиска */
        <Card>
          <CardContent className="p-12 text-center">
            <AlertCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Ничего не найдено</h3>
            <p className="text-muted-foreground mb-6">
              По запросу "{searchQuery}" товары не найдены. Попробуйте изменить поисковый запрос или воспользуйтесь
              фильтрами.
            </p>

            {/* Предложения по исправлению */}
            <div className="space-y-4">
              <div>
                <h4 className="font-medium mb-2">Возможно, вы искали:</h4>
                <div className="flex flex-wrap gap-2 justify-center">
                  {searchSuggestions.map((suggestion) => (
                    <Button
                      key={suggestion.query}
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setCurrentQuery(suggestion.query)
                        const params = new URLSearchParams(searchParams)
                        params.set("q", suggestion.query)
                        router.push(`/search?${params.toString()}`)
                      }}
                    >
                      {suggestion.query} ({suggestion.count})
                    </Button>
                  ))}
                </div>
              </div>

              <Separator />

              <div>
                <Button variant="outline" onClick={clearFilters}>
                  Сбросить все фильтры
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ) : (
        /* Начальное состояние без поискового запроса */
        <Card>
          <CardContent className="p-12 text-center">
            <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Начните поиск</h3>
            <p className="text-muted-foreground mb-6">
              Введите название товара, бренда или категории в поисковую строку выше
            </p>

            <div className="space-y-4">
              <div>
                <div className="flex items-center gap-2 justify-center mb-3">
                  <TrendingUp className="h-4 w-4" />
                  <span className="font-medium">Популярные запросы:</span>
                </div>
                <div className="flex flex-wrap gap-2 justify-center">
                  {popularSearches.map((query) => (
                    <Button
                      key={query}
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setCurrentQuery(query)
                        const params = new URLSearchParams(searchParams)
                        params.set("q", query)
                        router.push(`/search?${params.toString()}`)
                      }}
                    >
                      {query}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
