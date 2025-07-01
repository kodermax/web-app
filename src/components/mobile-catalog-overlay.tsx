"use client"
import Link from "next/link"
import { X, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCategories } from "@/hooks/use-categories"
import { Skeleton } from "@/components/ui/skeleton"
import type { Category } from "@qco/web-validators"

interface MobileCatalogOverlayProps {
  isOpen: boolean
  onClose: () => void
}

export default function MobileCatalogOverlay({ isOpen, onClose }: MobileCatalogOverlayProps) {
  const { categories, isLoading, error } = useCategories()

  if (!isOpen) return null

  if (isLoading) {
    return (
      <div className="fixed inset-0 z-50 bg-white md:hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <h1 className="text-lg font-semibold">Каталог</h1>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* Loading Content */}
        <div className="flex-1 overflow-y-auto">
          {["category-1", "category-2", "category-3"].map((categoryKey) => (
            <div key={categoryKey} className="border-b border-gray-100 last:border-0">
              <div className="p-4 bg-gray-50">
                <Skeleton className="h-5 w-24" />
              </div>
              <div className="divide-y divide-gray-100">
                {["item-1", "item-2", "item-3", "item-4"].map((itemKey) => (
                  <div key={`${categoryKey}-${itemKey}`} className="flex items-center justify-between p-4">
                    <Skeleton className="h-4 w-32" />
                    <ChevronRight className="h-4 w-4 text-gray-400" />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="fixed inset-0 z-50 bg-white md:hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <h1 className="text-lg font-semibold">Каталог</h1>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* Error Content */}
        <div className="flex-1 flex items-center justify-center p-4">
          <div className="text-center">
            <p className="text-gray-500 mb-2">Ошибка загрузки каталога</p>
            <Button variant="outline" onClick={() => window.location.reload()}>
              Попробовать снова
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 z-50 bg-white md:hidden">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b">
        <h1 className="text-lg font-semibold">Каталог</h1>
        <Button variant="ghost" size="icon" onClick={onClose}>
          <X className="h-5 w-5" />
        </Button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {categories?.map((category: Category) => (
          <div key={category.id} className="border-b border-gray-100 last:border-0">
            <div className="p-4 bg-gray-50">
              <h2 className="font-medium text-gray-900">{category.name}</h2>
            </div>
            <div className="divide-y divide-gray-100">
              <Link
                href={`/catalog/${category.slug}`}
                onClick={onClose}
                className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium">Все товары</span>
                  {category.productsCount && category.productsCount > 0 && (
                    <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded">
                      {category.productsCount}
                    </span>
                  )}
                </div>
                <ChevronRight className="h-4 w-4 text-gray-400" />
              </Link>
              {(category as any).isFeatured && (
                <Link
                  href={`/catalog/${category.slug}/featured`}
                  onClick={onClose}
                  className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium">Популярные</span>
                    <span className="px-2 py-1 bg-red-100 text-red-600 text-xs font-medium rounded">
                      HOT
                    </span>
                  </div>
                  <ChevronRight className="h-4 w-4 text-gray-400" />
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
