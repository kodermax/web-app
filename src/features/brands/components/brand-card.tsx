"use client"

import Link from "next/link"
import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import type { BrandListItem } from "../types"

interface BrandCardProps {
    brand: BrandListItem
    className?: string
}

export function BrandCard({ brand, className = "" }: BrandCardProps) {
    return (
        <Link
            href={`/brands/${brand.slug}`}
            className={`group text-center hover:scale-105 transition-transform duration-200 ${className}`}
        >
            <div className="w-24 h-24 mx-auto mb-4 bg-gray-50 rounded-lg flex items-center justify-center overflow-hidden">
                {brand.logo ? (
                    <Image
                        src={brand.logo}
                        alt={brand.name}
                        width={80}
                        height={80}
                        className="max-w-full max-h-full object-contain group-hover:scale-110 transition-transform duration-200"
                    />
                ) : (
                    <div className="w-16 h-16 bg-gray-200 rounded flex items-center justify-center">
                        <span className="text-gray-400 text-xs font-medium">
                            {brand.name.charAt(0)}
                        </span>
                    </div>
                )}
            </div>
            <h3 className="font-semibold text-sm mb-1 group-hover:text-primary transition-colors">
                {brand.name}
            </h3>
            {brand.country && (
                <p className="text-xs text-muted-foreground">{brand.country}</p>
            )}
            {brand.isFeatured && (
                <Badge variant="secondary" className="mt-2 text-xs">
                    Избранный
                </Badge>
            )}
        </Link>
    )
} 