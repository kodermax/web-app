"use client"

import { useState, useEffect } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { useTRPC } from "@/trpc/react"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { CreditCard, Truck, MapPin, Phone, User, Mail, Loader2 } from "lucide-react"
import Image from "next/image"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { toast } from "sonner"
import {
  checkoutCustomerInfoSchema,
  checkoutShippingMethodSchema,
  checkoutPaymentSchema,
  checkoutBillingAddressSchema,
  type CheckoutCustomerInfoFormValues,
  type CheckoutShippingMethodFormValues,
  type CheckoutPaymentFormValues,
  type CheckoutBillingAddressFormValues
} from "@qco/web-validators"
import { getCartIdForApi, saveCartData } from "@/lib/cart-utils"

// Схема валидации для формы оформления заказа
const checkoutFormSchema = z.object({
  // Контактная информация
  firstName: z.string().min(2, "Имя должно содержать минимум 2 символа"),
  lastName: z.string().min(2, "Фамилия должна содержать минимум 2 символа"),
  email: z.string().email("Введите корректный email"),
  phone: z.string().min(10, "Телефон должен содержать минимум 10 цифр"),

  // Адрес доставки
  address: z.string().min(5, "Адрес должен содержать минимум 5 символов"),
  apartment: z.string().optional(),
  city: z.string().min(2, "Город должен содержать минимум 2 символа"),
  state: z.string().min(2, "Регион должен содержать минимум 2 символа"),
  postalCode: z.string().min(5, "Почтовый индекс должен содержать минимум 5 символов"),

  // Способ доставки
  shippingMethod: z.string().min(1, "Выберите способ доставки"),

  // Способ оплаты
  paymentMethod: z.enum(["credit-card", "paypal", "apple-pay", "google-pay"], {
    required_error: "Выберите способ оплаты",
  }),

  // Дополнительные опции
  billingAddressSame: z.boolean().default(true),
  agreedToTerms: z.boolean().refine(val => val === true, "Необходимо принять условия"),
  agreedToData: z.boolean().refine(val => val === true, "Необходимо согласиться на обработку данных"),
})

type CheckoutFormValues = z.infer<typeof checkoutFormSchema>

