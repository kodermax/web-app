"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@qco/ui/components/button";
import { Card, CardContent, CardHeader, CardTitle } from "@qco/ui/components/card";
import { Badge } from "@qco/ui/components/badge";
import { Heart, Trash2, ShoppingCart } from "lucide-react";
import { useFavorites } from "../hooks/use-favorites";

export function FavoritesList() {
    const { favorites, favoritesLoading, removeFromFavorites, isRemoving } = useFavorites();

    if (favoritesLoading) {
        return (
            <div className="space-y-6">
                <div>
                    <h2 className="text-2xl font-bold mb-2">Избранное</h2>
                    <p className="text-muted-foreground">Загрузка избранных товаров...</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[...Array(6)].map((_, index) => (
                        <Card key={index} className="animate-pulse">
                            <CardHeader className="p-0">
                                <div className="w-full h-48 bg-gray-200 rounded-t-lg" />
                            </CardHeader>
                            <CardContent className="p-4">
                                <div className="h-4 bg-gray-200 rounded mb-2" />
                                <div className="h-3 bg-gray-200 rounded mb-4" />
                                <div className="h-8 bg-gray-200 rounded" />
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        );
    }

    if (!favorites || favorites.length === 0) {
        return (
            <div className="space-y-6">
                <div>
                    <h2 className="text-2xl font-bold mb-2">Избранное</h2>
                    <p className="text-muted-foreground">Ваши избранные товары</p>
                </div>
                <Card>
                    <CardContent className="text-center py-12">
                        <Heart className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                        <h3 className="text-lg font-medium mb-2">Нет избранных товаров</h3>
                        <p className="text-gray-500 mb-4">
                            Добавьте товары в избранное для быстрого доступа
                        </p>
                        <Link href="/catalog">
                            <Button>
                                Перейти в каталог
                            </Button>
                        </Link>
                    </CardContent>
                </Card>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold mb-2">Избранное</h2>
                <p className="text-muted-foreground">
                    {favorites.length} товар{favorites.length === 1 ? '' : favorites.length < 5 ? 'а' : 'ов'} в избранном
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {favorites.map((favorite) => (
                    <Card key={favorite.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                        <CardHeader className="p-0">
                            <div className="relative w-full h-48">
                                <Image
                                    src={favorite.product?.images?.[0]?.url || "/placeholder.svg"}
                                    alt={favorite.product?.name || "Товар"}
                                    fill
                                    className="object-cover"
                                />
                                <Button
                                    size="sm"
                                    variant="destructive"
                                    className="absolute top-2 right-2 h-8 w-8 p-0"
                                    onClick={() => removeFromFavorites({ productId: favorite.productId })}
                                    disabled={isRemoving}
                                >
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                            </div>
                        </CardHeader>
                        <CardContent className="p-4">
                            <div className="flex items-start justify-between mb-2">
                                <Link href={`/products/${favorite.product?.slug}`} className="flex-1">
                                    <h3 className="font-semibold text-lg line-clamp-2 hover:underline">
                                        {favorite.product?.name}
                                    </h3>
                                </Link>
                            </div>

                            {favorite.product?.brand && (
                                <p className="text-sm text-muted-foreground mb-2">
                                    {favorite.product.brand.name}
                                </p>
                            )}

                            <div className="flex items-center justify-between mb-3">
                                <Badge variant="secondary" className="text-sm">
                                    {favorite.product?.price?.toLocaleString("ru-RU")} ₽
                                </Badge>
                                <span className="text-xs text-muted-foreground">
                                    Добавлено {new Date(favorite.createdAt).toLocaleDateString("ru-RU")}
                                </span>
                            </div>

                            <div className="flex gap-2">
                                <Button size="sm" className="flex-1">
                                    <ShoppingCart className="h-4 w-4 mr-2" />
                                    В корзину
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
} 
