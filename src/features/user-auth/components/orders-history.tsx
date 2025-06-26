"use client"

import React, { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Package, Truck, CheckCircle, Clock, Eye, Loader2, Calendar, MapPin, CreditCard } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useOrders } from "../hooks/use-orders"

const orderStatusMap = {
  pending: { label: "Ожидает оплаты", variant: "secondary" as const },
  processing: { label: "В обработке", variant: "default" as const },
  shipped: { label: "Отправлен", variant: "default" as const },
  delivered: { label: "Доставлен", variant: "default" as const },
  cancelled: { label: "Отменен", variant: "destructive" as const },
  refunded: { label: "Возвращен", variant: "destructive" as const },
}

const paymentMethodMap = {
  credit_card: "Банковская карта",
  cash_on_delivery: "Наличными при получении",
  apple_pay: "Apple Pay",
  google_pay: "Google Pay",
  paypal: "PayPal",
}

export function OrdersHistory() {
  const [currentPage, setCurrentPage] = useState(1)
  const { orders, pagination, ordersLoading, ordersError } = useOrders({
    page: currentPage,
    limit: 10,
    sortBy: "date-desc",
  })

  const getStatusInfo = (status: string) => {
    return orderStatusMap[status as keyof typeof orderStatusMap] || {
      label: status,
      variant: "secondary" as const,
    }
  }

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString("ru-RU", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("ru-RU", {
      style: "currency",
      currency: "RUB",
    }).format(price)
  }

  if (ordersLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Мои заказы</CardTitle>
          <CardDescription>История ваших покупок</CardDescription>
        </CardHeader>
        <CardContent className="flex items-center justify-center py-8">
          <div className="flex items-center gap-2">
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Загрузка заказов...</span>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (ordersError) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Ошибка</CardTitle>
          <CardDescription>Не удалось загрузить заказы</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-destructive">
            {ordersError.message || "Произошла ошибка при загрузке заказов"}
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Мои заказы</CardTitle>
          <CardDescription>История ваших покупок</CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          {orders.length > 0 ? (
            <>
              <div className="space-y-4">
                {orders.map((order) => {
                  const statusInfo = getStatusInfo(order.status)

                  return (
                    <Card key={order.id} className="relative">
                      <CardContent className="pt-6">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-3">
                              <Package className="h-4 w-4 text-muted-foreground" />
                              <span className="font-medium">Заказ #{order.orderNumber}</span>
                              <Badge variant={statusInfo.variant}>
                                {statusInfo.label}
                              </Badge>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                              <div className="space-y-2">
                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                  <Calendar className="h-4 w-4" />
                                  <span>{formatDate(order.date)}</span>
                                </div>

                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                  <MapPin className="h-4 w-4" />
                                  <span>
                                    {order.shippingAddress.addressLine1}, {order.shippingAddress.city}
                                  </span>
                                </div>

                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                  <CreditCard className="h-4 w-4" />
                                  <span>
                                    {paymentMethodMap[order.paymentMethod as keyof typeof paymentMethodMap] || order.paymentMethod}
                                  </span>
                                </div>
                              </div>

                              <div className="space-y-2">
                                <div className="text-right">
                                  <p className="text-lg font-semibold">
                                    {formatPrice(order.total)}
                                  </p>
                                  <p className="text-sm text-muted-foreground">
                                    {order.items.length} товар(ов)
                                  </p>
                                </div>

                                {order.trackingNumber && (
                                  <div className="flex items-center gap-2 text-sm text-muted-foreground justify-end">
                                    <Truck className="h-4 w-4" />
                                    <span>Трек: {order.trackingNumber}</span>
                                  </div>
                                )}
                              </div>
                            </div>

                            {/* Превью товаров */}
                            <div className="flex gap-2 mb-4">
                              {order.items.slice(0, 3).map((item, index) => (
                                <div key={index} className="flex items-center gap-2 text-sm">
                                  {item.image && (
                                    <img
                                      src={item.image}
                                      alt={item.name}
                                      className="w-8 h-8 rounded object-cover"
                                    />
                                  )}
                                  <span className="text-muted-foreground">
                                    {item.name} × {item.quantity}
                                  </span>
                                </div>
                              ))}
                              {order.items.length > 3 && (
                                <span className="text-sm text-muted-foreground">
                                  +{order.items.length - 3} еще
                                </span>
                              )}
                            </div>
                          </div>

                          <div className="flex gap-2">
                            <Button asChild size="sm">
                              <Link href={`/profile/orders/${order.id}`}>
                                <Eye className="mr-2 h-4 w-4" />
                                Подробнее
                              </Link>
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>

              {/* Пагинация */}
              {pagination.totalPages > 1 && (
                <div className="flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">
                    Показано {((pagination.page - 1) * pagination.limit) + 1} - {Math.min(pagination.page * pagination.limit, pagination.total)} из {pagination.total} заказов
                  </p>

                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setCurrentPage(currentPage - 1)}
                      disabled={currentPage === 1}
                    >
                      Назад
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setCurrentPage(currentPage + 1)}
                      disabled={currentPage >= pagination.totalPages}
                    >
                      Вперед
                    </Button>
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-8">
              <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">У вас пока нет заказов</h3>
              <p className="text-muted-foreground mb-4">
                Совершите первую покупку, чтобы увидеть историю заказов
              </p>
              <Button asChild>
                <Link href="/catalog">
                  Перейти в каталог
                </Link>
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