const CheckoutPage = () => {
  const trpc = useTRPC()
  const queryClient = useQueryClient()

  // Состояние для ID корзины
  const [cartParams, setCartParams] = useState<{ cartId?: string; sessionId?: string }>({})

  // Получаем ID корзины при монтировании компонента
  useEffect(() => {
    const params = getCartIdForApi()
    setCartParams(params)
  }, [])

  // Получаем корзину
  const cartQueryOptions = trpc.cart.getCart.queryOptions(cartParams)

  const { data: cart, isPending: isCartLoading, error: cartError } = useQuery({
    ...cartQueryOptions,
    enabled: !!cartParams.cartId || !!cartParams.sessionId, // Запрос только если есть ID корзины
  })

  // Сохраняем данные корзины после успешного запроса
  useEffect(() => {
    if (cart?.id) {
      saveCartData(cart.id, cart.sessionId || undefined)
    }
  }, [cart])

  // Получаем способы доставки (заглушка, в реальном приложении должен быть API)
  const shippingMethods = [
    {
      id: "courier",
      name: "Курьерская доставка",
      description: "Доставка по Москве и МО в течение 1-2 дней",
      price: 500,
      estimatedDelivery: "1-2 дня",
    },
    {
      id: "cdek",
      name: "СДЭК",
      description: "Доставка в пункт выдачи или курьером по России",
      price: 350,
      estimatedDelivery: "3-5 дней",
    },
    {
      id: "post",
      name: "Почта России",
      description: "Доставка почтой в любую точку России",
      price: 250,
      estimatedDelivery: "7-14 дней",
    },
  ]

  // Создание заказа
  const createOrderMutationOptions = trpc.orders.createOrder.mutationOptions({
    onSuccess: (data) => {
      toast.success("Заказ успешно создан!")
      // Перенаправляем на страницу подтверждения
      window.location.href = `/checkout/success?orderId=${data.orderId}`
    },
    onError: (error) => {
      toast.error(error.message || "Ошибка при создании заказа")
    }
  })

  const { mutate: createOrder, isPending: isCreatingOrder } = useMutation(createOrderMutationOptions)

  // Инициализация формы
  const form = useForm<CheckoutFormValues>({
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      address: "",
      apartment: "",
      city: "",
      state: "",
      postalCode: "",
      shippingMethod: "",
      paymentMethod: "credit-card",
      billingAddressSame: true,
      agreedToTerms: false,
      agreedToData: false,
    },
  })

  // Обработчик отправки формы
  const onSubmit = (values: CheckoutFormValues) => {
    // Валидируем данные с помощью схемы
    const validationResult = checkoutFormSchema.safeParse(values)
    if (!validationResult.success) {
      const errors = validationResult.error.errors
      errors.forEach(error => {
        toast.error(error.message)
      })
      return
    }

    if (!cart) {
      toast.error("Корзина пуста")
      return
    }

    const selectedShippingMethod = shippingMethods.find(m => m.id === values.shippingMethod)

    if (!selectedShippingMethod) {
      toast.error("Выберите способ доставки")
      return
    }

    // Формируем данные для создания заказа согласно схеме из @qco/web-validators
    const customerInfo = {
      email: values.email,
      firstName: values.firstName,
      lastName: values.lastName,
      phone: values.phone,
      address: values.address,
      apartment: values.apartment,
      city: values.city,
      state: values.state,
      postalCode: values.postalCode,
    }

    createOrder({
      cartId: cart.id,
      customerInfo,
      shippingMethod: {
        id: selectedShippingMethod.id,
        name: selectedShippingMethod.name,
        description: selectedShippingMethod.description,
        price: selectedShippingMethod.price,
        estimatedDelivery: selectedShippingMethod.estimatedDelivery,
      },
      paymentMethod: {
        id: values.paymentMethod,
        type: values.paymentMethod === "credit-card" ? "card" : "wallet",
        name: values.paymentMethod === "credit-card" ? "Банковская карта" : "Электронный кошелек",
        description: values.paymentMethod === "credit-card" ? "Visa, MasterCard, МИР" : "Электронная оплата",
      },
      billingAddressSameAsShipping: values.billingAddressSame,
      billingAddress: values.billingAddressSame ? undefined : customerInfo,
    })
  }

  // Если нет ID корзины, показываем сообщение
  if (!cartParams.cartId && !cartParams.sessionId) {
    return (
      <div className="container mx-auto py-8 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h1 className="text-2xl font-bold mb-4">Корзина не найдена</h1>
          <p className="text-muted-foreground mb-6">
            Добавьте товары в корзину для оформления заказа
          </p>
          <Button onClick={() => window.location.href = "/catalog"}>
            Перейти к каталогу
          </Button>
        </div>
      </div>
    )
  }

  // Если корзина пуста, показываем сообщение
  if (!isCartLoading && (!cart || cart.items.length === 0)) {
    return (
      <div className="container mx-auto py-8 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h1 className="text-2xl font-bold mb-4">Корзина пуста</h1>
          <p className="text-muted-foreground mb-6">
            Добавьте товары в корзину для оформления заказа
          </p>
          <Button onClick={() => window.location.href = "/catalog"}>
            Перейти к каталогу
          </Button>
        </div>
      </div>
    )
  }

  // Если загрузка корзины
  if (isCartLoading) {
    return (
      <div className="container mx-auto py-8 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
          <p>Загрузка корзины...</p>
        </div>
      </div>
    )
  }

  // Если ошибка загрузки корзины
  if (cartError) {
    return (
      <div className="container mx-auto py-8 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h1 className="text-2xl font-bold mb-4">Ошибка загрузки корзины</h1>
          <p className="text-muted-foreground mb-6">
            {cartError.message || "Не удалось загрузить корзину"}
          </p>
          <Button onClick={() => window.location.reload()}>
            Попробовать снова
          </Button>
        </div>
      </div>
    )
  }

  // Вычисляем общую стоимость
  const subtotal = cart?.items.reduce((sum, item) => {
    const price = typeof item.price === "string" ? Number.parseFloat(item.price) : item.price
    return sum + price * item.quantity
  }, 0) || 0

  const selectedShippingMethod = shippingMethods.find(m => m.id === form.watch("shippingMethod"))
  const shippingCost = selectedShippingMethod?.price || 0
  const total = subtotal + shippingCost

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Оформление заказа</h1>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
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
                    <FormField
                      control={form.control}
                      name="firstName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Имя *</FormLabel>
                          <FormControl>
                            <Input placeholder="Иван" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="lastName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Фамилия *</FormLabel>
                          <FormControl>
                            <Input placeholder="Иванов" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Телефон *</FormLabel>
                          <FormControl>
                            <Input placeholder="+7 (999) 123-45-67" type="tel" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email *</FormLabel>
                          <FormControl>
                            <Input placeholder="ivan@example.com" type="email" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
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
                  <FormField
                    control={form.control}
                    name="state"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Регион *</FormLabel>
                        <FormControl>
                          <Input placeholder="Московская область" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="city"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Город *</FormLabel>
                          <FormControl>
                            <Input placeholder="Москва" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="postalCode"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Индекс *</FormLabel>
                          <FormControl>
                            <Input placeholder="123456" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <FormField
                    control={form.control}
                    name="address"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Улица *</FormLabel>
                        <FormControl>
                          <Input placeholder="ул. Тверская" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="apartment"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Квартира</FormLabel>
                          <FormControl>
                            <Input placeholder="45" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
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
                  <FormField
                    control={form.control}
                    name="shippingMethod"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <RadioGroup
                            onValueChange={field.onChange}
                            value={field.value}
                            className="space-y-4"
                          >
                            {shippingMethods.map((method) => (
                              <div
                                key={method.id}
                                className="flex items-start space-x-3 p-4 border rounded-lg hover:bg-gray-50 transition-colors"
                              >
                                <RadioGroupItem value={method.id} id={method.id} className="mt-1" />
                                <div className="flex-1">
                                  <div className="flex items-center gap-2 mb-1">
                                    <Truck className="h-5 w-5" />
                                    <Label htmlFor={method.id} className="font-medium cursor-pointer">
                                      {method.name}
                                    </Label>
                                    <span className="ml-auto font-semibold">
                                      {method.price === 0 ? "Бесплатно" : `${method.price} ₽`}
                                    </span>
                                  </div>
                                  <p className="text-sm text-muted-foreground">{method.description}</p>
                                  <p className="text-xs text-muted-foreground mt-1">
                                    Срок доставки: {method.estimatedDelivery}
                                  </p>
                                </div>
                              </div>
                            ))}
                          </RadioGroup>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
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
                  <FormField
                    control={form.control}
                    name="paymentMethod"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <RadioGroup
                            onValueChange={field.onChange}
                            value={field.value}
                            className="space-y-4"
                          >
                            <div className="flex items-start space-x-3 p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                              <RadioGroupItem value="credit-card" id="credit-card" className="mt-1" />
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-1">
                                  <CreditCard className="h-5 w-5" />
                                  <Label htmlFor="credit-card" className="font-medium cursor-pointer">
                                    Банковская карта
                                  </Label>
                                </div>
                                <p className="text-sm text-muted-foreground">Visa, MasterCard, МИР</p>
                              </div>
                            </div>
                            <div className="flex items-start space-x-3 p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                              <RadioGroupItem value="paypal" id="paypal" className="mt-1" />
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-1">
                                  <CreditCard className="h-5 w-5" />
                                  <Label htmlFor="paypal" className="font-medium cursor-pointer">
                                    PayPal
                                  </Label>
                                </div>
                                <p className="text-sm text-muted-foreground">Оплата через PayPal</p>
                              </div>
                            </div>
                            <div className="flex items-start space-x-3 p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                              <RadioGroupItem value="apple-pay" id="apple-pay" className="mt-1" />
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-1">
                                  <CreditCard className="h-5 w-5" />
                                  <Label htmlFor="apple-pay" className="font-medium cursor-pointer">
                                    Apple Pay
                                  </Label>
                                </div>
                                <p className="text-sm text-muted-foreground">Оплата через Apple Pay</p>
                              </div>
                            </div>
                            <div className="flex items-start space-x-3 p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                              <RadioGroupItem value="google-pay" id="google-pay" className="mt-1" />
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-1">
                                  <CreditCard className="h-5 w-5" />
                                  <Label htmlFor="google-pay" className="font-medium cursor-pointer">
                                    Google Pay
                                  </Label>
                                </div>
                                <p className="text-sm text-muted-foreground">Оплата через Google Pay</p>
                              </div>
                            </div>
                          </RadioGroup>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </CardContent>
              </Card>

              {/* Legal Agreements */}
              <Card>
                <CardContent className="pt-6 space-y-4">
                  <FormField
                    control={form.control}
                    name="agreedToData"
                    render={({ field }) => (
                      <FormItem className="flex items-start space-x-3">
                        <FormControl>
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                          <FormLabel className="text-sm leading-relaxed cursor-pointer">
                            Я согласен(а) на{" "}
                            <a href="/privacy" className="text-primary hover:underline">
                              обработку персональных данных
                            </a>{" "}
                            в соответствии с политикой конфиденциальности *
                          </FormLabel>
                          <FormMessage />
                        </div>
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="agreedToTerms"
                    render={({ field }) => (
                      <FormItem className="flex items-start space-x-3">
                        <FormControl>
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                          <FormLabel className="text-sm leading-relaxed cursor-pointer">
                            Я принимаю условия{" "}
                            <a href="/terms" className="text-primary hover:underline">
                              публичной оферты
                            </a>{" "}
                            и согласен(а) с{" "}
                            <a href="/delivery" className="text-primary hover:underline">
                              условиями доставки
                            </a>{" "}
                            *
                          </FormLabel>
                          <FormMessage />
                        </div>
                      </FormItem>
                    )}
                  />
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
                    {cart?.items.map((item) => (
                      <div key={item.id} className="flex gap-3 items-start">
                        <div className="relative w-12 h-16 bg-gray-100 rounded overflow-hidden flex-shrink-0">
                          <Image
                            src={item.product?.mainImage || "/placeholder.svg?height=64&width=48"}
                            alt={item.product?.name || "Товар"}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium text-sm truncate">{item.product?.name || "Товар"}</h4>
                          {item.variant && (
                            <p className="text-xs text-muted-foreground">
                              Вариант: {item.variant.name}
                            </p>
                          )}
                          <p className="text-xs text-muted-foreground">Количество: {item.quantity}</p>
                        </div>
                        <span className="font-medium text-sm">
                          {typeof item.price === "string" ? Number.parseFloat(item.price) : item.price} ₽
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="border-t pt-4 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Товары ({cart?.itemCount || 0} шт.)</span>
                      <span>{subtotal} ₽</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Доставка</span>
                      <span>
                        {shippingCost === 0 ? "Бесплатно" : `${shippingCost} ₽`}
                      </span>
                    </div>
                  </div>

                  <div className="border-t pt-4">
                    <div className="flex justify-between font-bold text-lg">
                      <span>Итого к оплате</span>
                      <span>{total} ₽</span>
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button
                    type="submit"
                    className="w-full"
                    size="lg"
                    disabled={isCreatingOrder}
                  >
                    {isCreatingOrder ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Создание заказа...
                      </>
                    ) : (
                      "Оформить заказ"
                    )}
                  </Button>
                </CardFooter>
              </Card>

              {/* Security Notice */}
              <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
                <div className="flex items-center gap-2 text-green-800 text-sm">
                  <div className="w-2 h-2 bg-green-500 rounded-full" />
                  <span className="font-medium">Безопасная оплата</span>
                </div>
                <p className="text-xs text-green-700 mt-1">
                  Все платежи защищены SSL-шифрованием. Данные вашей карты не сохраняются на наших серверах.
                </p>
              </div>
            </div>
          </form>
        </Form>
      </div>
    </div>
  )
}

export default CheckoutPage
