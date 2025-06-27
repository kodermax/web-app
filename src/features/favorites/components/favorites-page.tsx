"use client"

import { useState } from "react"
import { Heart, ShoppingBag, X, Grid, List } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import ProductCard from "@/features/products/components/product-card"
import { useTRPC } from "@/trpc/react"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"
import type { TRPCClientErrorLike } from "@trpc/client"
import type { AppRouter } from "@qco/web-api"

export default function FavoritesPage() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const trpc = useTRPC()
  const queryClient = useQueryClient()

  // Создаем опции запроса с помощью queryOptions
  const favoritesQueryOptions = trpc.account.getFavorites.queryOptions()

  // Используем опции с хуком useQuery
  const { data: favorites = [], isPending, error } = useQuery(favoritesQueryOptions)

  // Создаем опции мутации для удаления из избранного
  const removeFromFavoritesMutationOptions = trpc.account.removeFromFavorites.mutationOptions({
    onSuccess: (data) => {
      // Инвалидируем кэш запроса списка избранного
      queryClient.invalidateQueries({
        queryKey: trpc.account.getFavorites.queryKey()
      })

      toast.success("Удалено из избранного", {
        description: data.message
      })
    },
    onError: (error: TRPCClientErrorLike<AppRouter>) => {
      toast.error("Ошибка", {
        description: error.message || "Не удалось удалить из избранного"
      })
    }
  })

  // Используем опции с хуком useMutation
  const { mutate: removeFromFavorites, isPending: isRemoving } = useMutation(removeFromFavoritesMutationOptions)

  const removeFavorite = (productId: string) => {
    removeFromFavorites({ productId })
  }

  const clearAllFavorites = () => {
    // Удаляем все избранные товары
    favorites.forEach((favorite) => {
      removeFromFavorites({ productId: favorite.productId })
    })
  }

  if (isPending) {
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

          <Button variant="outline" onClick={clearAllFavorites} disabled={isRemoving}>
            Очистить все
          </Button>
        </div>
      </div>

      {/* Grid View */}
      {viewMode === "grid" && (
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {favorites.map((favorite) => (
            <div key={favorite.id} className="relative group">
              <ProductCard
                product={{
                  id: favorite.productId,
                  name: favorite.name,
                  slug: favorite.productId, // Используем productId как slug
                  description: "",
                  basePrice: favorite.price,
                  salePrice: null,
                  onSale: false,
                  image: favorite.image || "/placeholder.svg",
                  images: favorite.image ? [favorite.image] : [],
                  brand: "",
                  inStock: favorite.inStock,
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
                disabled={isRemoving}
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
            <Card key={favorite.id}>
              <CardContent className="p-6">
                <div className="flex gap-6">
                  <div className="relative w-32 h-40 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                    <img
                      src={favorite.image || "/placeholder.svg"}
                      alt={favorite.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 space-y-4">
                    <div>
                      <h3 className="font-medium text-lg">{favorite.name}</h3>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-xl">{favorite.price.toLocaleString("ru-RU")} ₽</span>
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
                        disabled={isRemoving}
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

      {/* Recommendations */}
      <div className="border-t pt-12">
        <div className="text-center mb-8">
          <h2 className="font-playfair text-2xl md:text-3xl font-bold mb-2">Рекомендуем также</h2>
          <p className="text-muted-foreground">Товары, которые могут вам понравиться</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Здесь можно добавить рекомендации из API */}
          <div className="text-center py-8">
            <p className="text-muted-foreground">Рекомендации будут добавлены позже</p>
          </div>
        </div>
      </div>
    </div>
  )
}
