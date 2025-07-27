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
  viewMode?: "grid" | "list";
}

export default function ProductCard({
  product,
  viewMode = "grid",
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

  if (viewMode === "list") {
    return (
      <Card className="overflow-hidden">
        <CardContent className="p-0">
          <div className="flex flex-col sm:flex-row">
            <div className="relative w-full sm:w-48 h-48 sm:h-auto">
              <Link href={`/products/${product.slug}`}>
                <Image
                  src={productImage || "/placeholder.svg"}
                  alt={product.name}
                  fill
                  className="object-cover"
                />
              </Link>

              {/* Badges */}
              <div className="absolute top-2 left-2 sm:top-3 sm:left-3 flex flex-col gap-1 sm:gap-2">
                {product.isNew && (
                  <Badge className="bg-black text-white text-xs sm:text-sm">
                    Новинка
                  </Badge>
                )}
                {hasDiscount && discountPercentage > 0 && (
                  <Badge variant="destructive" className="text-xs sm:text-sm font-semibold">
                    -{discountPercentage}%
                  </Badge>
                )}
              </div>
            </div>

            <div className="p-4 sm:p-6 flex-1 flex flex-col">
              <div className="mb-2">
                <div className="text-xs sm:text-sm text-muted-foreground">
                  {product.brand}
                </div>
                <Link href={`/products/${product.slug}`}>
                  <h3 className="font-medium text-sm sm:text-lg hover:underline line-clamp-2">
                    {product.name}
                  </h3>
                </Link>
              </div>

              {product.description && (
                <p className="text-xs sm:text-sm text-muted-foreground line-clamp-2 mb-3">
                  {product.description}
                </p>
              )}

              <div className="flex items-center gap-2 mb-3 sm:mb-4">
                <span className="font-bold text-lg sm:text-xl text-primary">
                  {formatPrice(currentPrice)}
                </span>
                {hasDiscount && (
                  <span className="text-sm sm:text-base text-muted-foreground line-through">
                    {formatPrice(product.basePrice)}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2 mt-auto">
                <Button
                  size="icon"
                  variant="outline"
                  className={`h-8 w-8 sm:h-9 sm:w-9 ${isInFavorites ? "bg-red-100 text-red-600 border-red-200" : ""} ${isLoading ? "opacity-50" : ""}`}
                  onClick={handleToggleFavorite}
                  disabled={isLoading}
                >
                  <Heart
                    className={`h-3 w-3 sm:h-4 sm:w-4 ${isInFavorites ? "fill-current" : ""}`}
                  />
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Default grid view
  return (
    <div className="group relative">
      <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-gray-100">
        <Link href={`/products/${product.slug}`}>
          <Image
            src={productImage || "/placeholder.svg"}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </Link>

        {/* Badges */}
        <div className="absolute top-2 left-2 sm:top-3 sm:left-3 flex flex-col gap-1 sm:gap-2">
          {product.isNew && (
            <Badge className="bg-black text-white text-xs sm:text-sm">
              Новинка
            </Badge>
          )}
          {hasDiscount && discountPercentage > 0 && (
            <Badge variant="destructive" className="text-xs sm:text-sm font-semibold">
              -{discountPercentage}%
            </Badge>
          )}
        </div>

        {/* Actions */}
        <div className="absolute top-2 right-2 sm:top-3 sm:right-3 flex flex-col gap-1 sm:gap-2">
          <Button
            size="icon"
            variant="secondary"
            className={`h-7 w-7 sm:h-8 sm:w-8 ${isInFavorites ? "bg-red-100 text-red-600" : ""} ${isLoading ? "opacity-50" : ""}`}
            onClick={handleToggleFavorite}
            disabled={isLoading}
          >
            <Heart
              className={`h-3 w-3 sm:h-4 sm:w-4 ${isInFavorites ? "fill-current" : ""}`}
            />
          </Button>
        </div>
      </div>

      <div className="mt-3 sm:mt-4 space-y-1 sm:space-y-2">
        <div className="text-xs sm:text-sm text-muted-foreground">
          {product.brand}
        </div>
        <Link href={`/products/${product.slug}`}>
          <h3 className="font-medium text-sm sm:text-base leading-tight hover:underline line-clamp-2">
            {product.name}
          </h3>
        </Link>

        <div className="flex items-center gap-2">
          <span className="font-bold text-base sm:text-lg text-primary">
            {formatPrice(currentPrice)}
          </span>
          {hasDiscount && (
            <span className="text-xs sm:text-sm text-muted-foreground line-through">
              {formatPrice(product.basePrice)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}