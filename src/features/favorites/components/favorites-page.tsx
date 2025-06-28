"use client"

import { useState } from "react"
import { Heart, ShoppingBag, X, Grid, List, LogIn } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import ProductCard from "@/features/products/components/product-card"
import { useFavorites } from "@/features/favorites/hooks/use-favorites"
import { useSession } from "@/features/user-auth/hooks/use-session"
import Link from "next/link"

export default function FavoritesPage() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const { favorites, isLoading, error, removeFromFavorites, clearFavorites, isLocal } = useFavorites()
  const { isAuthenticated } = useSession()

  const removeFavorite = (productId: string) => {
    removeFromFavorites(productId)
  }

  const clearAllFavorites = () => {
    clearFavorites()
  }

  if (isLoading) {
    return (
      <div className="text-center py-16">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mx-auto mb-4"></div>
        <p className="text-muted-foreground">Загрузка избранного...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-16">
        <Heart className="h-16 w-16 mx-auto text-gray-400 mb-6" />
        <h1 className="font-playfair text-3xl font-bold mb-4">Ошибка загрузки</h1>
        <p className="text-muted-foreground mb-8">
          Не удалось загрузить список избранного
        </p>
        <Button onClick={() => window.location.reload()} size="lg">
          Попробовать снова
        </Button>
      </div>
    )
  }

  if (favorites.length === 0) {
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
          <p className="text-muted-foreground">{favorites.length} товар(ов) в избранном</p>

          {/* Показываем предупреждение для гостей */}
          {isLocal && (
            <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-start gap-3">
                <LogIn className="h-5 w-5 text-blue-600 mt-0.5" />
                <div>
                  <p className="text-sm text-blue-800 font-medium">
                    Вы используете локальное избранное
                  </p>
                  <p className="text-sm text-blue-700 mt-1">
                    Войдите в аккаунт, чтобы синхронизировать избранное между устройствами
                  </p>
                  <Button asChild size="sm" className="mt-2">
                    <Link href="/auth/login">Войти в аккаунт</Link>
                  </Button>
                </div>
              </div>
            </div>
          )}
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
          {favorites.map((favorite) => (
            <div key={favorite.productId} className="relative group">
              <ProductCard
                product={{
                  id: favorite.productId,
                  name: favorite.name || "Товар",
                  slug: favorite.productId,
                  description: "",
                  basePrice: favorite.price || 0,
                  salePrice: null,
                  onSale: false,
                  image: favorite.image || "/placeholder.svg",
                  images: favorite.image ? [favorite.image] : [],
                  brand: "",
                  inStock: true,
                  category: "",
                  isNew: false,
                  rating: 0,
                  reviewCount: 0,
                }}
              />
              <Button
                size="icon"
                variant="secondary"
                className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity bg-red-100 text-red-600 hover:bg-red-200"
                onClick={() => removeFavorite(favorite.productId)}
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
          {favorites.map((favorite) => (
            <Card key={favorite.productId}>
              <CardContent className="p-6">
                <div className="flex gap-6">
                  <div className="relative w-32 h-40 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                    <img
                      src={favorite.image || "/placeholder.svg"}
                      alt={favorite.name || "Товар"}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 space-y-4">
                    <div>
                      <h3 className="font-medium text-lg">{favorite.name || "Товар"}</h3>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-xl">
                        {favorite.price ? favorite.price.toLocaleString("ru-RU") : "0"} ₽
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      <Button size="sm">
                        <ShoppingBag className="h-4 w-4 mr-2" />В корзину
                      </Button>
                      <Button size="sm" variant="outline" asChild>
                        <a href={`/products/${favorite.productId}`}>Подробнее</a>
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => removeFavorite(favorite.productId)}
                      >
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
    </div>
  )
}
