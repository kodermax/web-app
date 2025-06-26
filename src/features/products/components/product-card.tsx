"use client"

import Image from "next/image"
import Link from "next/link"
import { Heart, ShoppingBag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useFavorites } from "@/features/favorites/hooks/use-favorites"
import { Card, CardContent } from "@/components/ui/card"
import type { ProductItem } from "@qco/web-validators"

interface ProductCardProps {
  product: ProductItem
  viewMode?: "grid" | "list"
}

export default function ProductCard({ product, viewMode = "grid" }: ProductCardProps) {
  const { toggleFavorite, isFavorite } = useFavorites()
  const isInFavorites = isFavorite(product.id)

  const discountPercentage = product.salePrice && product.basePrice
    ? Math.round(((product.basePrice - product.salePrice) / product.basePrice) * 100)
    : 0

  const productImage = product.images?.[0] || product.image || "/placeholder.svg"
  const currentPrice = product.salePrice || product.basePrice

  if (viewMode === "list") {
    return (
      <Card className="overflow-hidden">
        <CardContent className="p-0">
          <div className="flex flex-col sm:flex-row">
            <div className="relative w-full sm:w-48 h-64 sm:h-auto">
              <Link href={`/products/${product.slug}`}>
                <Image src={productImage || "/placeholder.svg"} alt={product.name} fill className="object-cover" />
              </Link>

              {/* Badges */}
              <div className="absolute top-3 left-3 flex flex-col gap-2">
                {product.isNew && <Badge className="bg-black text-white">Новинка</Badge>}
                {product.onSale && discountPercentage > 0 && (
                  <Badge variant="destructive">-{discountPercentage}%</Badge>
                )}
              </div>
            </div>

            <div className="p-6 flex-1 flex flex-col">
              <div className="mb-2">
                <div className="text-sm text-muted-foreground">{product.brand}</div>
                <Link href={`/products/${product.slug}`}>
                  <h3 className="font-medium text-lg hover:underline">{product.name}</h3>
                </Link>
              </div>

              {product.description && (
                <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{product.description}</p>
              )}

              <div className="flex items-center gap-2 mb-4">
                <span className="font-semibold text-lg">
                  {currentPrice ? currentPrice.toLocaleString("ru-RU") : "0"} ₽
                </span>
                {product.salePrice && product.basePrice && (
                  <span className="text-sm text-muted-foreground line-through">
                    {product.basePrice.toLocaleString("ru-RU")} ₽
                  </span>
                )}
              </div>

              {product.sizes && (
                <div className="flex flex-wrap gap-1 mb-4">
                  {product.sizes.slice(0, 6).map((size) => (
                    <Badge key={size.value} variant="outline" className="text-xs">
                      {size.name}
                    </Badge>
                  ))}
                  {product.sizes.length > 6 && (
                    <Badge variant="outline" className="text-xs">
                      +{product.sizes.length - 6}
                    </Badge>
                  )}
                </div>
              )}

              <div className="flex items-center gap-2 mt-auto">
                <Button size="sm" className="flex-1">
                  <ShoppingBag className="h-4 w-4 mr-2" />В корзину
                </Button>
                <Button
                  size="icon"
                  variant="outline"
                  className={`h-9 w-9 ${isInFavorites ? "bg-red-100 text-red-600 border-red-200" : ""}`}
                  onClick={() => toggleFavorite(product.id)}
                >
                  <Heart className={`h-4 w-4 ${isInFavorites ? "fill-current" : ""}`} />
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    )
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
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.isNew && <Badge className="bg-black text-white">Новинка</Badge>}
          {product.onSale && discountPercentage > 0 && <Badge variant="destructive">-{discountPercentage}%</Badge>}
        </div>

        {/* Actions */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button
            size="icon"
            variant="secondary"
            className={`h-8 w-8 ${isInFavorites ? "bg-red-100 text-red-600" : ""}`}
            onClick={() => toggleFavorite(product.id)}
          >
            <Heart className={`h-4 w-4 ${isInFavorites ? "fill-current" : ""}`} />
          </Button>
          <Button size="icon" variant="secondary" className="h-8 w-8">
            <ShoppingBag className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="mt-4 space-y-2">
        <div className="text-sm text-muted-foreground">{product.brand}</div>
        <Link href={`/products/${product.slug}`}>
          <h3 className="font-medium leading-tight hover:underline">{product.name}</h3>
        </Link>

        <div className="flex items-center gap-2">
          <span className="font-semibold">
            {currentPrice ? currentPrice.toLocaleString("ru-RU") : "0"} ₽
          </span>
          {product.salePrice && product.basePrice && (
            <span className="text-sm text-muted-foreground line-through">
              {product.basePrice.toLocaleString("ru-RU")} ₽
            </span>
          )}
        </div>
      </div>
    </div>
  )
}
