"use client"

import { useState } from "react"
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { useCatalogFilters } from "../hooks/use-catalog-filters"
import type { ViewMode } from "../types/catalog"
import CatalogHeader from "./catalog-header"
import ActiveFilters from "./active-filters"
import CatalogFiltersSidebar from "./catalog-filters-sidebar"
import CategorySidebar from "./category-sidebar"
import ProductCard from "./product-card"
import { Separator } from "@/components/ui/separator"

interface DetailedCatalogPageProps {
  category?: string
  subcategory?: string
  searchQuery?: string
  title?: string
}

export default function DetailedCatalogPage({
  category,
  subcategory,
  searchQuery,
  title = "Каталог",
}: DetailedCatalogPageProps) {
  const [viewMode, setViewMode] = useState<ViewMode>("grid")
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false)

  const { filters, sortBy, setSortBy, filteredProducts, updateFilter, clearFilters, removeFilter } = useCatalogFilters(
    category,
    subcategory,
    searchQuery,
  )

  const getDisplayTitle = () => {
    if (searchQuery) return `Поиск: "${searchQuery}"`
    if (subcategory) return getSubcategoryName(subcategory)
    if (category) return getCategoryName(category)
    return title
  }

  return (
    <div className="space-y-6">
      {/* Заголовок и управление */}
      <CatalogHeader
        title={getDisplayTitle()}
        productsCount={filteredProducts.length}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        sortBy={sortBy}
        onSortChange={setSortBy}
        onFiltersToggle={() => setIsFilterDrawerOpen(true)}
      />

      {/* Активные фильтры */}
      <ActiveFilters filters={filters} onRemoveFilter={removeFilter} onClearAll={clearFilters} />

      <div className="grid lg:grid-cols-4 gap-8">
        {/* Боковая панель - только на десктопе */}
        <div className="hidden lg:block space-y-8">
          {!searchQuery && (
            <>
              <CategorySidebar activeCategory={category} activeSubcategory={subcategory} />
              <Separator />
            </>
          )}
          <CatalogFiltersSidebar filters={filters} onFilterChange={updateFilter} onClearFilters={clearFilters} />
        </div>

        {/* Товары */}
        <div className="lg:col-span-3">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-muted-foreground mb-4">По вашему запросу ничего не найдено</p>
              <button onClick={clearFilters} className="text-primary hover:underline">
                Сбросить фильтры
              </button>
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

      {/* Мобильная панель фильтров */}
      <Sheet open={isFilterDrawerOpen} onOpenChange={setIsFilterDrawerOpen}>
        <SheetContent side="left" className="w-full sm:max-w-md">
          <SheetHeader>
            <SheetTitle>Фильтры и категории</SheetTitle>
          </SheetHeader>
          <div className="mt-6 space-y-6">
            {!searchQuery && (
              <>
                <CategorySidebar activeCategory={category} activeSubcategory={subcategory} />
                <Separator />
              </>
            )}
            <CatalogFiltersSidebar filters={filters} onFilterChange={updateFilter} onClearFilters={clearFilters} />
            <div className="pt-4">
              <button
                className="w-full bg-primary text-primary-foreground py-2 px-4 hover:bg-primary/90 transition-colors"
                onClick={() => setIsFilterDrawerOpen(false)}
              >
                Применить фильтры
              </button>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  )
}

// Вспомогательные функции
function getCategoryName(slug: string): string {
  const categoryMap: Record<string, string> = {
    women: "Женщинам",
    men: "Мужчинам",
    kids: "Детям",
    accessories: "Аксессуары",
    beauty: "Красота",
  }
  return categoryMap[slug] || slug
}

function getSubcategoryName(slug: string): string {
  const subcategoryMap: Record<string, string> = {
    clothing: "Одежда",
    shoes: "Обувь",
    bags: "Сумки",
    accessories: "Аксессуары",
    jewelry: "Украшения",
    beauty: "Красота",
    watches: "Часы",
    new: "Новинки",
  }
  return subcategoryMap[slug] || slug
}
