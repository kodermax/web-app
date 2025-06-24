"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { CreditCard, Truck, MapPin, Phone, User, Mail } from "lucide-react"
import Image from "next/image"

const CheckoutPage = () => {
  const [selectedPayment, setSelectedPayment] = useState("card")
  const [selectedDelivery, setSelectedDelivery] = useState("courier")
  const [agreedToTerms, setAgreedToTerms] = useState(false)
  const [agreedToData, setAgreedToData] = useState(false)

  const deliveryOptions = [
    {
      id: "courier",
      name: "Курьерская доставка",
      description: "Доставка по Москве и МО в течение 1-2 дней",
      price: 500,
      icon: <Truck className="h-5 w-5" />,
    },
    {
      id: "cdek",
      name: "СДЭК",
      description: "Доставка в пункт выдачи или курьером по России",
      price: 350,
      icon: <MapPin className="h-5 w-5" />,
    },
    {
      id: "post",
      name: "Почта России",
      description: "Доставка почтой в любую точку России",
      price: 250,
      icon: <Mail className="h-5 w-5" />,
    },
  ]

  const paymentOptions = [
    {
      id: "card",
      name: "Банковская карта",
      description: "Visa, MasterCard, МИР",
      icon: <CreditCard className="h-5 w-5" />,
    },
    {
      id: "sbp",
      name: "Система быстрых платежей (СБП)",
      description: "Оплата через мобильное приложение банка",
      icon: <Phone className="h-5 w-5" />,
    },
    {
      id: "cash",
      name: "Наличными при получении",
      description: "Оплата курьеру или в пункте выдачи",
      icon: <User className="h-5 w-5" />,
    },
  ]

  const regions = [
    "Москва",
    "Санкт-Петербург",
    "Московская область",
    "Ленинградская область",
    "Краснодарский край",
    "Ростовская область",
    "Свердловская область",
    "Новосибирская область",
  ]

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Оформление заказа</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Forms */}
          <div className="lg:col-span-2 space-y-6">
            {/* Contact Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  Контактная информация
                </CardTitle>
                <CardDescription>Укажите ваши контактные данные для связи</CardDescription>
              </CardHeader>
              <CardContent className="grid gap-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">Имя *</Label>
                    <Input id="firstName" placeholder="Иван" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Фамилия *</Label>
                    <Input id="lastName" placeholder="Иванов" required />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Телефон *</Label>
                    <Input id="phone" placeholder="+7 (999) 123-45-67" type="tel" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email *</Label>
                    <Input id="email" placeholder="ivan@example.com" type="email" required />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Delivery Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  Адрес доставки
                </CardTitle>
                <CardDescription>Укажите адрес для доставки заказа</CardDescription>
              </CardHeader>
              <CardContent className="grid gap-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="region">Регион *</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Выберите регион" />
                      </SelectTrigger>
                      <SelectContent>
                        {regions.map((region) => (
                          <SelectItem key={region} value={region.toLowerCase()}>
                            {region}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="city">Город *</Label>
                    <Input id="city" placeholder="Москва" required />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="street">Улица *</Label>
                  <Input id="street" placeholder="ул. Тверская" required />
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="house">Дом *</Label>
                    <Input id="house" placeholder="12" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="apartment">Квартира</Label>
                    <Input id="apartment" placeholder="45" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="postal">Индекс *</Label>
                    <Input id="postal" placeholder="123456" required />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="comment">Комментарий к адресу</Label>
                  <Textarea
                    id="comment"
                    placeholder="Дополнительная информация для курьера (домофон, этаж, подъезд)"
                    rows={3}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Delivery Method */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Truck className="h-5 w-5" />
                  Способ доставки
                </CardTitle>
                <CardDescription>Выберите удобный способ получения заказа</CardDescription>
              </CardHeader>
              <CardContent>
                <RadioGroup value={selectedDelivery} onValueChange={setSelectedDelivery} className="space-y-4">
                  {deliveryOptions.map((option) => (
                    <div
                      key={option.id}
                      className="flex items-start space-x-3 p-4 border rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <RadioGroupItem value={option.id} id={option.id} className="mt-1" />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          {option.icon}
                          <Label htmlFor={option.id} className="font-medium cursor-pointer">
                            {option.name}
                          </Label>
                          <span className="ml-auto font-semibold">
                            {option.price === 0 ? "Бесплатно" : `${option.price} ₽`}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground">{option.description}</p>
                      </div>
                    </div>
                  ))}
                </RadioGroup>
              </CardContent>
            </Card>

            {/* Payment Method */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="h-5 w-5" />
                  Способ оплаты
                </CardTitle>
                <CardDescription>Выберите удобный способ оплаты</CardDescription>
              </CardHeader>
              <CardContent>
                <RadioGroup value={selectedPayment} onValueChange={setSelectedPayment} className="space-y-4">
                  {paymentOptions.map((option) => (
                    <div
                      key={option.id}
                      className="flex items-start space-x-3 p-4 border rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <RadioGroupItem value={option.id} id={option.id} className="mt-1" />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          {option.icon}
                          <Label htmlFor={option.id} className="font-medium cursor-pointer">
                            {option.name}
                          </Label>
                        </div>
                        <p className="text-sm text-muted-foreground">{option.description}</p>
                      </div>
                    </div>
                  ))}
                </RadioGroup>

                {/* Card Details - Show only when card payment is selected */}
                {selectedPayment === "card" && (
                  <div className="mt-6 p-4 bg-gray-50 rounded-lg space-y-4">
                    <h4 className="font-medium">Данные банковской карты</h4>
                    <div className="grid gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="cardNumber">Номер карты *</Label>
                        <Input id="cardNumber" placeholder="1234 5678 9012 3456" />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="expiry">Срок действия *</Label>
                          <Input id="expiry" placeholder="ММ/ГГ" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="cvc">CVC *</Label>
                          <Input id="cvc" placeholder="123" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="cardHolder">Имя держателя карты *</Label>
                        <Input id="cardHolder" placeholder="IVAN IVANOV" />
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Legal Agreements */}
            <Card>
              <CardContent className="pt-6 space-y-4">
                <div className="flex items-start space-x-3">
                  <Checkbox id="dataProcessing" checked={agreedToData} onCheckedChange={setAgreedToData} />
                  <Label htmlFor="dataProcessing" className="text-sm leading-relaxed cursor-pointer">
                    Я согласен(а) на{" "}
                    <a href="/privacy" className="text-primary hover:underline">
                      обработку персональных данных
                    </a>{" "}
                    в соответствии с политикой конфиденциальности *
                  </Label>
                </div>
                <div className="flex items-start space-x-3">
                  <Checkbox id="terms" checked={agreedToTerms} onCheckedChange={setAgreedToTerms} />
                  <Label htmlFor="terms" className="text-sm leading-relaxed cursor-pointer">
                    Я принимаю условия{" "}
                    <a href="/terms" className="text-primary hover:underline">
                      публичной оферты
                    </a>{" "}
                    и согласен(а) с{" "}
                    <a href="/delivery" className="text-primary hover:underline">
                      условиями доставки
                    </a>{" "}
                    *
                  </Label>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Order Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-4">
              <CardHeader>
                <CardTitle>Ваш заказ</CardTitle>
                <CardDescription>Проверьте детали заказа</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Order Items */}
                <div className="space-y-3">
                  <div className="flex gap-3 items-start">
                    <div className="relative w-12 h-16 bg-gray-100 rounded overflow-hidden flex-shrink-0">
                      <Image
                        src="/placeholder.svg?height=64&width=48"
                        alt="Платье Valentino"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-sm truncate">Платье Valentino</h4>
                      <p className="text-xs text-muted-foreground">Размер: M, Цвет: Черный</p>
                      <p className="text-xs text-muted-foreground">Количество: 1</p>
                    </div>
                    <span className="font-medium text-sm">89 990 ₽</span>
                  </div>
                  <div className="flex gap-3 items-start">
                    <div className="relative w-12 h-16 bg-gray-100 rounded overflow-hidden flex-shrink-0">
                      <Image
                        src="/placeholder.svg?height=64&width=48"
                        alt="Сумка Gucci"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-sm truncate">Сумка Gucci</h4>
                      <p className="text-xs text-muted-foreground">Цвет: Коричневый</p>
                      <p className="text-xs text-muted-foreground">Количество: 1</p>
                    </div>
                    <span className="font-medium text-sm">125 000 ₽</span>
                  </div>
                </div>

                <div className="border-t pt-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Товары (2 шт.)</span>
                    <span>214 990 ₽</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Доставка</span>
                    <span>
                      {deliveryOptions.find((d) => d.id === selectedDelivery)?.price === 0
                        ? "Бесплатно"
                        : `${deliveryOptions.find((d) => d.id === selectedDelivery)?.price} ₽`}
                    </span>
                  </div>
                  {selectedPayment === "cash" && (
                    <div className="flex justify-between text-sm text-amber-600">
                      <span>Комиссия за наличный расчет</span>
                      <span>200 ₽</span>
                    </div>
                  )}
                </div>

                <div className="border-t pt-4">
                  <div className="flex justify-between font-bold text-lg">
                    <span>Итого к оплате</span>
                    <span>
                      {214990 +
                        (deliveryOptions.find((d) => d.id === selectedDelivery)?.price || 0) +
                        (selectedPayment === "cash" ? 200 : 0)}{" "}
                      ₽
                    </span>
                  </div>
                </div>

                {/* Promo Code */}
                <div className="border-t pt-4">
                  <div className="flex gap-2">
                    <Input placeholder="Промокод" className="flex-1" />
                    <Button variant="outline" size="sm">
                      Применить
                    </Button>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full" size="lg" disabled={!agreedToTerms || !agreedToData}>
                  {selectedPayment === "cash" ? "Оформить заказ" : "Перейти к оплате"}
                </Button>
              </CardFooter>
            </Card>

            {/* Security Notice */}
            <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-center gap-2 text-green-800 text-sm">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="font-medium">Безопасная оплата</span>
              </div>
              <p className="text-xs text-green-700 mt-1">
                Все платежи защищены SSL-шифрованием. Данные вашей карты не сохраняются на наших серверах.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CheckoutPage
