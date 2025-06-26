"use client"

import { useState, useEffect } from "react"
import { Grid, List, SlidersHorizontal, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import ProductCard from "./product-card"
import CategorySidebar from "./category-sidebar"
import ProductFilters from "./product-filters"
import { products } from "@/data/products"

interface EnhancedCatalogPageProps {
  categorySlug?: string
  subcategorySlug?: string
  subsubcategorySlug?: string
}

export default function EnhancedCatalogPage({
  categorySlug,
  subcategorySlug,
  subsubcategorySlug,
}: EnhancedCatalogPageProps) {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [sortBy, setSortBy] = useState("newest")
  const [activeFilters, setActiveFilters] = useState<{
    brands: string[]
    priceRange: [number, number]
    sizes: string[]
    colors: string[]
  }>({
    brands: [],
    priceRange: [0, 500000],
    sizes: [],
    colors: [],
  })
  const [filteredProducts, setFilteredProducts] = useState(products)
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false)

  // Get category, subcategory and subsubcategory names for display
  const categoryName = getCategoryName(categorySlug)
  const subcategoryName = getSubcategoryName(subcategorySlug)
  const subsubcategoryName = getSubSubcategoryName(subsubcategorySlug)

  // Filter products based on category, subcategory and subsubcategory
  useEffect(() => {
    let filtered = [...products]

    // Filter by category
    if (categorySlug) {
      filtered = filtered.filter((product) => {
        const category = product.category.toLowerCase()
        return category.includes(categorySlug.toLowerCase())
      })
    }

    // Filter by subcategory if provided
    if (subcategorySlug) {
      filtered = filtered.filter((product) => {
        const subcategory = product.subcategory.toLowerCase()
        return subcategory.includes(subcategorySlug.toLowerCase())
      })
    }

    // Filter by subsubcategory if provided
    if (subsubcategorySlug) {
      filtered = filtered.filter((product) => {
        // Map subsubcategory slug to product type or tags
        const subsubcategoryMap: Record<string, string[]> = {
          платья: ["dress", "платье"],
          "блузы-рубашки": ["blouse", "shirt", "блуза", "рубашка"],
          юбки: ["skirt", "юбка"],
          брюки: ["pants", "trousers", "брюки"],
          джинсы: ["jeans", "джинсы"],
          "жакеты-пиджаки": ["jacket", "blazer", "жакет", "пиджак"],
          "пальто-верхняя-одежда": ["coat", "outerwear", "пальто"],
          "свитеры-кардиганы": ["sweater", "cardigan", "свитер", "кардigan"],
          "топы-футболки": ["top", "t-shirt", "топ", "футболка"],
          "нижнее-белье": ["underwear", "lingerie", "белье"],
        }

        const searchTerms = subsubcategoryMap[subsubcategorySlug] || [subsubcategorySlug]
        return searchTerms.some(
          (term) =>
            product.name.toLowerCase().includes(term) ||
            product.category.toLowerCase().includes(term) ||
            product.subcategory.toLowerCase().includes(term),
        )
      })
    }

    // Apply active filters
    if (activeFilters.brands.length > 0) {
      filtered = filtered.filter((product) => activeFilters.brands.includes(product.brand.toLowerCase()))
    }

    // Apply price range filter
    filtered = filtered.filter(
      (product) => product.basePrice >= activeFilters.priceRange[0] && product.basePrice <= activeFilters.priceRange[1],
    )

    // Apply size filter if any
    if (activeFilters.sizes.length > 0) {
      filtered = filtered.filter((product) =>
        product.sizes?.some((size) => activeFilters.sizes.includes(size.value))
      )
    }

    // Sort products
    switch (sortBy) {
      case "price-low":
        filtered.sort((a, b) => a.basePrice - b.basePrice)
        break
      case "price-high":
        filtered.sort((a, b) => b.basePrice - a.basePrice)
        break
      case "popular":
        filtered.sort((a, b) => (b.reviewCount || 0) - (a.reviewCount || 0))
        break
      case "newest":
      default:
        // Assume newer products have higher IDs or are marked as new
        filtered.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0))
        break
    }

    setFilteredProducts(filtered)
  }, [categorySlug, subcategorySlug, subsubcategorySlug, activeFilters, sortBy])

  const handleFilterChange = (filterType: string, value: any) => {
    setActiveFilters((prev) => ({
      ...prev,
      [filterType]: value,
    }))
  }

  const removeFilter = (filterType: string, value: string) => {
    setActiveFilters((prev) => {
      if (filterType === "priceRange") {
        return {
          ...prev,
          priceRange: [0, 500000],
        }
      }

      const currentArray = prev[filterType as keyof typeof prev]
      if (Array.isArray(currentArray)) {
        return {
          ...prev,
          [filterType]: currentArray.filter((item) => item !== value),
        }
      }

      return prev
    })
  }

  const clearAllFilters = () => {
    setActiveFilters({
      brands: [],
      priceRange: [0, 500000],
      sizes: [],
      colors: [],
    })
  }

  // Get display title
  const getDisplayTitle = () => {
    if (subsubcategoryName) return subsubcategoryName
    if (subcategoryName) return subcategoryName
    if (categoryName) return categoryName
    return "Каталог"
  }

  return (
    <div className="space-y-6">
      {/* Breadcrumb and Title */}
      <div>
        <h1 className="font-playfair text-3xl md:text-4xl font-bold mb-2">{getDisplayTitle()}</h1>
        <p className="text-muted-foreground">Найдено {filteredProducts.length} товаров</p>
      </div>

      {/* Active Filters */}
      {(activeFilters.brands.length > 0 ||
        activeFilters.sizes.length > 0 ||
        activeFilters.colors.length > 0 ||
        activeFilters.priceRange[0] > 0 ||
        activeFilters.priceRange[1] < 500000) && (
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-medium">Фильтры:</span>

            {activeFilters.priceRange[0] > 0 || activeFilters.priceRange[1] < 500000 ? (
              <Badge variant="secondary" className="flex items-center gap-1">
                {activeFilters.priceRange[0].toLocaleString("ru-RU")} ₽ -{" "}
                {activeFilters.priceRange[1].toLocaleString("ru-RU")} ₽
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-4 w-4 p-0 ml-1"
                  onClick={() => removeFilter("priceRange", "")}
                >
                  <X className="h-3 w-3" />
                </Button>
              </Badge>
            ) : null}

            {activeFilters.brands.map((brand) => (
              <Badge key={brand} variant="secondary" className="flex items-center gap-1">
                {brand}
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-4 w-4 p-0 ml-1"
                  onClick={() => removeFilter("brands", brand)}
                >
                  <X className="h-3 w-3" />
                </Button>
              </Badge>
            ))}

            {activeFilters.sizes.map((size) => (
              <Badge key={size} variant="secondary" className="flex items-center gap-1">
                Размер: {size}
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-4 w-4 p-0 ml-1"
                  onClick={() => removeFilter("sizes", size)}
                >
                  <X className="h-3 w-3" />
                </Button>
              </Badge>
            ))}

            {activeFilters.colors.map((color) => (
              <Badge key={color} variant="secondary" className="flex items-center gap-1">
                Цвет: {color}
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-4 w-4 p-0 ml-1"
                  onClick={() => removeFilter("colors", color)}
                >
                  <X className="h-3 w-3" />
                </Button>
              </Badge>
            ))}

            <Button variant="ghost" size="sm" onClick={clearAllFilters} className="text-sm">
              Очистить все
            </Button>
          </div>
        )}

      {/* Sort and View Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="lg:hidden" onClick={() => setIsFilterDrawerOpen(true)}>
            <SlidersHorizontal className="h-4 w-4 mr-2" />
            Фильтры
          </Button>
        </div>

        <div className="flex items-center gap-4">
          {/* Sort */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground hidden sm:inline">Сортировать:</span>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-[180px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Сначала новые</SelectItem>
                <SelectItem value="price-low">Сначала дешевые</SelectItem>
                <SelectItem value="price-high">Сначала дорогие</SelectItem>
                <SelectItem value="popular">Популярные</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* View Mode */}
          <div className="hidden md:flex border rounded-lg">
            <Button variant={viewMode === "grid" ? "default" : "ghost"} size="sm" onClick={() => setViewMode("grid")}>
              <Grid className="h-4 w-4" />
            </Button>
            <Button variant={viewMode === "list" ? "default" : "ghost"} size="sm" onClick={() => setViewMode("list")}>
              <List className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-4 gap-8">
        {/* Desktop Sidebar */}
        <div className="hidden lg:block space-y-8">
          <CategorySidebar
            activeCategory={categorySlug}
            activeSubcategory={subcategorySlug}
          />
          <Separator />
          <ProductFilters activeFilters={activeFilters} onFilterChange={handleFilterChange} />
        </div>

        {/* Products */}
        <div className="lg:col-span-3">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-muted-foreground mb-4">По вашему запросу ничего не найдено</p>
              <Button variant="outline" onClick={clearAllFilters}>
                Сбросить фильтры
              </Button>
            </div>
          ) : (
            <div className={viewMode === "grid" ? "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6" : "space-y-6"}>
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} viewMode={viewMode} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <Sheet open={isFilterDrawerOpen} onOpenChange={setIsFilterDrawerOpen}>
        <SheetContent side="left" className="w-full sm:max-w-md">
          <SheetHeader>
            <SheetTitle>Фильтры</SheetTitle>
          </SheetHeader>
          <div className="mt-6 space-y-6">
            <CategorySidebar
              activeCategory={categorySlug}
              activeSubcategory={subcategorySlug}
            />
            <Separator />
            <ProductFilters activeFilters={activeFilters} onFilterChange={handleFilterChange} />
            <div className="pt-4">
              <Button className="w-full" onClick={() => setIsFilterDrawerOpen(false)}>
                Применить фильтры
              </Button>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  )
}

