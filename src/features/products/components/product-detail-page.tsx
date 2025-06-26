"use client";

import { useProductBySlug } from "../hooks/use-product-by-slug";
import ProductDetail from "./product-detail";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";

interface ProductDetailPageProps {
    slug: string;
}

export default function ProductDetailPage({ slug }: ProductDetailPageProps) {
    const { product, isLoading, error } = useProductBySlug(slug);

    if (isLoading) {
        return (
            <div className="container mx-auto px-4 py-8">
                <div className="grid lg:grid-cols-2 gap-12">
                    <div>
                        <Skeleton className="w-full h-96 rounded-lg" />
                    </div>
                    <div className="space-y-6">
                        <Skeleton className="h-8 w-3/4" />
                        <Skeleton className="h-6 w-1/2" />
                        <Skeleton className="h-12 w-1/3" />
                        <div className="space-y-4">
                            <Skeleton className="h-10 w-full" />
                            <Skeleton className="h-10 w-full" />
                            <Skeleton className="h-10 w-full" />
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="container mx-auto px-4 py-8">
                <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>
                        {error.message || "Произошла ошибка при загрузке продукта"}
                    </AlertDescription>
                </Alert>
            </div>
        );
    }

    if (!product) {
        return (
            <div className="container mx-auto px-4 py-8">
                <Alert>
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>
                        Продукт не найден
                    </AlertDescription>
                </Alert>
            </div>
        );
    }

    // Преобразуем данные из API в формат, ожидаемый компонентом ProductDetail
    const transformedProduct = {
        id: product.id,
        name: product.name,
        brand: product.brand || "",
        basePrice: product.basePrice || 0,
        salePrice: product.salePrice || undefined,
        description: product.description || "",
        details: [
            // Добавляем базовую информацию о продукте
            `Категория: ${product.category || "Не указана"}`,
            `Бренд: ${product.brand || "Не указан"}`,
        ].filter(Boolean) as string[],
        sizes: [], // TODO: Добавить размеры из вариантов
        colors: [], // TODO: Добавить цвета из вариантов
        images: product.images || [],
        category: product.category || "",
        subcategory: "",
        inStock: product.inStock,
        rating: 0, // TODO: Добавить рейтинг
        reviewCount: 0, // TODO: Добавить количество отзывов
        isNew: false, // TODO: Добавить логику определения новинки
        onSale: product.salePrice ? product.salePrice < product.basePrice : false,
    };

    return (
        <div className="container mx-auto px-4 py-8">
            <ProductDetail product={transformedProduct} />
        </div>
    );
} 