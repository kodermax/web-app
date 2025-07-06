"use client"

import { useState, useEffect } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { useTRPC } from "@/trpc/react"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { Form } from "@/components/ui/form"
import { toast } from "sonner"
import { getCartIdForApi, saveCartData, clearCartData } from "@/lib/cart-utils"

// Импорты компонентов
import { ContactInformationForm } from "./contact-information-form"
import { DeliveryAddressForm } from "./delivery-address-form"
import { ShippingMethodForm } from "./shipping-method-form"
import { PaymentMethodForm } from "./payment-method-form"
import { LegalAgreementsForm } from "./legal-agreements-form"
import { OrderSummary } from "./order-summary"
import { CheckoutStates } from "./checkout-states"
import { CheckoutSkeleton } from "./checkout-skeleton"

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
    deliveryDate: z.date().optional(),
    deliveryTimeSlot: z.string().optional(),
    deliveryInstructions: z.string().optional(),

    // Способ оплаты
    paymentMethod: z.enum(["cash-on-delivery", "card-on-delivery"], {
        required_error: "Выберите способ оплаты",
    }),

    // Дополнительные опции
    billingAddressSame: z.boolean(),
    agreedToTerms: z.boolean().refine(val => val === true, "Необходимо принять условия"),
    agreedToData: z.boolean().refine(val => val === true, "Необходимо согласиться на обработку данных"),
})

type CheckoutFormValues = z.infer<typeof checkoutFormSchema>

// Типы для способов доставки
interface ShippingMethod {
    id: string
    name: string
    description: string
    price: number
    estimatedDelivery: string
}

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
        enabled: !!cartParams.cartId || !!cartParams.sessionId,
    })

    // Сохраняем данные корзины после успешного запроса
    useEffect(() => {
        if (cart?.id) {
            saveCartData(cart.id, cart.sessionId || undefined)
        }
    }, [cart])

    // Способы доставки
    const shippingMethods: ShippingMethod[] = [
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

    // Очистка корзины
    const clearCartMutation = useMutation(trpc.cart.clearCart.mutationOptions())

    // Создание заказа
    const createOrderMutationOptions = trpc.orders.createOrder.mutationOptions({
        onSuccess: async (data) => {
            // Очищаем корзину после успешного создания заказа
            if (cart?.id) {
                try {
                    await clearCartMutation.mutateAsync({ cartId: cart.id })
                    // Очищаем данные корзины из localStorage и cookies
                    clearCartData()
                } catch (error) {
                    console.error("Ошибка при очистке корзины:", error)
                }
            }

            toast.success("Заказ успешно создан!")
            window.location.href = `/checkout/success?orderId=${data.orderId}`
        },
        onError: (error) => {
            toast.error(error.message || "Ошибка при создании заказа")
        }
    })

    const { mutate: createOrder, isPending: isCreatingOrder } = useMutation(createOrderMutationOptions)

    // Инициализация формы
    const form = useForm<CheckoutFormValues>({
        resolver: zodResolver(checkoutFormSchema),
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
            paymentMethod: "cash-on-delivery",
            billingAddressSame: true,
            agreedToTerms: false,
            agreedToData: false,
        },
    })

    // Обработчик отправки формы
    const onSubmit = (values: CheckoutFormValues) => {

        if (!cart) {
            toast.error("Корзина пуста")
            return
        }

        const selectedShippingMethod = shippingMethods.find(m => m.id === values.shippingMethod)

        if (!selectedShippingMethod) {
            toast.error("Выберите способ доставки")
            return
        }

        // Формируем данные для создания заказа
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
                type: values.paymentMethod === "cash-on-delivery" ? "cash" : "card",
                name: values.paymentMethod === "cash-on-delivery" ? "Наличные курьеру" : "Банковской картой курьеру",
                description: values.paymentMethod === "cash-on-delivery" ? "Оплата наличными при получении" : "Оплата картой при получении",
            },
            billingAddressSameAsShipping: values.billingAddressSame,
            billingAddress: values.billingAddressSame ? undefined : customerInfo,
        })
    }

    // Проверяем состояния загрузки и ошибок
    if (!cartParams.cartId && !cartParams.sessionId) {
        return <CheckoutStates type="no-cart" />
    }

    if (!isCartLoading && (!cart || cart.items.length === 0)) {
        return <CheckoutStates type="empty-cart" />
    }

    if (isCartLoading) {
        return <CheckoutSkeleton />
    }

    if (cartError) {
        return <CheckoutStates type="error" errorMessage={cartError.message} />
    }

    return (
        <div className="container mx-auto py-8 px-4">
            <div className="max-w-6xl mx-auto">
                <h1 className="text-3xl font-bold mb-8">Оформление заказа</h1>

                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Left Column - Forms */}
                        <div className="lg:col-span-2 space-y-6">
                            <ContactInformationForm form={form} />
                            <DeliveryAddressForm form={form} />
                            <ShippingMethodForm form={form} shippingMethods={shippingMethods} />
                            <PaymentMethodForm form={form} />
                            <LegalAgreementsForm form={form} />
                        </div>

                        {/* Right Column - Order Summary */}
                        <div className="lg:col-span-1">
                            <OrderSummary
                                form={form}
                                cart={cart}
                                shippingMethods={shippingMethods}
                                isCreatingOrder={isCreatingOrder}
                            />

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