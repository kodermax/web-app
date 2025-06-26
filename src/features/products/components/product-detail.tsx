"use client"

import { useState } from "react"
import { Heart, Share2, Truck, Shield, RotateCcw, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import ProductImageGallery from "./product-image-gallery"
import ProductReviews from "./product-reviews"
import SizeGuide from "./size-guide"
import { useAddToCart } from "../hooks/use-add-to-cart"

interface Product {
  id: string
  name: string
  brand: string
  basePrice: number
  salePrice?: number
  onSale?: boolean
  description: string
  details: string[]
  sizes: { name: string; value: string; inStock: boolean }[]
  colors: { name: string; value: string; hex: string }[]
  images: string[]
  category: string
  subcategory: string
  inStock: boolean
  rating: number
  reviewCount: number
  isNew?: boolean
}

interface ProductDetailProps {
  product: Product
}

export default function ProductDetail({ product }: ProductDetailProps) {
  const [selectedSize, setSelectedSize] = useState<string>("")
  const [selectedColor, setSelectedColor] = useState<string>(product.colors[0]?.name || "")
  const [quantity, setQuantity] = useState(1)

  const currentPrice = product.salePrice || product.basePrice
  const discountPercentage = product.salePrice && product.basePrice
    ? Math.round(((product.basePrice - product.salePrice) / product.basePrice) * 100)
    : 0

  const { addToCart, isPending } = useAddToCart()

  return (
    <div className="grid lg:grid-cols-2 gap-12">
      {/* Галерея изображений */}
      <div>
        <ProductImageGallery images={product.images} productName={product.name} />
      </div>

      {/* Информация о товаре */}
      <div className="space-y-6">
        {/* Заголовок и цена */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            {product.isNew && <Badge className="bg-black text-white">Новинка</Badge>}
            {product.onSale && discountPercentage > 0 && <Badge variant="destructive">-{discountPercentage}%</Badge>}
          </div>

          <div>
            <p className="text-muted-foreground mb-2">{product.brand}</p>
            <h1 className="font-playfair text-3xl font-bold mb-4">{product.name}</h1>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold">{currentPrice.toLocaleString("ru-RU")} ₽</span>
              {product.salePrice && product.basePrice && (
                <span className="text-lg text-muted-foreground line-through">
                  {product.basePrice.toLocaleString("ru-RU")} ₽
                </span>
              )}
            </div>
          </div>
        </div>

        <Separator />

        {/* Выбор цвета */}
        {product.colors.length > 0 && (
          <div className="space-y-3">
            <h3 className="font-medium">Цвет: {selectedColor}</h3>
            <div className="flex gap-2">
              {product.colors.map((color) => (
                <button
                  key={color.name}
                  onClick={() => setSelectedColor(color.name)}
                  className={`w-8 h-8 rounded-full border-2 ${selectedColor === color.name ? "border-black" : "border-gray-300"
                    }`}
                  style={{ backgroundColor: color.hex }}
                  title={color.name}
                />
              ))}
            </div>
          </div>
        )}

        {/* Выбор размера */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-medium">Размер</h3>
            <SizeGuide />
          </div>
          <div className="grid grid-cols-5 gap-2">
            {product.sizes.map((size) => (
              <button
                key={size.value}
                onClick={() => setSelectedSize(size.value)}
                disabled={!size.inStock}
                className={`py-2 px-4 border rounded-md text-sm font-medium transition-colors ${selectedSize === size.value
                    ? "border-black bg-black text-white"
                    : size.inStock
                      ? "border-gray-300 hover:border-gray-400"
                      : "border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed"
                  }`}
              >
                {size.name}
              </button>
            ))}
          </div>
        </div>

        {/* Количество и добавление в корзину */}
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="flex items-center border rounded-md">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-3 py-2 hover:bg-gray-100">
                -
              </button>
              <span className="px-4 py-2 border-x">{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)} className="px-3 py-2 hover:bg-gray-100">
                +
              </button>
            </div>
            <span className="text-sm text-muted-foreground">{product.inStock ? "В наличии" : "Нет в наличии"}</span>
          </div>

          <div className="flex gap-3">
            <Button
              size="lg"
              className="flex-1"
              disabled={!product.inStock || !selectedSize || isPending}
              onClick={() => addToCart({
                productId: product.id,
                quantity,
                attributes: {
                  size: selectedSize,
                  color: selectedColor,
                }
              })}
            >
              {isPending ? <Loader2 className="animate-spin h-5 w-5" /> : "Добавить в корзину"}
            </Button>
            <Button size="lg" variant="outline">
              <Heart className="h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline">
              <Share2 className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Преимущества */}
        <div className="space-y-3 pt-4">
          <div className="flex items-center gap-3 text-sm">
            <Truck className="h-5 w-5 text-muted-foreground" />
            <span>Бесплатная доставка от 10 000 ₽</span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <RotateCcw className="h-5 w-5 text-muted-foreground" />
            <span>Возврат в течение 30 дней</span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <Shield className="h-5 w-5 text-muted-foreground" />
            <span>Гарантия подлинности</span>
          </div>
        </div>
      </div>

      {/* Подробная информация */}
      <div className="lg:col-span-2 mt-12">
        <Tabs defaultValue="description" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="description">Описание</TabsTrigger>
            <TabsTrigger value="details">Характеристики</TabsTrigger>
            <TabsTrigger value="reviews">Отзывы ({product.reviewCount})</TabsTrigger>
          </TabsList>

          <TabsContent value="description" className="mt-6">
            <div className="prose max-w-none">
              <p className="text-muted-foreground leading-relaxed">{product.description}</p>
            </div>
          </TabsContent>

          <TabsContent value="details" className="mt-6">
            <div className="space-y-3">
              {product.details.map((detail, index) => (
                <div key={index} className="flex justify-between py-2 border-b border-gray-100 last:border-0">
                  <span className="text-muted-foreground">{detail.split(":")[0]}:</span>
                  <span className="font-medium">{detail.split(":")[1]}</span>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="reviews" className="mt-6">
            <ProductReviews productId={product.id} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
