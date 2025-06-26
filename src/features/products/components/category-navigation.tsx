"use client"

import Link from "next/link"
import { ChevronRight } from "lucide-react"
import { Collapsible, CollapsibleContent } from "@/components/ui/collapsible"
import { useState } from "react"
import { useTRPC } from "@/trpc/react"
import { useQuery } from "@tanstack/react-query"
import type { RouterOutputs } from "@qco/web-api"

type CategoryData = RouterOutputs["categories"]["getBySlug"]
type AllCategoriesData = RouterOutputs["categories"]["getAll"]

interface CategoryNavigationProps {
  categoryData?: CategoryData
  activeCategory?: string
  activeSubcategory?: string
  activeSubsubcategory?: string
  basePath?: string
}

export default function CategoryNavigation({
  categoryData,
  activeCategory,
  activeSubcategory,
  activeSubsubcategory,
  basePath = "/catalog",
}: CategoryNavigationProps) {
  const trpc = useTRPC()
  const [openCategories, setOpenCategories] = useState<string[]>([activeCategory || ""])

  // Получаем все категории для навигации
  const allCategoriesQueryOptions = trpc.categories.getAll.queryOptions()
  const { data: allCategories, isLoading } = useQuery({
    ...allCategoriesQueryOptions,
    staleTime: 1000 * 60 * 5, // 5 минут
  })

  const toggleCategory = (categoryId: string) => {
    setOpenCategories((prev) =>
      prev.includes(categoryId) ? prev.filter((id) => id !== categoryId) : [...prev, categoryId],
    )
  }

  if (isLoading) {
    return (
      <nav className="space-y-2">
        <h3 className="font-semibold text-lg mb-4">Категории</h3>
        <div className="space-y-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-8 bg-gray-200 animate-pulse rounded" />
          ))}
        </div>
      </nav>
    )
  }

  if (!allCategories || allCategories.length === 0) {
    return (
      <nav className="space-y-2">
        <h3 className="font-semibold text-lg mb-4">Категории</h3>
        <p className="text-sm text-muted-foreground">Категории не найдены</p>
      </nav>
    )
  }

  return (
    <nav className="space-y-2">
      <h3 className="font-semibold text-lg mb-4">Категории</h3>

      {allCategories.map((category) => (
        <div key={category.id}>
          <div className="flex items-center justify-between">
            <Link
              href={`${basePath}/${category.slug}`}
              className={`flex-1 py-2 px-3 text-sm hover:bg-gray-50 transition-colors ${activeCategory === category.slug ? "bg-gray-100 font-medium" : ""
                }`}
            >
              <div className="flex items-center justify-between">
                <span>{category.name}</span>
                {category.productCount && (
                  <span className="text-xs text-muted-foreground">({category.productCount})</span>
                )}
              </div>
            </Link>

            {category.children && category.children.length > 0 && (
              <button onClick={() => toggleCategory(category.id)} className="p-2 hover:bg-gray-50">
                <ChevronRight
                  className={`h-4 w-4 transition-transform ${openCategories.includes(category.id) ? "rotate-90" : ""}`}
                />
              </button>
            )}
          </div>

          {category.children && category.children.length > 0 && (
            <Collapsible open={openCategories.includes(category.id)}>
              <CollapsibleContent className="ml-4 space-y-1">
                {category.children.map((childId) => {
                  const childCategory = allCategories.find(cat => cat.id === childId)
                  if (!childCategory) return null

                  return (
                    <div key={childCategory.id}>
                      <Link
                        href={`${basePath}/${category.slug}/${childCategory.slug}`}
                        className={`block py-2 px-3 text-sm hover:bg-gray-50 transition-colors ${activeSubcategory === childCategory.slug ? "bg-gray-100 font-medium" : ""
                          }`}
                      >
                        <div className="flex items-center justify-between">
                          <span>{childCategory.name}</span>
                          {childCategory.productCount && (
                            <span className="text-xs text-muted-foreground">({childCategory.productCount})</span>
                          )}
                        </div>
                      </Link>

                      {childCategory.children && childCategory.children.length > 0 && activeSubcategory === childCategory.slug && (
                        <div className="ml-4 space-y-1">
                          {childCategory.children.map((grandChildId) => {
                            const grandChildCategory = allCategories.find(cat => cat.id === grandChildId)
                            if (!grandChildCategory) return null

                            return (
                              <Link
                                key={grandChildCategory.id}
                                href={`${basePath}/${category.slug}/${childCategory.slug}/${grandChildCategory.slug}`}
                                className={`block py-1 px-3 text-sm hover:bg-gray-50 transition-colors ${activeSubsubcategory === grandChildCategory.slug ? "bg-gray-100 font-medium" : ""
                                  }`}
                              >
                                <div className="flex items-center justify-between">
                                  <span>{grandChildCategory.name}</span>
                                  {grandChildCategory.productCount && (
                                    <span className="text-xs text-muted-foreground">({grandChildCategory.productCount})</span>
                                  )}
                                </div>
                              </Link>
                            )
                          })}
                        </div>
                      )}
                    </div>
                  )
                })}
              </CollapsibleContent>
            </Collapsible>
          )}
        </div>
      ))}
    </nav>
  )
}
