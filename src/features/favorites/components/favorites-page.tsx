"use client";

import { Button } from "@qco/ui/components/button";
import { Card, CardContent } from "@qco/ui/components/card";
import { Grid, Heart, List, LogIn, ShoppingBag, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useFavorites } from "@/features/favorites/hooks/use-favorites";
import ProductCard from "@/features/products/components/product-card";
import { CatalogSkeleton } from "@/features/catalog/components/catalog-skeleton";

export default function FavoritesPage() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const {
    favorites,
    isLoading,
    error,
    removeFromFavorites,
    clearFavorites,
    isLocal,
    syncGuestFavorites,
    isSyncing,
  } = useFavorites();

  const removeFavorite = (productId: string) => {
    removeFromFavorites(productId);
  };

  const clearAllFavorites = () => {
    clearFavorites();
  };

  if (isLoading) {
    return (
      <div className="space-y-6 sm:space-y-8">
        {/* Заголовок */}
        <div className="space-y-2 sm:space-y-3">
          <h1 className="font-playfair text-2xl sm:text-3xl md:text-4xl font-bold">
            Избранное
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground">
            Загрузка избранного...
          </p>
        </div>

        {/* Скелетон продуктов */}
        <CatalogSkeleton count={6} showTitle={false} />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-8 sm:py-16">
        <Heart className="h-12 w-12 sm:h-16 sm:w-16 mx-auto text-gray-400 mb-4 sm:mb-6" />
        <h1 className="font-playfair text-2xl sm:text-3xl font-bold mb-3 sm:mb-4">
          Ошибка загрузки
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground mb-6 sm:mb-8 px-4">
          Не удалось загрузить список избранного
        </p>
        <Button onClick={() => window.location.reload()} size="lg">
          Попробовать снова
        </Button>
      </div>
    );
  }

  if (favorites.length === 0) {
    return (
      <div className="text-center py-8 sm:py-16">
        <Heart className="h-12 w-12 sm:h-16 sm:w-16 mx-auto text-gray-400 mb-4 sm:mb-6" />
        <h1 className="font-playfair text-2xl sm:text-3xl font-bold mb-3 sm:mb-4">
          Ваш список избранного пуст
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground mb-6 sm:mb-8 px-4">
          Добавляйте товары в избранное, чтобы не потерять понравившиеся вещи
        </p>
        <Button asChild size="lg">
          <a href="/catalog">Перейти к покупкам</a>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-0">
        <div className="space-y-2 sm:space-y-3">
          <h1 className="font-playfair text-2xl sm:text-3xl md:text-4xl font-bold">
            Избранное
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground">
            {favorites.length} товар(ов) в избранном
          </p>

          {/* Показываем предупреждение для гостей */}
          {isLocal && (
            <div className="mt-3 sm:mt-4 p-3 sm:p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-start gap-2 sm:gap-3">
                <LogIn className="h-4 w-4 sm:h-5 sm:w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm text-blue-800 font-medium">
                    Вы используете гостевой режим
                  </p>
                  <p className="text-xs sm:text-sm text-blue-700 mt-1">
                    Войдите в аккаунт, чтобы синхронизировать избранное между
                    устройствами и сохранить его навсегда
                  </p>
                  <Button asChild size="sm" className="mt-2">
                    <Link href="/auth/login">Войти в аккаунт</Link>
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 sm:gap-4">
          {/* View Mode - скрываем на мобильных */}
          <div className="hidden md:flex border rounded-lg">
            <Button
              variant={viewMode === "grid" ? "default" : "ghost"}
              size="sm"
              onClick={() => setViewMode("grid")}
            >
              <Grid className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === "list" ? "default" : "ghost"}
              size="sm"
              onClick={() => setViewMode("list")}
            >
              <List className="h-4 w-4" />
            </Button>
          </div>

          <Button
            variant="outline"
            size="sm"
            className="sm:text-sm"
            onClick={clearAllFavorites}
          >
            Очистить все
          </Button>
        </div>
      </div>

      {/* Grid View */}
      {viewMode === "grid" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
          {favorites.map((favorite) => (
            <div key={favorite.productId} className="relative group">
              <ProductCard
                product={{
                  id: favorite.productId,
                  name: favorite.product?.name || "Товар",
                  slug: favorite.product?.slug || favorite.productId,
                  description: "",
                  basePrice: favorite.product?.basePrice || 0,
                  salePrice: favorite.product?.salePrice || null,
                  onSale: !!favorite.product?.salePrice,
                  image: favorite.product?.images?.[0] || "/placeholder.svg",
                  images: favorite.product?.images || [],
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
                className="absolute top-2 right-2 sm:top-3 sm:right-3 opacity-0 group-hover:opacity-100 transition-opacity bg-red-100 text-red-600 hover:bg-red-200 h-7 w-7 sm:h-8 sm:w-8"
                onClick={() => removeFavorite(favorite.productId)}
              >
                <Heart className="h-3 w-3 sm:h-4 sm:w-4 fill-current" />
              </Button>
            </div>
          ))}
        </div>
      )}

      {/* List View */}
      {viewMode === "list" && (
        <div className="space-y-3 sm:space-y-4">
          {favorites.map((favorite) => (
            <Card key={favorite.productId}>
              <CardContent className="p-4 sm:p-6">
                <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
                  <div className="relative w-full sm:w-32 h-48 sm:h-40 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                    <img
                      src={favorite.product?.images?.[0] || "/placeholder.svg"}
                      alt={favorite.product?.name || "Товар"}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 space-y-3 sm:space-y-4">
                    <div>
                      <h3 className="font-medium text-base sm:text-lg">
                        {favorite.product?.name || "Товар"}
                      </h3>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-lg sm:text-xl">
                        {favorite.product?.salePrice || favorite.product?.basePrice
                          ? (favorite.product?.salePrice || favorite.product?.basePrice || 0).toLocaleString("ru-RU")
                          : "0"}{" "}
                        ₽
                      </span>
                    </div>

                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3">
                      <Button size="sm" className="flex-1 sm:flex-none">
                        <ShoppingBag className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                        <span className="text-xs sm:text-sm">В корзину</span>
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        asChild
                        className="flex-1 sm:flex-none"
                      >
                        <a href={`/products/${favorite.product?.slug || favorite.productId}`}>
                          <span className="text-xs sm:text-sm">Подробнее</span>
                        </a>
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => removeFavorite(favorite.productId)}
                        className="flex-1 sm:flex-none"
                      >
                        <X className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                        <span className="text-xs sm:text-sm">Удалить</span>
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
  );
}
