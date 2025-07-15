"use client"

import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Badge } from "@qco/ui/components/badge"
import { Button } from "@qco/ui/components/button"
import { Separator } from "@qco/ui/components/separator"
import ProductsList from "@/features/products/components/products-list"
import CatalogFiltersSidebar from "@/features/products/components/catalog-filters-sidebar"
import { useMemo, useState } from "react"
import { useBrand } from "../hooks/use-brand"
import { useBrandProducts } from "../hooks/use-brand-products"
import type { ProductItem } from "@qco/web-validators"
import { Skeleton } from "@qco/ui/components/skeleton"

interface BrandDetailPageProps {
    slug: string
}

// Функция для преобразования данных продуктов из API в формат ProductItem
function transformApiProductToProductItem(product: any): ProductItem {
    return {
        id: product.id,
        name: product.name,
        slug: product.slug,
        description: product.description || undefined,
        basePrice: product.basePrice || 0,
        salePrice: product.salePrice || null,
        onSale: product.salePrice && product.basePrice ? product.salePrice < product.basePrice : false,
        image: product.image || undefined,
        images: product.images || [],
        brand: product.brand || "",
        inStock: product.stock ? product.stock > 0 : true,
        category: product.category || undefined,
        isNew: product.isNew || undefined,
        rating: undefined,
        reviewCount: undefined,
    }
}

function filterProducts(products: ProductItem[], filters: any) {
    return products.filter((product) => {
        // Фильтр по цене
        const price = product.salePrice ?? product.basePrice ?? 0;
        if (price < filters.priceRange[0] || price > filters.priceRange[1]) return false;
        // Фильтр по размерам
        if (filters.sizes.length > 0 && (!product.sizes || !product.sizes.some((size: any) => filters.sizes.includes(typeof size === "string" ? size : size.value)))) return false;
        // Фильтр по цветам
        if (filters.colors.length > 0 && (!product.colors || !product.colors.some((color: any) => filters.colors.includes(typeof color === "string" ? color : color.value)))) return false;
        // Фильтр по наличию
        if (filters.inStock && product.inStock === false) return false;
        return true;
    });
}

function BrandProductsWithFilters({ products }: { products: ProductItem[] }) {
    const [filters, setFilters] = useState({
        priceRange: [0, 500000],
        sizes: [],
        colors: [],
        inStock: false,
    });
    const filteredProducts = useMemo(() => filterProducts(products, filters), [products, filters]);
    // Прокидываем только нужные фильтры (без brands)
    return (
        <div className="grid lg:grid-cols-4 gap-8">
            <div className="hidden lg:block">
                <CatalogFiltersSidebar
                    filters={filters}
                    onFilterChange={(type, value) => setFilters((prev) => ({ ...prev, [type]: value }))}
                    onClearFilters={() => setFilters({ priceRange: [0, 500000], sizes: [], colors: [], inStock: false })}
                />
            </div>
            <div className="lg:col-span-3">
                <ProductsList products={filteredProducts} />
            </div>
        </div>
    );
}

