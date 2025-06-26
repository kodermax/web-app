"use client";

import { useTRPC } from "@/trpc/react";
import { useQuery } from "@tanstack/react-query";
import { AddToCartButton } from "@/features/cart/components";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Search, Filter } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/header";
import Footer from "@/components/footer";

export default function CatalogPage() {
  const trpc = useTRPC();

  // Получаем корневые категории
  const categoriesQueryOptions = trpc.categories.getRoot.queryOptions();
  const { data: categories, isLoading: categoriesLoading } = useQuery(categoriesQueryOptions);

  // Получаем избранные бренды
  const brandsQueryOptions = trpc.brands.getFeatured.queryOptions({ limit: 6 });
  const { data: brands, isLoading: brandsLoading } = useQuery(brandsQueryOptions);

  // Получаем баннеры для каталога
  const bannersQueryOptions = trpc.banners.getByPosition.queryOptions({
    position: "catalog",
    limit: 3,
  });
  const { data: banners, isLoading: bannersLoading } = useQuery(bannersQueryOptions);

  if (categoriesLoading || brandsLoading || bannersLoading) {
    return (
      <div className="min-h-screen">
        <Header />
        <main className="container mx-auto px-4 py-8">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mx-auto mb-4"></div>
            <p>Загрузка каталога...</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-8">
        {/* Заголовок и поиск */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-4">Каталог товаров</h1>
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Поиск товаров..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>
            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              Фильтры
            </Button>
          </div>
        </div>

        {/* Баннеры */}
        {banners && banners.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-4">Рекомендуем</h2>
            <div className="grid md:grid-cols-3 gap-4">
              {banners.map((banner) => (
                <div key={banner.id} className="relative h-48 bg-gray-100 rounded-lg overflow-hidden">
                  {banner.files?.[0]?.file?.url && (
                    <Image
                      src={banner.files[0].file.url}
                      alt={banner.title}
                      fill
                      className="object-cover"
                    />
                  )}
                  <div className="absolute inset-0 bg-black bg-opacity-30 flex items-end">
                    <div className="p-4 text-white">
                      <h3 className="font-semibold">{banner.title}</h3>
                      {banner.description && (
                        <p className="text-sm opacity-90">{banner.description}</p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Категории */}
        {categories && categories.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-4">Категории</h2>
            <div className="grid md:grid-cols-4 gap-4">
              {categories.map((category) => (
                <Link key={category.id} href={`/catalog/${category.slug}`}>
                  <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                    <CardContent className="p-4">
                      <div className="relative aspect-square bg-gray-100 rounded-lg overflow-hidden mb-3">
                        {category.imageUrl && (
                          <Image
                            src={category.imageUrl}
                            alt={category.name}
                            fill
                            className="object-cover"
                          />
                        )}
                      </div>
                      <h3 className="font-semibold">{category.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        {category.productsCount} товаров
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Бренды */}
        {brands && brands.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-4">Популярные бренды</h2>
            <div className="grid md:grid-cols-6 gap-4">
              {brands.map((brand: any) => (
                <Link key={brand.id} href={`/brands/${brand.slug}`}>
                  <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                    <CardContent className="p-4 text-center">
                      <div className="relative aspect-square bg-gray-100 rounded-lg overflow-hidden mb-3">
                        {brand.logo && (
                          <Image
                            src={brand.logo}
                            alt={brand.name}
                            fill
                            className="object-contain p-2"
                          />
                        )}
                      </div>
                      <h3 className="font-medium text-sm">{brand.name}</h3>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Пример товара с кнопкой добавления в корзину */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-4">Новинки</h2>
          <div className="grid md:grid-cols-4 gap-4">
            {/* Здесь можно добавить реальные товары из API */}
            <Card>
              <CardContent className="p-4">
                <div className="relative aspect-square bg-gray-100 rounded-lg overflow-hidden mb-3">
                  <Image
                    src="/placeholder.svg"
                    alt="Пример товара"
                    fill
                    className="object-cover"
                  />
                </div>
                <h3 className="font-semibold mb-2">Пример товара</h3>
                <p className="text-lg font-bold mb-3">15,000 ₽</p>
                <AddToCartButton
                  productId="example-product-id"
                  size="sm"
                  className="w-full"
                />
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
