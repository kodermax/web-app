"use client";

import { Button } from "@qco/ui/components/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@qco/ui/components/card";
import { Input } from "@qco/ui/components/input";
import { Separator } from "@qco/ui/components/separator";
import { ArrowRight, Heart, Minus, Plus, ShoppingBag, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/features/cart/hooks/use-cart";
import { useFavorites } from "@/features/favorites/hooks/use-favorites";
import { formatPrice } from "../utils/price-formatting";
import { CartItemOptions } from "./cart-item-options";
import { CartItemPrice } from "./cart-item-price";
import { CartItemVariantInfo } from "./cart-item-variant-info";
import { Skeleton } from "@qco/ui/components/skeleton";

export default function CartPage() {
  const [promoCode, setPromoCode] = useState("");
  const { isFavorite, toggleFavorite } = useFavorites();

  // Используем хук корзины с tRPC API
  const {
    cart,
    isLoading,
    error,
    subtotal,
    shipping,
    total,
    itemCount,
    updateQuantity,
    removeFromCart,
    isUpdatingItem,
    isRemovingItem,
  } = useCart();

  // Показываем состояние загрузки
  if (isLoading) {
    return (
      <div className="space-y-8">
        {/* Заголовок */}
        <div>
          <h1 className="font-playfair text-3xl md:text-4xl font-bold mb-2">
            Корзина
          </h1>
          <p className="text-muted-foreground">Загрузка корзины...</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Скелетон товаров корзины */}
          <div className="lg:col-span-2 space-y-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <Card key={i}>
                <CardContent className="p-6">
                  <div className="flex gap-4">
                    <Skeleton className="w-24 h-32 rounded-lg" />
                    <div className="flex-1 space-y-3">
                      <Skeleton className="h-5 w-3/4" />
                      <Skeleton className="h-4 w-1/2" />
                      <div className="flex gap-2">
                        <Skeleton className="h-8 w-8 rounded" />
                        <Skeleton className="h-8 w-12" />
                        <Skeleton className="h-8 w-8 rounded" />
                      </div>
                    </div>
                    <div className="text-right space-y-2">
                      <Skeleton className="h-5 w-20" />
                      <Skeleton className="h-4 w-16" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Скелетон итогов */}
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Итого</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <Skeleton className="h-4 w-20" />
                  <Skeleton className="h-4 w-16" />
                </div>
                <div className="flex justify-between">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-4 w-16" />
                </div>
                <Separator />
                <div className="flex justify-between">
                  <Skeleton className="h-5 w-16" />
                  <Skeleton className="h-5 w-20" />
                </div>
                <Skeleton className="h-10 w-full" />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  // Показываем ошибку
  if (error) {
    return (
      <div className="text-center py-16">
        <p className="text-red-500 mb-4">
          Ошибка загрузки корзины: {error.message}
        </p>
        <Button asChild>
          <Link href="/catalog">Перейти к покупкам</Link>
        </Button>
      </div>
    );
  }

  // Показываем пустую корзину
  if (!cart || cart.items.length === 0) {
    return (
      <div className="text-center py-16">
        <ShoppingBag className="h-16 w-16 mx-auto text-gray-400 mb-6" />
        <h1 className="font-playfair text-3xl font-bold mb-4">
          Ваша корзина пуста
        </h1>
        <p className="text-muted-foreground mb-8">
          Добавьте товары в корзину, чтобы продолжить покупки
        </p>
        <Button asChild size="lg">
          <Link href="/catalog">Перейти к покупкам</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-playfair text-3xl md:text-4xl font-bold mb-2">
          Корзина
        </h1>
        <p className="text-muted-foreground">{itemCount} товар(ов) в корзине</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {cart.items.map((item) => (
            <Card key={item.id}>
              <CardContent className="p-6">
                <div className="flex gap-4">
                  <div className="relative w-24 h-32 bg-gray-100 rounded-lg overflow-hidden">
                    <Image
                      src={item.product?.mainImage || "/placeholder.svg"}
                      alt={item.product?.name || "Product"}
                      fill
                      className="object-cover"
                    />
                  </div>

                  <div className="flex-1 space-y-2">
                    <div className="flex justify-between">
                      <div>
                        <Link
                          href={`/products/${item.product?.slug}`}
                          className="font-medium hover:underline"
                        >
                          {item.product?.name}
                        </Link>
                        <p className="text-sm text-muted-foreground">
                          {item.product?.brand?.name}
                        </p>
                        <CartItemVariantInfo variant={item.variant} />
                      </div>
                      <div className="flex gap-2">
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => toggleFavorite(item.productId)}
                          className="text-gray-400 hover:text-red-500"
                        >
                          <Heart
                            className={`h-4 w-4 ${isFavorite(item.productId) ? "fill-red-500 text-red-500" : ""}`}
                          />
                        </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => removeFromCart(item.id)}
                          disabled={isRemovingItem}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    <CartItemOptions
                      options={item.options}
                      variant={item.variant}
                      attributes={item.attributes}
                    />

                    <div className="flex items-center justify-between">
                      <div className="flex items-center border rounded-lg">
                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-8 w-8"
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                          disabled={isUpdatingItem}
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        <span className="px-3 py-1 text-sm">
                          {item.quantity}
                        </span>
                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-8 w-8"
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                          disabled={isUpdatingItem}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>

                      <CartItemPrice
                        price={item.price}
                        quantity={item.quantity}
                        variant={item.variant}
                        product={item.product}
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <Card className="sticky top-8">
            <CardHeader>
              <CardTitle>Итого по заказу</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span>Товары ({itemCount})</span>
                <span>{formatPrice(subtotal)}</span>
              </div>

              <p className="text-sm text-muted-foreground">
                Без учета возможной стоимости доставки
              </p>

              <Separator />

              <div className="space-y-3">
                <div className="flex gap-2">
                  <Input
                    placeholder="Промокод"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                  />
                  <Button variant="outline">Применить</Button>
                </div>
              </div>

              <Separator />

              <div className="flex justify-between font-semibold text-lg">
                <span>К оплате</span>
                <span>{formatPrice(total)}</span>
              </div>

              <Button asChild size="lg" className="w-full">
                <Link href="/checkout">
                  Оформить заказ
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