function BrandPageSkeleton() {
    return (
        <div className="grid lg:grid-cols-4 gap-8 mt-8">
            {/* Скелетон фильтров */}
            <div className="hidden lg:block space-y-6">
                <div className="h-8 w-32 bg-gray-200 rounded animate-pulse mb-4" />
                {/* Цена */}
                <div className="h-6 w-20 bg-gray-200 rounded animate-pulse mb-2" />
                <Skeleton className="h-8 w-full mb-2" />
                <Skeleton className="h-8 w-full mb-2" />
                <div className="h-6 w-20 bg-gray-200 rounded animate-pulse mb-2" />
                {/* Размеры */}
                <div className="grid grid-cols-4 gap-2 mb-2">
                    {Array.from({ length: 8 }).map((_, i) => (
                        <Skeleton key={`size-skeleton-${i}`} className="h-6 w-8" />
                    ))}
                </div>
                <div className="h-6 w-20 bg-gray-200 rounded animate-pulse mb-2" />
                {/* Цвета */}
                <div className="grid grid-cols-2 gap-2">
                    {Array.from({ length: 6 }).map((_, i) => (
                        <Skeleton key={`color-skeleton-${i}`} className="h-6 w-16" />
                    ))}
                </div>
            </div>
            {/* Скелетон товаров */}
            <div className="lg:col-span-3">
                <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-8">
                    {Array.from({ length: 8 }).map((_, i) => (
                        <div key={`product-skeleton-${i}`} className="space-y-4">
                            <Skeleton className="aspect-[3/4] w-full rounded-lg" />
                            <div className="space-y-2">
                                <Skeleton className="h-4 w-3/4" />
                                <Skeleton className="h-4 w-1/2" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export function BrandDetailPage({ slug }: BrandDetailPageProps) {
    const { brand, isLoading: isBrandLoading, error: brandError } = useBrand(slug)
    const {
        products: brandProducts,
        totalCount,
        isLoading: isProductsLoading,
        error: productsError
    } = useBrandProducts({
        brandSlug: slug,
        limit: 8,
        sort: "newest"
    })

    if (isBrandLoading) {
        return (
            <div className="container mx-auto px-4 py-8">
                <div className="space-y-12">
                    {/* Brand Header Skeleton */}
                    <div className="text-center space-y-6">
                        <div className="w-48 h-32 mx-auto bg-gray-50 rounded-lg flex items-center justify-center">
                            <div className="w-32 h-20 bg-gray-200 rounded animate-pulse" />
                        </div>
                        <div>
                            <div className="h-12 w-64 mx-auto mb-4 bg-gray-200 rounded animate-pulse" />
                            <div className="h-6 w-96 mx-auto bg-gray-200 rounded animate-pulse" />
                        </div>
                        <div className="flex items-center justify-center gap-8">
                            <div className="text-center">
                                <div className="h-4 w-16 mb-2 bg-gray-200 rounded animate-pulse" />
                                <div className="h-4 w-12 bg-gray-200 rounded animate-pulse" />
                            </div>
                            <div className="w-px h-8 bg-gray-300" />
                            <div className="text-center">
                                <div className="h-4 w-16 mb-2 bg-gray-200 rounded animate-pulse" />
                                <div className="h-4 w-12 bg-gray-200 rounded animate-pulse" />
                            </div>
                            <div className="w-px h-8 bg-gray-300" />
                            <div className="text-center">
                                <div className="h-4 w-16 mb-2 bg-gray-200 rounded animate-pulse" />
                                <div className="h-4 w-12 bg-gray-200 rounded animate-pulse" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    if (brandError || !brand) {
        notFound()
    }

    // Преобразуем данные бренда в формат, ожидаемый компонентом
    const brandData = {
        id: brand.id,
        name: brand.name,
        description: brand.shortDescription || brand.description || "",
        logo: brand.logo || "",
        founded: brand.founded || "",
        country: brand.country || "",
        categories: [], // Пока пустой массив, можно добавить логику получения категорий
        description_full: brand.description || "",
    }

    // Преобразуем продукты в нужный формат
    const transformedProducts = brandProducts.map(transformApiProductToProductItem)

    return (
        <div className="space-y-12">
            {/* Brand Header */}
            <div className="text-center space-y-6">

                <div>
                    <h1 className="font-playfair text-4xl md:text-5xl font-bold mb-4">{brandData.name}</h1>
                    <p className="text-xl text-muted-foreground max-w-3xl mx-auto">{brandData.description}</p>
                </div>

                {/* Categories */}
                <div className="flex flex-wrap justify-center gap-2">
                    {brandData.categories.map((category) => (
                        <Badge key={category} variant="secondary">
                            {category}
                        </Badge>
                    ))}
                </div>
            </div>

            <Separator />

            {/* Products Section */}
            <div>
                <div className="flex items-center justify-between mb-8">
                    <h2 className="font-playfair text-3xl font-bold">Товары {brandData.name}</h2>
                    <Button asChild>
                        <Link href={`/catalog?brand=${brandData.name.toLowerCase()}`}>Смотреть все</Link>
                    </Button>
                </div>

                {isProductsLoading ? (
                    <BrandPageSkeleton />
                ) : productsError ? (
                    <div className="text-center py-16">
                        <p className="text-muted-foreground mb-4">Ошибка загрузки товаров</p>
                        <Button variant="outline" asChild>
                            <Link href="/catalog">Посмотреть другие товары</Link>
                        </Button>
                    </div>
                ) : (
                    <BrandProductsWithFilters products={transformedProducts} />
                )}
            </div>

        </div>
    )
} 
