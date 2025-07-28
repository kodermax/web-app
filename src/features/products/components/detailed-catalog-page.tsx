"use client";

import { Separator } from "@qco/ui/components/separator";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@qco/ui/components/sheet";
import { Skeleton } from "@qco/ui/components/skeleton";
import { useState } from "react";
import { useCatalogTRPC } from "../hooks/use-catalog-trcp";
import type { ViewMode } from "../types/catalog";
import ActiveFilters from "./active-filters";
import ProductFiltersPanelDynamic from "./product-filters-panel-dynamic";
import CatalogHeader from "./catalog-header";
import CategorySidebar from "./category-sidebar";
import ProductCard from "./product-card";

interface DetailedCatalogPageProps {
  category?: string;
  subcategory?: string;
  searchQuery?: string;
  title?: string;
}

export default function DetailedCatalogPage({
  category,
  subcategory,
  searchQuery,
  title = "Каталог",
}: DetailedCatalogPageProps) {
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);

  const {
    filters,
    sortBy,
    setSortBy,
    filteredProducts,
    updateFilter,
    clearFilters,
    removeFilter,
    isPending,
    error,
  } = useCatalogTRPC(category, subcategory, searchQuery);

  const getDisplayTitle = () => {
    if (searchQuery) return `Поиск: "${searchQuery}"`;
    if (subcategory) return getSubcategoryName(subcategory);
    if (category) return getCategoryName(category);
    return title;
  };

  // Функции для получения названий категорий (можно вынести в отдельный файл)
  const getCategoryName = (categorySlug: string) => {
    const categoryMap: Record<string, string> = {
      clothing: "Одежда",
      shoes: "Обувь",
      accessories: "Аксессуары",
      sports: "Спорт",
      casual: "Повседневная одежда",
      formal: "Деловая одежда",
    };
    return categoryMap[categorySlug] || categorySlug;
  };

  const getSubcategoryName = (subcategorySlug: string) => {
    const subcategoryMap: Record<string, string> = {
      "t-shirts": "Футболки",
      shirts: "Рубашки",
      pants: "Брюки",
      dresses: "Платья",
      jackets: "Куртки",
      sneakers: "Кроссовки",
      boots: "Сапоги",
      bags: "Сумки",
      watches: "Часы",
    };
    return subcategoryMap[subcategorySlug] || subcategorySlug;
  };

  if (error) {
    return (
      <div className="text-center py-16">
        <p className="text-destructive mb-4">
          Ошибка загрузки товаров: {error.message}
        </p>
        <button
          onClick={() => window.location.reload()}
          className="text-primary hover:underline"
        >
          Попробовать снова
        </button>
      </div>
    );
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
      <ActiveFilters
        filters={filters}
        onRemoveFilter={removeFilter}
        onClearAll={clearFilters}
      />

      <div className="grid lg:grid-cols-4 gap-8">
        {/* Боковая панель - только на десктопе */}
        <div className="hidden lg:block space-y-8">
          {!searchQuery && (
            <>
              <CategorySidebar
                activeCategory={category}
                activeSubcategory={subcategory}
              />
              <Separator />
            </>
          )}
          <ProductFiltersPanelDynamic
            filters={filters}
            onFilterChange={updateFilter}
            onClearFilters={clearFilters}
            categorySlug={category || "all"}
          />
        </div>

        {/* Товары */}
        <div className="lg:col-span-3">
          {isPending ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {Array.from({ length: 9 }).map((_, i) => (
                <div key={i} className="space-y-4">
                  <Skeleton className="h-64 w-full" />
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                  </div>
                </div>
              ))}
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-muted-foreground mb-4">
                По вашему запросу ничего не найдено
              </p>
              <button
                onClick={clearFilters}
                className="text-primary hover:underline"
              >
                Сбросить фильтры
              </button>
            </div>
          ) : (
            <div
              className={
                viewMode === "grid"
                  ? "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6"
                  : "space-y-6"
              }
            >
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  viewMode={viewMode}
                />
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
                <CategorySidebar
                  activeCategory={category}
                  activeSubcategory={subcategory}
                />
                <Separator />
              </>
            )}
            <CatalogFiltersSidebar
              filters={filters}
              onFilterChange={updateFilter}
              onClearFilters={clearFilters}
            />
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
  );
}
