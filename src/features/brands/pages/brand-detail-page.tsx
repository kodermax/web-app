"use client"

import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Badge } from "@qco/ui/components/badge"
import { Button } from "@qco/ui/components/button"
import { Separator } from "@qco/ui/components/separator"
import ProductsList from "@/features/products/components/products-list"
import { useBrand } from "../hooks/use-brand"
import { useBrandProducts } from "../hooks/use-brand-products"
import type { ProductItem } from "@qco/web-validators"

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
                <div className="w-48 h-32 mx-auto bg-gray-50 rounded-lg flex items-center justify-center">
                    <Image
                        src={brandData.logo || "/placeholder.svg"}
                        alt={brandData.name}
                        width={180}
                        height={120}
                        className="max-w-full max-h-full object-contain"
                    />
                </div>

                <div>
                    <h1 className="font-playfair text-4xl md:text-5xl font-bold mb-4">{brandData.name}</h1>
                    <p className="text-xl text-muted-foreground max-w-3xl mx-auto">{brandData.description}</p>
                </div>

                {/* Brand Info */}
                <div className="flex items-center justify-center gap-8 text-sm text-muted-foreground">
                    <div className="text-center">
                        <div className="font-semibold text-foreground">Основан</div>
                        <div>{brandData.founded}</div>
                    </div>
                    <Separator orientation="vertical" className="h-8" />
                    <div className="text-center">
                        <div className="font-semibold text-foreground">Страна</div>
                        <div>{brandData.country}</div>
                    </div>
                    <Separator orientation="vertical" className="h-8" />
                    <div className="text-center">
                        <div className="font-semibold text-foreground">Товаров</div>
                        <div>{totalCount}</div>
                    </div>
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

            {/* Brand Story */}
            <div className="max-w-4xl mx-auto">
                <h2 className="font-playfair text-2xl font-bold mb-6 text-center">История бренда</h2>
                <div className="prose prose-lg mx-auto text-center">
                    <p className="text-muted-foreground leading-relaxed">{brandData.description_full}</p>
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
                    <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-8">
                        {Array.from({ length: 8 }).map((_, index) => (
                            <div key={index} className="animate-pulse">
                                <div className="aspect-square bg-gray-200 rounded-lg mb-4" />
                                <div className="h-4 bg-gray-200 rounded mb-2" />
                                <div className="h-4 bg-gray-200 rounded w-1/2" />
                            </div>
                        ))}
                    </div>
                ) : productsError ? (
                    <div className="text-center py-16">
                        <p className="text-muted-foreground mb-4">Ошибка загрузки товаров</p>
                        <Button variant="outline" asChild>
                            <Link href="/catalog">Посмотреть другие товары</Link>
                        </Button>
                    </div>
                ) : transformedProducts.length > 0 ? (
                    <ProductsList products={transformedProducts} />
                ) : (
                    <div className="text-center py-16">
                        <p className="text-muted-foreground mb-4">Товары этого бренда временно недоступны</p>
                        <Button variant="outline" asChild>
                            <Link href="/catalog">Посмотреть другие товары</Link>
                        </Button>
                    </div>
                )}
            </div>

            {/* Related Brands */}
            <div>
                <h2 className="font-playfair text-2xl font-bold mb-6 text-center">Похожие бренды</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {/* This would typically come from a related brands algorithm */}
                    <div className="aspect-square bg-gray-50 rounded-lg p-4 flex items-center justify-center">
                        <span className="text-sm text-muted-foreground">Скоро</span>
                    </div>
                    <div className="aspect-square bg-gray-50 rounded-lg p-4 flex items-center justify-center">
                        <span className="text-sm text-muted-foreground">Скоро</span>
                    </div>
                    <div className="aspect-square bg-gray-50 rounded-lg p-4 flex items-center justify-center">
                        <span className="text-sm text-muted-foreground">Скоро</span>
                    </div>
                    <div className="aspect-square bg-gray-50 rounded-lg p-4 flex items-center justify-center">
                        <span className="text-sm text-muted-foreground">Скоро</span>
                    </div>
                </div>
            </div>
        </div>
    )
} 
