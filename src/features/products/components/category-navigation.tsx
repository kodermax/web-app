"use client"

import Link from "next/link"
import { ChevronRight } from "lucide-react"
import { Collapsible, CollapsibleContent } from "@/components/ui/collapsible"
import { useState } from "react"
import type { CategoryTree } from "../types/catalog"

interface CategoryNavigationProps {
  categories: CategoryTree[]
  activeCategory?: string
  activeSubcategory?: string
  activeSubsubcategory?: string
  basePath?: string
}

export default function CategoryNavigation({
  categories,
  activeCategory,
  activeSubcategory,
  activeSubsubcategory,
  basePath = "/catalog",
}: CategoryNavigationProps) {
  const [openCategories, setOpenCategories] = useState<string[]>([activeCategory || ""])

  const toggleCategory = (categoryId: string) => {
    setOpenCategories((prev) =>
      prev.includes(categoryId) ? prev.filter((id) => id !== categoryId) : [...prev, categoryId],
    )
  }

  return (
    <nav className="space-y-2">
      <h3 className="font-semibold text-lg mb-4">Категории</h3>

      {categories.map((category) => (
        <div key={category.id}>
          <div className="flex items-center justify-between">
            <Link
              href={`${basePath}/${category.slug}`}
              className={`flex-1 py-2 px-3 text-sm hover:bg-gray-50 transition-colors ${
                activeCategory === category.slug ? "bg-gray-100 font-medium" : ""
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
                {category.children.map((subcategory) => (
                  <div key={subcategory.id}>
                    <Link
                      href={`${basePath}/${category.slug}/${subcategory.slug}`}
                      className={`block py-2 px-3 text-sm hover:bg-gray-50 transition-colors ${
                        activeSubcategory === subcategory.slug ? "bg-gray-100 font-medium" : ""
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span>{subcategory.name}</span>
                        {subcategory.productCount && (
                          <span className="text-xs text-muted-foreground">({subcategory.productCount})</span>
                        )}
                      </div>
                    </Link>

                    {subcategory.children &&
                      subcategory.children.length > 0 &&
                      activeSubcategory === subcategory.slug && (
                        <div className="ml-4 space-y-1">
                          {subcategory.children.map((subsubcategory) => (
                            <Link
                              key={subsubcategory.id}
                              href={`${basePath}/${category.slug}/${subcategory.slug}/${subsubcategory.slug}`}
                              className={`block py-1 px-3 text-sm hover:bg-gray-50 transition-colors ${
                                activeSubsubcategory === subsubcategory.slug ? "bg-gray-100 font-medium" : ""
                              }`}
                            >
                              <div className="flex items-center justify-between">
                                <span>{subsubcategory.name}</span>
                                {subsubcategory.productCount && (
                                  <span className="text-xs text-muted-foreground">({subsubcategory.productCount})</span>
                                )}
                              </div>
                            </Link>
                          ))}
                        </div>
                      )}
                  </div>
                ))}
              </CollapsibleContent>
            </Collapsible>
          )}
        </div>
      ))}
    </nav>
  )
}
