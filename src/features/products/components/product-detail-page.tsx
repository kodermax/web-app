"use client";

import { useProductBySlug } from "../hooks/use-product-by-slug";
import { useProductCategoryHierarchy } from "../hooks/use-product-category-hierarchy";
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
    const { categoryHierarchy, isLoading: isHierarchyLoading } = useProductCategoryHierarchy(slug);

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
        ];

        // Добавляем иерархию категорий, если она есть
        if (categoryHierarchy && categoryHierarchy.length > 0) {
            // Строим путь для каждой категории в иерархии
            let currentPath = "/catalog";

            categoryHierarchy.forEach((category, index) => {
                if (index === 0) {
                    // Первая категория (корневая)
                    currentPath = `/catalog/${category.slug}`;
                } else {
                    // Подкатегории
                    currentPath += `/${category.slug}`;
                }

                items.push({
                    label: category.name,
                    href: currentPath
                });
            });
        } else {
            // Если иерархия не загружена, показываем общую категорию
            items.push({ label: "Каталог", href: "/catalog" });
        }

        // Добавляем название продукта как последний элемент
        items.push({ label: product.name, href: `/products/${slug}` });

        return items;
    };

    // Создаем базовые хлебные крошки для состояния загрузки
    const getLoadingBreadcrumbItems = () => [
        { label: "Главная", href: "/" },
        { label: "Каталог", href: "/catalog" },
        { label: "Загрузка...", href: `/products/${slug}` },
    ];

    if (isLoading || isHierarchyLoading) {
        return (
            <div className="container mx-auto px-3 sm:px-4 py-4 sm:py-8">
                <Breadcrumbs items={getLoadingBreadcrumbItems()} />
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
                <Breadcrumbs items={getLoadingBreadcrumbItems()} />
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
                <Breadcrumbs items={getLoadingBreadcrumbItems()} />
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
