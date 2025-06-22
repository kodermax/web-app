"use client"

import Image from "next/image"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import ProductGrid from "@/src/features/products/components/product-grid"
import { products } from "@/src/data/products"

interface Brand {
  id: string
  name: string
  description: string
  logo: string
  founded: string
  country: string
  categories: string[]
  description_full: string
}

interface BrandDetailPageProps {
  brand: Brand
}

export default function BrandDetailPage({ brand }: BrandDetailPageProps) {
  // Filter products by brand
  const brandProducts = products.filter((product) => product.brand.toLowerCase() === brand.name.toLowerCase())

  return (
    <div className="space-y-12">
      {/* Brand Header */}
      <div className="text-center space-y-6">
        <div className="w-48 h-32 mx-auto bg-gray-50 rounded-lg flex items-center justify-center">
          <Image
            src={brand.logo || "/placeholder.svg"}
            alt={brand.name}
            width={180}
            height={120}
            className="max-w-full max-h-full object-contain"
          />
        </div>

        <div>
          <h1 className="font-playfair text-4xl md:text-5xl font-bold mb-4">{brand.name}</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">{brand.description}</p>
        </div>

        {/* Brand Info */}
        <div className="flex items-center justify-center gap-8 text-sm text-muted-foreground">
          <div className="text-center">
            <div className="font-semibold text-foreground">Основан</div>
            <div>{brand.founded}</div>
          </div>
          <Separator orientation="vertical" className="h-8" />
          <div className="text-center">
            <div className="font-semibold text-foreground">Страна</div>
            <div>{brand.country}</div>
          </div>
          <Separator orientation="vertical" className="h-8" />
          <div className="text-center">
            <div className="font-semibold text-foreground">Товаров</div>
            <div>{brandProducts.length}</div>
          </div>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-2">
          {brand.categories.map((category) => (
            <Badge key={category} variant="secondary">
              {category}
            </Badge>
          ))}
        </div>
      </div>

      {/* Brand Story */}
      <div className="max-w-4xl mx-auto">
        <h2 className="font-playfair text-2xl font-bold mb-6 text-center">История бренда</h2>
        <div className="prose prose-lg mx-auto text-center">
          <p className="text-muted-foreground leading-relaxed">{brand.description_full}</p>
        </div>
      </div>

      <Separator />

      {/* Products Section */}
      <div>
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-playfair text-3xl font-bold">Товары {brand.name}</h2>
          <Button asChild>
            <Link href={`/catalog?brand=${brand.name.toLowerCase()}`}>Смотреть все</Link>
          </Button>
        </div>

        {brandProducts.length > 0 ? (
          <ProductGrid products={brandProducts.slice(0, 8)} />
        ) : (
          <div className="text-center py-16">
            <p className="text-muted-foreground mb-4">Товары этого бренда временно недоступны</p>
            <Button variant="outline" asChild>
              <Link href="/catalog">Посмотреть другие товары</Link>
            </Button>
          </div>
        )}
      </div>

      {/* Related Brands */}
      <div>
        <h2 className="font-playfair text-2xl font-bold mb-6 text-center">Похожие бренды</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {/* This would typically come from a related brands algorithm */}
          <div className="aspect-square bg-gray-50 rounded-lg p-4 flex items-center justify-center">
            <span className="text-sm text-muted-foreground">Скоро</span>
          </div>
          <div className="aspect-square bg-gray-50 rounded-lg p-4 flex items-center justify-center">
            <span className="text-sm text-muted-foreground">Скоро</span>
          </div>
          <div className="aspect-square bg-gray-50 rounded-lg p-4 flex items-center justify-center">
            <span className="text-sm text-muted-foreground">Скоро</span>
          </div>
          <div className="aspect-square bg-gray-50 rounded-lg p-4 flex items-center justify-center">
            <span className="text-sm text-muted-foreground">Скоро</span>
          </div>
        </div>
      </div>
    </div>
  )
}
