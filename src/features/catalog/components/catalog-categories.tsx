"use client"

import Link from "next/link";
import Image from "next/image";
import { Card, CardContent } from "@qco/ui/components/card";
import { useCategoriesWithProducts } from "../hooks/use-categories-with-products";
import { Skeleton } from "@qco/ui/components/skeleton";

export function CatalogCategories() {
    const { data: categories, isLoading } = useCategoriesWithProducts();

    if (isLoading) {
        return (
            <div className="mb-8">
                <h2 className="text-xl font-semibold mb-4">Категории</h2>
                <div className="grid md:grid-cols-4 gap-4">
                    {Array.from({ length: 4 }).map((_, i) => (
                        <Card key={i} className="hover:shadow-lg transition-shadow cursor-pointer">
                            <CardContent className="p-4">
                                <Skeleton className="relative aspect-square bg-gray-100 rounded-lg mb-3" />
                                <Skeleton className="h-5 w-3/4 mb-2" />
                                <Skeleton className="h-4 w-1/2" />
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        );
    }

    if (!categories || categories.length === 0) {
        return null;
    }

    return (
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
                                    {category.productsCount || 0} товаров
                                </p>
                            </CardContent>
                        </Card>
                    </Link>
                ))}
            </div>
        </div>
    );
} 
