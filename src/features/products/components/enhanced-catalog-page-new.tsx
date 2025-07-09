"use client"

import { useState } from "react"
import { Grid, List, SlidersHorizontal, X } from "lucide-react"
import { Button } from "@qco/ui/components/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@qco/ui/components/select"
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@qco/ui/components/sheet"
import { Badge } from "@qco/ui/components/badge"
import { Separator } from "@qco/ui/components/separator"
import ProductCard from "./product-card"
import CategorySidebar from "./category-sidebar"
import ProductFilters from "./product-filters"
import { useCatalogTRPC } from "../hooks/use-catalog-trcp"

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
    const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false)

    // Используем хук для получения продуктов каталога
    const {
        filteredProducts,
        isPending,
        error,
        filters,
        updateFilter,
        sortBy,
        setSortBy
    } = useCatalogTRPC(categorySlug, subcategorySlug)

    // Адаптер для функции фильтрации
    const handleFilterChange = (filterType: string, value: any) => {
        updateFilter(filterType as any, value)
    }

    // Get category, subcategory and subsubcategory names for display
    const categoryName = getCategoryName(categorySlug)
    const subcategoryName = getSubcategoryName(subcategorySlug)
    const subsubcategoryName = getSubSubcategoryName(subsubcategorySlug)

    if (isPending) {
        return (
            <div className="space-y-6">
                <div>
                    <h1 className="font-playfair text-3xl md:text-4xl font-bold mb-2">Загрузка...</h1>
                    <p className="text-muted-foreground">Загрузка товаров...</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {Array.from({ length: 8 }).map((_, i) => (
                        <div key={i} className="animate-pulse">
                            <div className="aspect-[3/4] bg-gray-200 rounded-lg mb-4" />
                            <div className="h-4 bg-gray-200 rounded mb-2" />
                            <div className="h-6 bg-gray-200 rounded w-3/4" />
                        </div>
                    ))}
                </div>
            </div>
        )
    }

    if (error) {
        return (
            <div className="space-y-6">
                <div>
                    <h1 className="font-playfair text-3xl md:text-4xl font-bold mb-2">Ошибка загрузки</h1>
                    <p className="text-red-500">Не удалось загрузить товары: {error.message}</p>
                </div>
                <div className="text-center py-16">
                    <Button onClick={() => window.location.reload()} size="lg">
                        Попробовать снова
                    </Button>
                </div>
            </div>
        )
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
            {(filters.brands.length > 0 ||
                filters.sizes.length > 0 ||
                filters.colors.length > 0 ||
                filters.priceRange[0] > 0 ||
                filters.priceRange[1] < 500000) && (
                    <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-medium">Фильтры:</span>

                        {filters.priceRange[0] > 0 || filters.priceRange[1] < 500000 ? (
                            <Badge variant="secondary" className="flex items-center gap-1">
                                {filters.priceRange[0].toLocaleString("ru-RU")} ₽ -{" "}
                                {filters.priceRange[1].toLocaleString("ru-RU")} ₽
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-4 w-4 p-0"
                                    onClick={() => handleFilterChange("priceRange", [0, 500000])}
                                >
                                    <X className="h-3 w-3" />
                                </Button>
                            </Badge>
                        ) : null}

                        {filters.brands.map((brand) => (
                            <Badge key={brand} variant="secondary" className="flex items-center gap-1">
                                {brand}
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-4 w-4 p-0"
                                    onClick={() => handleFilterChange("brands", filters.brands.filter((b) => b !== brand))}
                                >
                                    <X className="h-3 w-3" />
                                </Button>
                            </Badge>
                        ))}

                        {filters.sizes.map((size) => (
                            <Badge key={size} variant="secondary" className="flex items-center gap-1">
                                {size}
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-4 w-4 p-0"
                                    onClick={() => handleFilterChange("sizes", filters.sizes.filter((s) => s !== size))}
                                >
                                    <X className="h-3 w-3" />
                                </Button>
                            </Badge>
                        ))}

                        {filters.colors.map((color) => (
                            <Badge key={color} variant="secondary" className="flex items-center gap-1">
                                {color}
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-4 w-4 p-0"
                                    onClick={() => handleFilterChange("colors", filters.colors.filter((c) => c !== color))}
                                >
                                    <X className="h-3 w-3" />
                                </Button>
                            </Badge>
                        ))}

                        <Button variant="ghost" size="sm" onClick={() => handleFilterChange("brands", [])}>
                            Очистить все
                        </Button>
                    </div>
                )}

            {/* Controls */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    {/* Sort */}
                    <Select value={sortBy} onValueChange={setSortBy}>
                        <SelectTrigger className="w-48">
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="newest">Сначала новые</SelectItem>
                            <SelectItem value="price-asc">Сначала дешевые</SelectItem>
                            <SelectItem value="price-desc">Сначала дорогие</SelectItem>
                            <SelectItem value="popular">Популярные</SelectItem>
                        </SelectContent>
                    </Select>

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

                {/* Mobile Filters */}
                <Sheet open={isFilterDrawerOpen} onOpenChange={setIsFilterDrawerOpen}>
                    <SheetTrigger asChild>
                        <Button variant="outline" className="md:hidden">
                            <SlidersHorizontal className="h-4 w-4 mr-2" />
                            Фильтры
                        </Button>
                    </SheetTrigger>
                    <SheetContent>
                        <SheetHeader>
                            <SheetTitle>Фильтры</SheetTitle>
                        </SheetHeader>
                        <ProductFilters
                            activeFilters={{
                                brands: filters.brands,
                                priceRange: filters.priceRange,
                                sizes: filters.sizes,
                                colors: filters.colors
                            }}
                            onFilterChange={handleFilterChange}
                        />
                    </SheetContent>
                </Sheet>
            </div>

            <div className="grid lg:grid-cols-4 gap-8">
                {/* Desktop Sidebar */}
                <div className="hidden lg:block">
                    <CategorySidebar
                        categorySlug={categorySlug}
                        subcategorySlug={subcategorySlug}
                        subsubcategorySlug={subsubcategorySlug}
                    />
                    <Separator className="my-6" />
                    <ProductFilters
                        activeFilters={{
                            brands: filters.brands,
                            priceRange: filters.priceRange,
                            sizes: filters.sizes,
                            colors: filters.colors
                        }}
                        onFilterChange={handleFilterChange}
                    />
                </div>

                {/* Products */}
                <div className="lg:col-span-3">
                    {filteredProducts.length === 0 ? (
                        <div className="text-center py-16">
                            <h2 className="font-playfair text-2xl font-bold mb-4">Товары не найдены</h2>
                            <p className="text-muted-foreground">
                                Попробуйте изменить фильтры или поисковый запрос
                            </p>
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
        </div>
    )
}

// Helper functions for category names
function getCategoryName(slug?: string): string {
    if (!slug) return "Каталог"

    const categoryMap: Record<string, string> = {
        "odezhda": "Одежда",
        "obuv": "Обувь",
        "aksessuary": "Аксессуары",
        "kosmetika": "Косметика",
        "parfyumeriya": "Парфюмерия",
    }

    return categoryMap[slug] || slug
}

function getSubcategoryName(slug?: string): string {
    if (!slug) return ""

    const subcategoryMap: Record<string, string> = {
        "zhenskaya-odezhda": "Женская одежда",
        "muzhskaya-odezhda": "Мужская одежда",
        "detskaya-odezhda": "Детская одежда",
        "zhenskaya-obuv": "Женская обувь",
        "muzhskaya-obuv": "Мужская обувь",
        "detskaya-obuv": "Детская обувь",
        "sumki": "Сумки",
        "ukrasheniya": "Украшения",
        "chasy": "Часы",
    }

    return subcategoryMap[slug] || slug
}

function getSubSubcategoryName(slug?: string): string {
    if (!slug) return ""

    const subsubcategoryMap: Record<string, string> = {
        "platya": "Платья",
        "bluzy-rubashki": "Блузы и рубашки",
        "yubki": "Юбки",
        "bryuki": "Брюки",
        "dzhinsy": "Джинсы",
        "zhakety-pidzhaki": "Жакеты и пиджаки",
        "palto-verkhnyaya-odezhda": "Пальто и верхняя одежда",
        "svitery-kardigany": "Свитеры и кардиганы",
        "topy-futbolki": "Топы и футболки",
        "nizhnee-bele": "Нижнее белье",
    }

    return subsubcategoryMap[slug] || slug
} 
