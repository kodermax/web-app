"use client"

import { useState, useRef } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { useQuery } from "@tanstack/react-query"
import { Button } from "@/components/ui/button"
import ProductCard from "./product-card"
import { ProductGridSkeleton, ProductRowSkeleton, ProductSkeleton } from "./product-skeleton"
import { useTRPC } from "@/trpc/react"

const CATEGORY_SLUG = "muzhchinam"

export default function ProductGridMen() {
  const [scrollPosition, setScrollPosition] = useState(0)
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const trpc = useTRPC()

  // Новинки для мужчин
  const newProductsQueryOptions = trpc.products.getNewArrivals.queryOptions({ limit: 10, categorySlug: CATEGORY_SLUG })
  const featuredProductsQueryOptions = trpc.products.getFeatured.queryOptions({ limit: 8, categorySlug: CATEGORY_SLUG })

  const { data: newProducts, isPending: isNewProductsLoading, error: newProductsError } = useQuery(newProductsQueryOptions)
  const { data: featuredProducts, isPending: isFeaturedProductsLoading, error: featuredProductsError } = useQuery(featuredProductsQueryOptions)

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = 220
      const newPosition = direction === "left" ? scrollPosition - scrollAmount : scrollPosition + scrollAmount

      scrollContainerRef.current.scrollTo({
        left: newPosition,
        behavior: "smooth",
      })
      setScrollPosition(newPosition)
    }
  }

  const displayNewProducts =
    newProducts && newProducts.length > 0
      ? Array.from({ length: 10 }).map((_, i) => newProducts[i % newProducts.length])
      : []

  return (
    <section className="py-16 overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Новинки для мужчин */}
        <div className="mb-16">
          <div className="text-center mb-8">
            <h2 className="font-playfair text-3xl md:text-4xl font-bold mb-4">Новинки для мужчин</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Только для мужчин: последние поступления от ведущих брендов
            </p>
          </div>

          {/* Desktop version with arrows */}
          <div className="relative hidden md:block">
            <Button
              variant="outline"
              size="icon"
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg"
              onClick={() => scroll("left")}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>

            <Button
              variant="outline"
              size="icon"
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg"
              onClick={() => scroll("right")}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>

            <div className="overflow-x-hidden pb-4" ref={scrollContainerRef}>
              {isNewProductsLoading ? (
                <ProductRowSkeleton count={10} />
              ) : newProductsError ? (
                <div className="text-center py-8 text-muted-foreground">
                  Ошибка загрузки новинок
                </div>
              ) : (
                <div className="flex gap-6 w-max">
                  {displayNewProducts.map((product, index) => (
                    <div key={`new-men-${product.id}-${index}`} className="w-52 flex-shrink-0 first:ml-4 last:mr-4">
                      <ProductCard product={product} />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Mobile version - horizontal scroll layout */}
          <div className="md:hidden">
            {isNewProductsLoading ? (
              <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
                {Array.from({ length: 10 }).map((_, index) => (
                  <div key={`new-men-mobile-skeleton-${index}`} className="w-44 flex-shrink-0">
                    <ProductSkeleton />
                  </div>
                ))}
              </div>
            ) : newProductsError ? (
              <div className="text-center py-8 text-muted-foreground">
                Ошибка загрузки новинок
              </div>
            ) : (
              <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
                {displayNewProducts.map((product, index) => (
                  <div key={`new-men-mobile-${product.id}-${index}`} className="w-44 flex-shrink-0">
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="text-center mt-8">
            <Button size="lg" variant="outline">
              Посмотреть все новинки для мужчин
            </Button>
          </div>
        </div>

        {/* Избранные товары для мужчин */}
        <div className="text-center mb-12">
          <h2 className="font-playfair text-3xl md:text-4xl font-bold mb-4">Избранные товары для мужчин</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Эксклюзивная подборка мужских товаров
          </p>
        </div>

        {isFeaturedProductsLoading ? (
          <ProductGridSkeleton count={8} />
        ) : featuredProductsError ? (
          <div className="text-center py-8 text-muted-foreground">
            Ошибка загрузки избранных товаров
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-8">
            {featuredProducts?.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        <div className="text-center mt-12">
          <Button size="lg" variant="outline">
            Смотреть все мужские товары
          </Button>
        </div>
      </div>
    </section>
  )
}
