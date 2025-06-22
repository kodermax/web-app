"use client"

import { useState } from "react"
import { Heart, ShoppingBag, X, Grid, List } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import ProductCard from "@/src/features/products/components/product-card"
import { products } from "@/src/data/products"

// Моковые избранные товары (в реальном приложении это будет из состояния/API)
const initialFavorites = ["1", "3", "4", "6"]

export default function FavoritesPage() {
  const [favoriteIds, setFavoriteIds] = useState<string[]>(initialFavorites)
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")

  const favoriteProducts = products.filter((product) => favoriteIds.includes(product.id))

  const removeFavorite = (productId: string) => {
    setFavoriteIds(favoriteIds.filter((id) => id !== productId))
  }

  const clearAllFavorites = () => {
    setFavoriteIds([])
  }

  if (favoriteProducts.length === 0) {
    return (
      <div className="text-center py-16">
        <Heart className="h-16 w-16 mx-auto text-gray-400 mb-6" />
        <h1 className="font-playfair text-3xl font-bold mb-4">Ваш список избранного пуст</h1>
        <p className="text-muted-foreground mb-8">
          Добавляйте товары в избранное, чтобы не потерять понравившиеся вещи
        </p>
        <Button asChild size="lg">
          <a href="/catalog">Перейти к покупкам</a>
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-playfair text-3xl md:text-4xl font-bold mb-2">Избранное</h1>
          <p className="text-muted-foreground">{favoriteProducts.length} товар(ов) в избранном</p>
        </div>

        <div className="flex items-center gap-4">
          {/* View Mode */}
          <div className="hidden md:flex border rounded-lg">
            <Button variant={viewMode === "grid" ? "default" : "ghost"} size="sm" onClick={() => setViewMode("grid")}>
              <Grid className="h-4 w-4" />
            </Button>
            <Button variant={viewMode === "list" ? "default" : "ghost"} size="sm" onClick={() => setViewMode("list")}>
              <List className="h-4 w-4" />
            </Button>
          </div>

          <Button variant="outline" onClick={clearAllFavorites}>
            Очистить все
          </Button>
        </div>
      </div>

      {/* Grid View */}
      {viewMode === "grid" && (
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {favoriteProducts.map((product) => (
            <div key={product.id} className="relative group">
              <ProductCard product={product} />
              <Button
                size="icon"
                variant="secondary"
                className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity bg-red-100 text-red-600 hover:bg-red-200"
                onClick={() => removeFavorite(product.id)}
              >
                <Heart className="h-4 w-4 fill-current" />
              </Button>
            </div>
          ))}
        </div>
      )}

      {/* List View */}
      {viewMode === "list" && (
        <div className="space-y-4">
          {favoriteProducts.map((product) => (
            <Card key={product.id}>
              <CardContent className="p-6">
                <div className="flex gap-6">
                  <div className="relative w-32 h-40 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                    <img
                      src={product.images?.[0] || "/placeholder.svg"}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 space-y-4">
                    <div>
                      <p className="text-sm text-muted-foreground">{product.brand}</p>
                      <h3 className="font-medium text-lg">{product.name}</h3>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-xl">{product.price.toLocaleString("ru-RU")} ₽</span>
                      {product.originalPrice && (
                        <span className="text-sm text-muted-foreground line-through">
                          {product.originalPrice.toLocaleString("ru-RU")} ₽
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-3">
                      <Button size="sm">
                        <ShoppingBag className="h-4 w-4 mr-2" />В корзину
                      </Button>
                      <Button size="sm" variant="outline" asChild>
                        <a href={`/products/${product.id}`}>Подробнее</a>
                      </Button>
                      <Button size="sm" variant="ghost" onClick={() => removeFavorite(product.id)}>
                        <X className="h-4 w-4 mr-2" />
                        Удалить
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Recommendations */}
      <div className="border-t pt-12">
        <div className="text-center mb-8">
          <h2 className="font-playfair text-2xl md:text-3xl font-bold mb-2">Рекомендуем также</h2>
          <p className="text-muted-foreground">Товары, которые могут вам понравиться</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products
            .filter((product) => !favoriteIds.includes(product.id))
            .slice(0, 4)
            .map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
        </div>
      </div>
    </div>
  )
}
