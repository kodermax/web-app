"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Minus, Plus, X, ShoppingBag, ArrowRight, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { useFavorites } from "@/src/features/favorites/hooks/use-favorites"

const initialCartItems = [
  {
    id: "1",
    name: "Элегантное черное платье",
    brand: "CHANEL",
    price: 89000,
    quantity: 1,
    image: "/placeholder.svg?height=120&width=100",
    size: "M",
    color: "Черный",
  },
  {
    id: "2",
    name: "Кожаная сумка",
    brand: "HERMÈS",
    price: 156000,
    quantity: 1,
    image: "/placeholder.svg?height=120&width=100",
    color: "Черный",
  },
]

export default function CartPage() {
  const [cartItems, setCartItems] = useState(initialCartItems)
  const [promoCode, setPromoCode] = useState("")
  const { isFavorite, toggleFavorite } = useFavorites()

  const updateQuantity = (id: string, newQuantity: number) => {
    if (newQuantity === 0) {
      setCartItems(cartItems.filter((item) => item.id !== id))
    } else {
      setCartItems(cartItems.map((item) => (item.id === id ? { ...item, quantity: newQuantity } : item)))
    }
  }

  const removeItem = (id: string) => {
    setCartItems(cartItems.filter((item) => item.id !== id))
  }

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const shipping = subtotal > 10000 ? 0 : 1000
  const total = subtotal + shipping

  if (cartItems.length === 0) {
    return (
      <div className="text-center py-16">
        <ShoppingBag className="h-16 w-16 mx-auto text-gray-400 mb-6" />
        <h1 className="font-playfair text-3xl font-bold mb-4">Ваша корзина пуста</h1>
        <p className="text-muted-foreground mb-8">Добавьте товары в корзину, чтобы продолжить покупки</p>
        <Button asChild size="lg">
          <Link href="/catalog">Перейти к покупкам</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-playfair text-3xl md:text-4xl font-bold mb-2">Корзина</h1>
        <p className="text-muted-foreground">{cartItems.length} товар(ов) в корзине</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {cartItems.map((item) => (
            <Card key={item.id}>
              <CardContent className="p-6">
                <div className="flex gap-4">
                  <div className="relative w-24 h-32 bg-gray-100 rounded-lg overflow-hidden">
                    <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
                  </div>

                  <div className="flex-1 space-y-2">
                    <div className="flex justify-between">
                      <div>
                        <Link href={`/products/${item.id}`} className="font-medium hover:underline">
                          {item.name}
                        </Link>
                        <p className="text-sm text-muted-foreground">{item.brand}</p>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => toggleFavorite(item.id)}
                          className="text-gray-400 hover:text-red-500"
                        >
                          <Heart className={`h-4 w-4 ${isFavorite(item.id) ? "fill-red-500 text-red-500" : ""}`} />
                        </Button>
                        <Button size="icon" variant="ghost" onClick={() => removeItem(item.id)}>
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    <div className="flex gap-4 text-sm text-muted-foreground">
                      {item.size && <span>Размер: {item.size}</span>}
                      {item.color && <span>Цвет: {item.color}</span>}
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center border rounded-lg">
                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-8 w-8"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        <span className="px-3 py-1 text-sm">{item.quantity}</span>
                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-8 w-8"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>

                      <div className="text-right">
                        <p className="font-semibold">{(item.price * item.quantity).toLocaleString("ru-RU")} ₽</p>
                        <p className="text-sm text-muted-foreground">{item.price.toLocaleString("ru-RU")} ₽ за шт.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <Card className="sticky top-8">
            <CardHeader>
              <CardTitle>Итого по заказу</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span>Товары ({cartItems.length})</span>
                <span>{subtotal.toLocaleString("ru-RU")} ₽</span>
              </div>

              <div className="flex justify-between">
                <span>Доставка</span>
                <span>{shipping === 0 ? "Бесплатно" : `${shipping.toLocaleString("ru-RU")} ₽`}</span>
              </div>

              {shipping > 0 && (
                <p className="text-sm text-muted-foreground">
                  Добавьте товаров на {(10000 - subtotal).toLocaleString("ru-RU")} ₽ для бесплатной доставки
                </p>
              )}

              <Separator />

              <div className="space-y-3">
                <div className="flex gap-2">
                  <Input placeholder="Промокод" value={promoCode} onChange={(e) => setPromoCode(e.target.value)} />
                  <Button variant="outline">Применить</Button>
                </div>
              </div>

              <Separator />

              <div className="flex justify-between font-semibold text-lg">
                <span>К оплате</span>
                <span>{total.toLocaleString("ru-RU")} ₽</span>
              </div>

              <Button asChild size="lg" className="w-full">
                <Link href="/checkout">
                  Оформить заказ
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Link>
              </Button>

              <Button asChild variant="outline" className="w-full">
                <Link href="/catalog">Продолжить покупки</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
