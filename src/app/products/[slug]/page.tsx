"use client";

import { useTRPC } from "@/trpc/react";
import { useQuery } from "@tanstack/react-query";
import { AddToCartButton } from "@/features/cart/components";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/header";
import Footer from "@/components/footer";
import ProductRecommendations from "@/features/products/components/product-recommendations";
import Breadcrumbs from "@/components/breadcrumbs";

interface ProductPageProps {
  params: {
    slug: string;
  };
}

export default function ProductPage({ params }: ProductPageProps) {
  const trpc = useTRPC();

  const productQueryOptions = trpc.products.getBySlug.queryOptions({
    slug: params.slug,
  });

  const { data: product, isLoading, error } = useQuery(productQueryOptions);

  if (isLoading) {
    return (
      <div className="min-h-screen">
        <Header />
        <main className="container mx-auto px-4 py-8">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mx-auto mb-4"></div>
            <p>Загрузка товара...</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen">
        <Header />
        <main className="container mx-auto px-4 py-8">
          <div className="text-center">
            <p className="text-red-500 mb-4">Ошибка загрузки товара</p>
            <Button asChild>
              <Link href="/catalog">Вернуться к каталогу</Link>
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const breadcrumbItems = [
    { label: "Главная", href: "/" },
    { label: "Продукты", href: "/catalog" },
    { label: product.name, href: "#" },
  ];

  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <Breadcrumbs items={breadcrumbItems} />

        <div className="mb-6">
          <Button variant="ghost" asChild>
            <Link href="/catalog">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Назад к каталогу
            </Link>
          </Button>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Изображение товара */}
          <div className="relative aspect-square bg-gray-100 rounded-lg overflow-hidden">
            {product.image && (
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover"
              />
            )}
          </div>

          {/* Информация о товаре */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
              {product.brand && (
                <p className="text-muted-foreground mb-4">Бренд: {product.brand}</p>
              )}
            </div>

            <div className="space-y-2">
              <p className="text-2xl font-bold">
                {product.salePrice || product.basePrice} ₽
              </p>
              {product.salePrice && product.basePrice && (
                <p className="text-muted-foreground line-through">
                  {product.basePrice} ₽
                </p>
              )}
            </div>

            {product.description && (
              <div>
                <h3 className="font-semibold mb-2">Описание</h3>
                <p className="text-muted-foreground">{product.description}</p>
              </div>
            )}

            {/* Варианты товара */}
            {product.variants && product.variants.length > 0 && (
              <div>
                <h3 className="font-semibold mb-2">Варианты</h3>
                <div className="space-y-2">
                  {product.variants.map((variant) => (
                    <Card key={variant.id}>
                      <CardContent className="p-4">
                        <div className="flex justify-between items-center">
                          <div>
                            <p className="font-medium">{variant.name}</p>
                            <p className="text-sm text-muted-foreground">
                              {variant.price} ₽
                            </p>
                          </div>
                          <AddToCartButton
                            productId={product.id}
                            variantId={variant.id}
                            size="sm"
                          />
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {/* Добавление в корзину */}
            {(!product.variants || product.variants.length === 0) && (
              <div>
                <AddToCartButton
                  productId={product.id}
                  size="lg"
                  className="w-full"
                />
              </div>
            )}
          </div>
        </div>

        <ProductRecommendations currentProductId={product.id} />
      </main>
      <Footer />
    </div>
  );
}