// Helper functions to get category, subcategory and subsubcategory names
function getCategoryName(slug?: string): string {
  if (!slug) return ""

  const categoryMap: Record<string, string> = {
    women: "Женщинам",
    men: "Мужчинам",
    kids: "Детям",
    accessories: "Аксессуары",
    beauty: "Красота",
  }

  return categoryMap[slug] || slug
}

function getSubcategoryName(slug?: string): string {
  if (!slug) return ""

  const subcategoryMap: Record<string, string> = {
    clothing: "Одежда",
    shoes: "Обувь",
    bags: "Сумки",
    accessories: "Аксессуары",
    jewelry: "Украшения",
    beauty: "Красота",
    watches: "Часы",
  }

  return subcategoryMap[slug] || slug
}

function getSubSubcategoryName(slug?: string): string {
  if (!slug) return ""

  const subsubcategoryMap: Record<string, string> = {
    платья: "Платья",
    "блузы-рубашки": "Блузы и рубашки",
    юбки: "Юбки",
    брюки: "Брюки",
    джинсы: "Джинсы",
    "жакеты-пиджаки": "Жакеты и пиджаки",
    "пальто-верхняя-одежда": "Пальто и верхняя одежда",
    "свитеры-кардиганы": "Свитеры и кардиганы",
    "топы-футболки": "Топы и футболки",
    "нижнее-белье": "Нижнее белье",
  }

  return subsubcategoryMap[slug] || slug.replace(/-/g, " ")
}
