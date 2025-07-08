"use client"

import Link from "next/link";
import { useCategoriesWithProducts } from "../hooks/use-categories-with-products";
import { useCategoryChildren } from "../hooks/use-category-children";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { useState } from "react";

interface CategoryFilterProps {
    activeCategory?: string;
    activeSubcategory?: string;
    activeSubsubcategory?: string;
}

export function CategoryFilter({
    activeCategory,
    activeSubcategory,
    activeSubsubcategory,
}: CategoryFilterProps) {
    const { data: categories, isLoading } = useCategoriesWithProducts();
    const [isOpen, setIsOpen] = useState(true);

    // Получаем дочерние категории для активной категории
    const { data: childCategories, isLoading: isChildrenLoading } = useCategoryChildren(
        activeCategory || ""
    );

    if (isLoading) {
        return (
            <div className="space-y-4">
                <div className="h-6 bg-gray-200 rounded animate-pulse" />
                <div className="space-y-2">
                    {Array.from({ length: 5 }).map((_, i) => (
                        <div key={i} className="h-4 bg-gray-200 rounded animate-pulse" />
                    ))}
                </div>
            </div>
        );
    }

    if (!categories || categories.length === 0) {
        return (
            <div className="space-y-4">
                <h3 className="font-semibold text-sm">Категории</h3>
                <p className="text-sm text-muted-foreground">Категории не найдены</p>
            </div>
        );
    }

    // Фильтруем только корневые категории для отображения
    const rootCategories = categories.filter(cat => !cat.parentId);

    return (
        <div className="space-y-4">
            <Collapsible open={isOpen} onOpenChange={setIsOpen}>
                <CollapsibleTrigger asChild>
                    <Button variant="ghost" className="w-full justify-between p-0 h-auto font-semibold">
                        <span>Категории</span>
                        <ChevronRight className={`h-4 w-4 transition-transform ${isOpen ? "rotate-90" : ""}`} />
                    </Button>
                </CollapsibleTrigger>
                <CollapsibleContent className="space-y-2 pt-2">
                    {rootCategories.map((category) => (
                        <div key={category.id} className="space-y-1">
                            <Link
                                href={`/catalog/${category.slug}`}
                                className={`flex items-center justify-between px-2 py-1 rounded text-sm transition-colors ${activeCategory === category.slug
                                    ? "bg-primary text-primary-foreground"
                                    : "hover:bg-muted"
                                    }`}
                            >
                                <span>{category.name}</span>
                                <Badge variant="secondary" className="text-xs">
                                    {category.productsCount || 0}
                                </Badge>
                            </Link>

                            {/* Показываем подкатегории только для активной категории */}
                            {activeCategory === category.slug && childCategories && childCategories.length > 0 && (
                                <div className="ml-4 space-y-1">
                                    {isChildrenLoading ? (
                                        // Показываем скелетон во время загрузки дочерних категорий
                                        Array.from({ length: 3 }).map((_, i) => (
                                            <div key={i} className="h-4 bg-gray-200 rounded animate-pulse" />
                                        ))
                                    ) : (
                                        childCategories.map((childCategory) => {
                                            // Генерируем ссылку в формате /catalog/[parent-slug]-[child-slug]
                                            const childUrl = `/catalog/${category.slug}-${childCategory.slug}`;

                                            // Проверяем, является ли эта подкатегория активной
                                            const isActiveSubcategory = activeSubcategory === childCategory.slug;

                                            return (
                                                <Link
                                                    key={childCategory.id}
                                                    href={childUrl}
                                                    className={`flex items-center justify-between px-2 py-1 rounded text-sm transition-colors ${isActiveSubcategory
                                                        ? "bg-primary/20 text-primary"
                                                        : "hover:bg-muted"
                                                        }`}
                                                >
                                                    <span>{childCategory.name}</span>
                                                    <Badge variant="secondary" className="text-xs">
                                                        {childCategory.productsCount || 0}
                                                    </Badge>
                                                </Link>
                                            );
                                        })
                                    )}
                                </div>
                            )}
                        </div>
                    ))}
                </CollapsibleContent>
            </Collapsible>
        </div>
    );
} 