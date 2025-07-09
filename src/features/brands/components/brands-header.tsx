"use client"

import { Skeleton } from "@qco/ui/components/skeleton"

interface BrandsHeaderProps {
    title?: string
    description?: string
    isLoading?: boolean
    className?: string
}

export function BrandsHeader({
    title = "Бренды",
    description = "Откройте для себя мир роскошных брендов и эксклюзивных коллекций",
    isLoading = false,
    className = ""
}: BrandsHeaderProps) {
    if (isLoading) {
        return (
            <div className={`text-center mb-12 ${className}`}>
                <Skeleton className="h-12 w-64 mx-auto mb-4" />
                <Skeleton className="h-6 w-96 mx-auto" />
            </div>
        )
    }

    return (
        <div className={`text-center mb-12 ${className}`}>
            <h1 className="font-playfair text-4xl md:text-5xl font-bold mb-4">{title}</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                {description}
            </p>
        </div>
    )
} 
