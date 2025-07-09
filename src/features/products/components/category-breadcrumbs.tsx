"use client"

import { useCategoryData } from "../hooks/use-category-data"
import Breadcrumbs from "@/components/breadcrumbs"

interface CategoryBreadcrumbsProps {
    categorySlug: string
    subcategorySlug?: string
}

export function CategoryBreadcrumbs({ categorySlug, subcategorySlug }: CategoryBreadcrumbsProps) {
    const { categoryData, isLoading } = useCategoryData(categorySlug)

    if (isLoading || !categoryData) {
        const breadcrumbItems = [
            { label: "Главная", href: "/" },
            { label: "Каталог", href: "/catalog" },
            { label: "Загрузка...", href: `/catalog/${categorySlug}` },
            ...(subcategorySlug ? [{ label: "Загрузка...", href: `/catalog/${categorySlug}-${subcategorySlug}` }] : []),
        ]
        return <Breadcrumbs items={breadcrumbItems} />
    }

    const breadcrumbItems = [
        { label: "Главная", href: "/" },
        { label: "Каталог", href: "/catalog" },
        { label: categoryData.name, href: `/catalog/${categorySlug}` },
        ...(subcategorySlug ? [{ label: subcategorySlug, href: `/catalog/${categorySlug}-${subcategorySlug}` }] : []),
    ]

    return <Breadcrumbs items={breadcrumbItems} />
} 
