"use client";

import { useProductBySlug } from "../hooks/use-product-by-slug";
import ProductDetail from "./product-detail";
import { Skeleton } from "@qco/ui/components/skeleton";
import { Alert, AlertDescription } from "@qco/ui/components/alert";
import { AlertCircle } from "lucide-react";
import Breadcrumbs from "@/components/breadcrumbs";

interface ProductDetailPageProps {
    slug: string;
}

export default function ProductDetailPage({ slug }: ProductDetailPageProps) {
    const { product, isLoading, error } = useProductBySlug(slug);

    // Создаем хлебную крошку для продукта
    const getBreadcrumbItems = () => {
        if (!product) {
            return [
                { label: "Главная", href: "/" },
                { label: "Каталог", href: "/catalog" },
                { label: "Загрузка...", href: `/products/${slug}` },
            ];
        }

        const items = [
            { label: "Главная", href: "/" },
            { label: "Каталог", href: "/catalog" },
        ];

        // Добавляем категорию, если она есть
        if (product.category) {
            items.push({ label: product.category, href: `/catalog/${product.category.toLowerCase()}` });
        }

        // Добавляем бренд, если он есть
        if (product.brand) {
            items.push({ label: product.brand, href: `/brands/${product.brand.toLowerCase()}` });
        }

        // Добавляем название продукта как последний элемент
        items.push({ label: product.name, href: `/products/${slug}` });

        return items;
    };

    if (isLoading) {
        return (
            <div className="container mx-auto px-3 sm:px-4 py-4 sm:py-8">
                <Breadcrumbs items={getBreadcrumbItems()} />
                <div className="grid lg:grid-cols-2 gap-6 sm:gap-12">
                    <div>
                        <Skeleton className="w-full h-80 sm:h-96 rounded-lg" />
                    </div>
                    <div className="space-y-4 sm:space-y-6">
                        <Skeleton className="h-6 sm:h-8 w-3/4" />
                        <Skeleton className="h-4 sm:h-6 w-1/2" />
                        <Skeleton className="h-8 sm:h-12 w-1/3" />
                        <div className="space-y-3 sm:space-y-4">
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
            <div className="container mx-auto px-3 sm:px-4 py-4 sm:py-8">
                <Breadcrumbs items={getBreadcrumbItems()} />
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
            <div className="container mx-auto px-3 sm:px-4 py-4 sm:py-8">
                <Breadcrumbs items={getBreadcrumbItems()} />
                <Alert>
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>
                        Продукт не найден
                    </AlertDescription>
                </Alert>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-3 sm:px-4 py-4 sm:py-8">
            <Breadcrumbs items={getBreadcrumbItems()} />
            <ProductDetail product={product} />
        </div>
    );
} 
