"use client"

import { Skeleton } from "@qco/ui/components/skeleton"
import { BrandCard } from "./brand-card"
import type { BrandListItem } from "../types"

interface BrandsGridProps {
    brands: BrandListItem[]
    isLoading?: boolean
    error?: any
    className?: string
}

export function BrandsGrid({ brands, isLoading, error, className = "" }: BrandsGridProps) {
    if (isLoading) {
        return (
            <div className={`grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 ${className}`}>
                {Array.from({ length: 20 }).map((_, index) => (
                    <div key={index} className="text-center">
                        <Skeleton className="w-24 h-24 mx-auto mb-4 rounded-lg" />
                        <Skeleton className="h-4 w-20 mx-auto mb-2" />
                        <Skeleton className="h-3 w-16 mx-auto" />
                    </div>
                ))}
            </div>
        )
    }

    if (error) {
        return (
            <div className="text-center py-16">
                <h2 className="text-2xl font-bold mb-4">Ошибка загрузки брендов</h2>
                <p className="text-muted-foreground">Попробуйте обновить страницу</p>
            </div>
        )
    }

    if (brands.length === 0) {
        return (
            <div className="text-center py-16">
                <p className="text-muted-foreground mb-4">Бренды временно недоступны</p>
            </div>
        )
    }

    return (
        <div className={`grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 ${className}`}>
            {brands.map((brand) => (
                <BrandCard key={brand.id} brand={brand} />
            ))}
        </div>
    )
} 
