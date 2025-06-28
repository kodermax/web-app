"use client"

import { useState, useEffect } from "react"
import { Heart, Share2, Truck, Shield, RotateCcw, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import ProductImageGallery from "./product-image-gallery"
import ProductReviews from "./product-reviews"
import SizeGuide from "./size-guide"
import ProductVariants from "./product-variants"
import ProductAttributes from "./product-attributes"
import RelatedProducts from "./related-products"
import { useAddToCart } from "../hooks/use-add-to-cart"
import { FavoriteButton } from "@/features/favorites/components/favorite-button"
import type { Product } from "../types/product"

interface ProductDetailProps {
  product: Product
}

export default function ProductDetail({ product }: ProductDetailProps) {
  const [selectedSize, setSelectedSize] = useState<string>("")
  const [selectedColor, setSelectedColor] = useState<string>("")
  const [selectedVariant, setSelectedVariant] = useState(product.variants.find(v => v.isDefault) || product.variants[0] || null)
  const [quantity, setQuantity] = useState(1)

  // Автоматический выбор цвета и размера по умолчанию, если они единственные
  useEffect(() => {
    // Автоматически выбираем цвет, если он единственный
    if (product.colors.length === 1) {
      const color = product.colors[0]
      const colorName = typeof color === 'string' ? color : color.name
      setSelectedColor(colorName)
    }

    // Автоматически выбираем размер, если он единственный и в наличии
    if (product.sizes.length === 1) {
      const size = product.sizes[0]
      const sizeValue = typeof size === 'string' ? size : size.value
      const inStock = typeof size === 'string' ? true : size.inStock

      if (inStock) {
        setSelectedSize(sizeValue)
      }
    }

    // Автоматически выбираем вариант, если он единственный
    if (product.variants.length === 1) {
      setSelectedVariant(product.variants[0])
    }
  }, [product.colors, product.sizes, product.variants])

  // Автоматический выбор варианта на основе выбранных цвета и размера
  useEffect(() => {
    // Ищем вариант, который соответствует выбранным атрибутам
    const findMatchingVariant = () => {
      return product.variants.find(variant => {
        if (!variant.attributes) return false;

        let matchesColor = true;
        let matchesSize = true;

        // Проверяем цвет, если он выбран
        if (selectedColor) {
          matchesColor = variant.attributes.some(attr =>
            attr.option.toLowerCase() === 'color' &&
            attr.value.toLowerCase() === selectedColor.toLowerCase()
          );
        }

        // Проверяем размер, если он выбран
        if (selectedSize) {
          matchesSize = variant.attributes.some(attr =>
            attr.option.toLowerCase() === 'size' &&
            attr.value.toLowerCase() === selectedSize.toLowerCase()
          );
        }

        return matchesColor && matchesSize;
      });
    };

    const matchingVariant = findMatchingVariant();

    if (matchingVariant) {
      setSelectedVariant(matchingVariant);
    }
  }, [selectedColor, selectedSize, product.variants]);

  // Автоматический выбор цвета и размера на основе выбранного варианта
  useEffect(() => {
    if (selectedVariant?.attributes) {
      // Извлекаем цвет из атрибутов варианта
      const colorAttr = selectedVariant.attributes.find(attr =>
        attr.option.toLowerCase() === 'color'
      );
      if (colorAttr && !selectedColor) {
        setSelectedColor(colorAttr.value);
      }

      // Извлекаем размер из атрибутов варианта
      const sizeAttr = selectedVariant.attributes.find(attr =>
        attr.option.toLowerCase() === 'size'
      );
      if (sizeAttr && !selectedSize) {
        setSelectedSize(sizeAttr.value);
      }
    }
  }, [selectedVariant, selectedColor, selectedSize]);

  // Используем цену из выбранного варианта или основную цену продукта
  const currentPrice = selectedVariant?.price || product.salePrice || product.basePrice || 0
  const discountPercentage = selectedVariant?.compareAtPrice && selectedVariant.price
    ? Math.round(((selectedVariant.compareAtPrice - selectedVariant.price) / selectedVariant.compareAtPrice) * 100)
    : product.salePrice && product.basePrice
      ? Math.round(((product.basePrice - product.salePrice) / product.basePrice) * 100)
      : 0

  const { addToCart, isPending } = useAddToCart()

  // Получаем URL изображений для галереи
  const imageUrls = product.images.map(img => img.url)

  const handleVariantSelect = (variant: any) => {
    setSelectedVariant(variant)

    // Обновляем выбранные цвет и размер на основе атрибутов варианта
    if (variant.attributes) {
      const colorAttr = variant.attributes.find((attr: any) =>
        attr.option.toLowerCase() === 'color'
      );
      if (colorAttr) {
        setSelectedColor(colorAttr.value);
      }

      const sizeAttr = variant.attributes.find((attr: any) =>
        attr.option.toLowerCase() === 'size'
      );
      if (sizeAttr) {
        setSelectedSize(sizeAttr.value);
      }
    }
  }

  // Функция для получения объекта цвета по имени
  const getColorObject = (colorName: string) => {
    return product.colors.find(color =>
      typeof color === 'string' ? color === colorName : color.name === colorName
    )
  }

  // Функция для получения объекта размера по значению
  const getSizeObject = (sizeValue: string) => {
    return product.sizes.find(size =>
      typeof size === 'string' ? size === sizeValue : size.value === sizeValue
    )
  }

  // Функция для получения hex цвета
  const getColorHex = (colorName: string) => {
    const colorObj = getColorObject(colorName)
    if (typeof colorObj === 'object' && colorObj.hex) {
      return colorObj.hex
    }
    return "#000000" // Дефолтный цвет
  }

  // Функция для проверки наличия размера
  const isSizeInStock = (sizeValue: string) => {
    const sizeObj = getSizeObject(sizeValue)
    if (typeof sizeObj === 'object') {
      return sizeObj.inStock
    }
    return true // По умолчанию в наличии
  }

  return (
    <div className="grid lg:grid-cols-2 gap-12">
      {/* Галерея изображений */}
      <div>
        <ProductImageGallery images={imageUrls} productName={product.name} />
      </div>

      {/* Информация о товаре */}
      <div className="space-y-6">
        {/* Заголовок и цена */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            {product.isNew && <Badge className="bg-black text-white">Новинка</Badge>}
            {discountPercentage > 0 && <Badge variant="destructive">-{discountPercentage}%</Badge>}
          </div>

          <div>
            <p className="text-muted-foreground mb-2">{product.brand}</p>
            <h1 className="font-playfair text-3xl font-bold mb-4">{product.name}</h1>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold">{currentPrice.toLocaleString("ru-RU")} ₽</span>
              {selectedVariant?.compareAtPrice && (
                <span className="text-lg text-muted-foreground line-through">
                  {selectedVariant.compareAtPrice.toLocaleString("ru-RU")} ₽
                </span>
              )}
            </div>
          </div>
        </div>

        <Separator />


        {/* Выбор цвета */}
        {product.colors.length > 0 && (
          <div className="space-y-3">
            <h3 className="font-medium">Цвет: {selectedColor || "Выберите цвет"}</h3>
            <div className="flex gap-2">
              {product.colors.map((color) => {
                const colorName = typeof color === 'string' ? color : color.name
                const colorHex = typeof color === 'string' ? "#000000" : (color.hex || "#000000")

                return (
                  <button
                    key={colorName}
                    onClick={() => setSelectedColor(colorName)}
                    className={`w-8 h-8 rounded-full border-2 ${selectedColor === colorName ? "border-black" : "border-gray-300"}`}
                    style={{ backgroundColor: colorHex }}
                    title={colorName}
                  />
                )
              })}
            </div>
          </div>
        )}

        {/* Выбор размера */}
        {product.sizes.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-medium">Размер: {selectedSize || "Выберите размер"}</h3>
              <SizeGuide />
            </div>
            <div className="grid grid-cols-5 gap-2">
              {product.sizes.map((size) => {
                const sizeName = typeof size === 'string' ? size : size.name
                const sizeValue = typeof size === 'string' ? size : size.value
                const inStock = typeof size === 'string' ? true : size.inStock

                return (
                  <button
                    key={sizeValue}
                    onClick={() => setSelectedSize(sizeValue)}
                    disabled={!inStock}
                    className={`py-2 px-4 border rounded-md text-sm font-medium transition-colors ${selectedSize === sizeValue
                      ? "border-black bg-black text-white"
                      : inStock
                        ? "border-gray-300 hover:border-gray-400"
                        : "border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed"
                      }`}
                  >
                    {sizeName}
                  </button>
                )
              })}
            </div>
          </div>
        )}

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
            <span className="text-sm text-muted-foreground">
              {selectedVariant?.stock ? `${selectedVariant.stock} в наличии` : "Нет в наличии"}
            </span>
          </div>

          <div className="flex gap-3">
            <Button
              size="lg"
              className="flex-1"
              disabled={
                !selectedVariant?.stock ||
                isPending ||
                (product.colors.length > 0 && !selectedColor) ||
                (product.sizes.length > 0 && !selectedSize)
              }
              onClick={() => addToCart({
                productId: product.id,
                variantId: selectedVariant?.id,
                quantity,
                attributes: {
                  size: selectedSize,
                  color: selectedColor,
                }
              })}
            >
              {isPending ? <Loader2 className="animate-spin h-5 w-5" /> : "Добавить в корзину"}
            </Button>
            <FavoriteButton
              productId={product.id}
              productName={product.name}
              productPrice={currentPrice}
              productImage={product.image || product.images[0]?.url}
              size="lg"
              variant="outline"
            />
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
            <TabsTrigger value="reviews">Отзывы ({product.reviewCount || 0})</TabsTrigger>
          </TabsList>

          <TabsContent value="description" className="mt-6">
            <div className="prose max-w-none">
              <p className="text-muted-foreground leading-relaxed">{product.description}</p>
            </div>
          </TabsContent>

          <TabsContent value="details" className="mt-6">
            <div className="space-y-6">
              {/* Атрибуты продукта */}
              <ProductAttributes attributes={product.attributes} />

              {/* Дополнительные характеристики */}
              {product.details && product.details.length > 0 && (
                <div className="space-y-3">
                  <h3 className="font-medium">Дополнительная информация</h3>
                  {product.details.map((detail, index) => (
                    <div key={index} className="flex justify-between py-2 border-b border-gray-100 last:border-0">
                      <span className="text-muted-foreground">{detail.split(":")[0]}:</span>
                      <span className="font-medium">{detail.split(":")[1]}</span>
                    </div>
                  ))}
                </div>
              )}

              {!product.attributes && (!product.details || product.details.length === 0) && (
                <p className="text-muted-foreground">Характеристики не указаны</p>
              )}
            </div>
          </TabsContent>

          <TabsContent value="reviews" className="mt-6">
            <ProductReviews productId={product.id} />
          </TabsContent>
        </Tabs>
      </div>

      {/* Связанные продукты */}
      {product.relatedProducts.length > 0 && (
        <div className="lg:col-span-2 mt-12">
          <RelatedProducts products={product.relatedProducts} />
        </div>
      )}
    </div>
  )
}
