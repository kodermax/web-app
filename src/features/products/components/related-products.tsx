"use client"

import Link from "next/link"
import Image from "next/image"
import { Badge } from "@/components/ui/badge"

interface RelatedProduct {
    id: string
    name: string
    slug: string
    image: string | null
    basePrice: number | null
    salePrice: number | null
}

interface RelatedProductsProps {
    products: RelatedProduct[]
    className?: string
}

export default function RelatedProducts({ products, className }: RelatedProductsProps) {
    if (!products || products.length === 0) {
        return null
    }

    return (
        <div className={`space-y-6 ${className}`}>
            <h2 className="text-2xl font-bold">Похожие товары</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {products.map((product) => {
                    const currentPrice = product.salePrice || product.basePrice || 0
                    const discountPercentage = product.salePrice && product.basePrice
                        ? Math.round(((product.basePrice - product.salePrice) / product.basePrice) * 100)
                        : 0

                    return (
                        <Link
                            key={product.id}
                            href={`/products/${product.slug}`}
                            className="group block space-y-3"
                        >
                            <div className="aspect-square relative overflow-hidden rounded-lg bg-gray-100">
                                {product.image ? (
                                    <Image
                                        src={product.image}
                                        alt={product.name}
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                                    />
                                ) : (
                                    <div className="flex items-center justify-center h-full text-gray-400">
                                        Нет фото
                                    </div>
                                )}
                                {discountPercentage > 0 && (
                                    <Badge variant="destructive" className="absolute top-2 left-2">
                                        -{discountPercentage}%
                                    </Badge>
                                )}
                            </div>
                            <div className="space-y-1">
                                <h3 className="font-medium text-sm group-hover:text-blue-600 transition-colors">
                                    {product.name}
                                </h3>
                                <div className="flex items-center gap-2">
                                    <span className="font-bold text-sm">
                                        {currentPrice.toLocaleString("ru-RU")} ₽
                                    </span>
                                    {product.salePrice && product.basePrice && (
                                        <span className="text-xs text-muted-foreground line-through">
                                            {product.basePrice.toLocaleString("ru-RU")} ₽
                                        </span>
                                    )}
                                </div>
                            </div>
                        </Link>
                    )
                })}
            </div>
        </div>
    )
} 