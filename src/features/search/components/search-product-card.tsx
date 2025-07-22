"use client";

import { Badge } from "@qco/ui/components/badge";
import { Button } from "@qco/ui/components/button";
import { Heart, ShoppingBag } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { SearchResult } from "@qco/web-validators";

interface SearchProductCardProps {
    product: SearchResult;
    onAddToFavorites?: (productId: string) => void;
    onAddToCart?: (productId: string) => void;
}

export function SearchProductCard({
    product,
    onAddToFavorites,
    onAddToCart,
}: SearchProductCardProps) {
    const [isFavorite, setIsFavorite] = useState(false);
    const [isAddingToCart, setIsAddingToCart] = useState(false);

    const handleAddToFavorites = () => {
        setIsFavorite(!isFavorite);
        onAddToFavorites?.(product.id);
    };

    const handleAddToCart = async () => {
        setIsAddingToCart(true);
        try {
            await onAddToCart?.(product.id);
        } finally {
            setIsAddingToCart(false);
        }
    };

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat("ru-RU", {
            style: "currency",
            currency: "RUB",
            minimumFractionDigits: 0,
        }).format(price);
    };

    return (
        <div className="group relative bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-300">
            {/* Изображение товара */}
            <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
                <Link href={`/products/${product.slug}`}>
                    <Image
                        src={product.image || "/placeholder.svg?height=400&width=300"}
                        alt={product.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                </Link>

                {/* Бейджи */}
                <div className="absolute top-3 left-3 flex flex-col gap-1">
                    {product.isNew && (
                        <Badge variant="secondary" className="bg-green-500 text-white">
                            NEW
                        </Badge>
                    )}
                    {product.isSale && product.discount && (
                        <Badge variant="destructive">
                            -{product.discount}%
                        </Badge>
                    )}
                </div>

                {/* Кнопка избранного */}
                <Button
                    variant="ghost"
                    size="icon"
                    className="absolute top-3 right-3 h-8 w-8 bg-white/80 hover:bg-white shadow-sm"
                    onClick={handleAddToFavorites}
                >
                    <Heart
                        className={`h-4 w-4 ${isFavorite ? "fill-red-500 text-red-500" : "text-gray-600"
                            }`}
                    />
                </Button>
            </div>

            {/* Информация о товаре */}
            <div className="p-4">
                <Link href={`/products/${product.slug}`}>
                    <div className="space-y-2">
                        {/* Бренд */}
                        <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                            {product.brand.name}
                        </p>

                        {/* Название товара */}
                        <h3 className="text-sm font-medium text-gray-900 line-clamp-2 group-hover:text-primary transition-colors">
                            {product.name}
                        </h3>

                        {/* Категория */}
                        <p className="text-xs text-gray-500">
                            {product.category.name}
                        </p>

                        {/* Цена */}
                        <div className="flex items-center gap-2">
                            <span className="text-sm font-semibold text-gray-900">
                                {formatPrice(product.price)}
                            </span>
                            {product.originalPrice && product.originalPrice > product.price && (
                                <span className="text-xs text-gray-500 line-through">
                                    {formatPrice(product.originalPrice)}
                                </span>
                            )}
                        </div>
                    </div>
                </Link>

                {/* Кнопка добавления в корзину */}
                <Button
                    variant="outline"
                    size="sm"
                    className="w-full mt-3 group-hover:bg-primary group-hover:text-white transition-colors"
                    onClick={handleAddToCart}
                    disabled={isAddingToCart}
                >
                    <ShoppingBag className="h-4 w-4 mr-2" />
                    {isAddingToCart ? "Добавляем..." : "В корзину"}
                </Button>
            </div>
        </div>
    );
} 