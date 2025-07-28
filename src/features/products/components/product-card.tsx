"use client";

import { Badge } from "@qco/ui/components/badge";
import { Button } from "@qco/ui/components/button";
import { Card, CardContent } from "@qco/ui/components/card";
import type { ProductItem } from "@qco/web-validators";
import { Heart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useFavorites } from "@/features/favorites/hooks/use-favorites";

interface ProductCardProps {
  product: ProductItem;
}

export default function ProductCard({
  product,
}: ProductCardProps) {
  console.log(product)
  const {
    toggleFavorite,
    isFavorite,
    isAddingToFavorites,
    isRemovingFromFavorites,
  } = useFavorites();
  const isInFavorites = isFavorite(product.id);
  const isLoading = isAddingToFavorites || isRemovingFromFavorites;

  // Вычисляем процент скидки
  const discountPercentage = product.discountPercent ||
    (product.salePrice && product.basePrice
      ? Math.round(
        ((product.basePrice - product.salePrice) / product.basePrice) * 100,
      )
      : 0);

  const productImage =
    product.images?.[0] || product.image || "/placeholder.svg";
  const currentPrice = product.salePrice || product.basePrice;
  const hasDiscount = product.salePrice && product.basePrice && product.salePrice < product.basePrice;

  // Функция для форматирования цены
  const formatPrice = (price: number | null) => {
    if (!price) return "0 ₽";
    return new Intl.NumberFormat("ru-RU", {
      style: "currency",
      currency: "RUB",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  const handleToggleFavorite = () => {
    if (!isLoading) {
      toggleFavorite(product.id);
    }
  };

  return (
    <Card className="group overflow-hidden">
      <CardContent className="p-0">
        <div className="relative">
          <Link href={`/products/${product.slug}`}>
            <div className="aspect-[3/4] relative overflow-hidden">
              <Image
                src={productImage || "/placeholder.svg"}
                alt={product.name}
                fill
                className="object-cover transition-transform group-hover:scale-105"
              />
            </div>
          </Link>

          {/* Badges */}
          <div className="absolute top-2 left-2 flex flex-col gap-1">
            {product.isNew && (
              <Badge className="bg-black text-white text-xs">
                Новинка
              </Badge>
            )}
            {hasDiscount && discountPercentage > 0 && (
              <Badge variant="destructive" className="text-xs font-semibold">
                -{discountPercentage}%
              </Badge>
            )}
          </div>

          {/* Favorite Button */}
          <Button
            size="icon"
            variant="secondary"
            className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity bg-white/90 hover:bg-white"
            onClick={handleToggleFavorite}
            disabled={isLoading}
          >
            <Heart
              className={`h-4 w-4 ${isInFavorites ? "fill-red-500 text-red-500" : "text-gray-600"
                }`}
            />
          </Button>
        </div>

        <div className="p-4">
          <div className="mb-2">
            <div className="text-xs text-muted-foreground">
              {product.brand}
            </div>
            <Link href={`/products/${product.slug}`}>
              <h3 className="font-medium text-sm hover:underline line-clamp-2">
                {product.name}
              </h3>
            </Link>
          </div>

          <div className="flex items-center gap-2">
            <span className="font-semibold text-sm">
              {formatPrice(currentPrice)}
            </span>
            {hasDiscount && (
              <span className="text-xs text-muted-foreground line-through">
                {formatPrice(product.basePrice)}
              </span>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}