"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Package, Truck, CheckCircle, Clock, Eye } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const orders = [
  {
    id: "ORD-2024-001",
    date: "15 декабря 2024",
    total: 89000,
    status: "delivered",
    statusText: "Доставлен",
    items: [
      {
        id: "1",
        name: "Элегантное черное платье",
        brand: "CHANEL",
        price: 89000,
        image: "/placeholder.svg?height=80&width=80",
        quantity: 1,
      },
    ],
    trackingNumber: "RU123456789",
  },
  {
    id: "ORD-2024-002",
    date: "10 декабря 2024",
    total: 156000,
    status: "shipping",
    statusText: "В пути",
    items: [
      {
        id: "2",
        name: "Кожаная сумка",
        brand: "HERMÈS",
        price: 156000,
        image: "/placeholder.svg?height=80&width=80",
        quantity: 1,
      },
    ],
    trackingNumber: "RU987654321",
    estimatedDelivery: "18 декабря 2024",
  },
  {
    id: "ORD-2024-003",
    date: "5 декабря 2024",
    total: 70000,
    status: "delivered",
    statusText: "Доставлен",
    items: [
      {
        id: "3",
        name: "Шелковый шарф",
        brand: "GUCCI",
        price: 25000,
        image: "/placeholder.svg?height=80&width=80",
        quantity: 1,
      },
      {
        id: "4",
        name: "Золотые серьги",
        brand: "TIFFANY & CO.",
        price: 45000,
        image: "/placeholder.svg?height=80&width=80",
        quantity: 1,
      },
    ],
    trackingNumber: "RU456789123",
  },
  {
    id: "ORD-2024-004",
    date: "1 декабря 2024",
    total: 67000,
    status: "processing",
    statusText: "Обрабатывается",
    items: [
      {
        id: "5",
        name: "Классические туфли",
        brand: "LOUBOUTIN",
        price: 67000,
        image: "/placeholder.svg?height=80&width=80",
        quantity: 1,
      },
    ],
  },
]

const getStatusIcon = (status: string) => {
  switch (status) {
    case "processing":
      return <Clock className="h-4 w-4" />
    case "shipping":
      return <Truck className="h-4 w-4" />
    case "delivered":
      return <CheckCircle className="h-4 w-4" />
    default:
      return <Package className="h-4 w-4" />
  }
}

const getStatusColor = (status: string) => {
  switch (status) {
    case "processing":
      return "bg-yellow-100 text-yellow-800"
    case "shipping":
      return "bg-blue-100 text-blue-800"
    case "delivered":
      return "bg-green-100 text-green-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

export default function OrdersHistory() {
  const [selectedTab, setSelectedTab] = useState("all")

  const filteredOrders = orders.filter((order) => {
    if (selectedTab === "all") return true
    return order.status === selectedTab
  })

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">История заказов</h2>
        <p className="text-muted-foreground">Отслеживайте статус ваших заказов</p>
      </div>

      <Tabs value={selectedTab} onValueChange={setSelectedTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="all">Все заказы</TabsTrigger>
          <TabsTrigger value="processing">Обрабатываются</TabsTrigger>
          <TabsTrigger value="shipping">В пути</TabsTrigger>
          <TabsTrigger value="delivered">Доставлены</TabsTrigger>
        </TabsList>

        <TabsContent value={selectedTab} className="space-y-4 mt-6">
          {filteredOrders.length === 0 ? (
            <Card>
              <CardContent className="text-center py-12">
                <Package className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                <p className="text-gray-500">Заказы не найдены</p>
              </CardContent>
            </Card>
          ) : (
            filteredOrders.map((order) => (
              <Card key={order.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-lg">{order.id}</CardTitle>
                      <p className="text-sm text-muted-foreground">{order.date}</p>
                    </div>
                    <div className="text-right">
                      <Badge className={getStatusColor(order.status)}>
                        {getStatusIcon(order.status)}
                        <span className="ml-1">{order.statusText}</span>
                      </Badge>
                      <p className="text-lg font-semibold mt-1">{order.total.toLocaleString("ru-RU")} ₽</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {/* Order Items */}
                    <div className="space-y-3">
                      {order.items.map((item) => (
                        <div key={item.id} className="flex items-center gap-4">
                          <div className="relative w-16 h-16 bg-gray-100 rounded-md overflow-hidden">
                            <Image
                              src={item.image || "/placeholder.svg"}
                              alt={item.name}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div className="flex-1">
                            <Link href={`/products/${item.id}`} className="font-medium hover:underline">
                              {item.name}
                            </Link>
                            <p className="text-sm text-muted-foreground">{item.brand}</p>
                            <p className="text-sm">
                              {item.price.toLocaleString("ru-RU")} ₽ × {item.quantity}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Order Details */}
                    {order.trackingNumber && (
                      <div className="flex items-center justify-between pt-4 border-t">
                        <div>
                          <p className="text-sm font-medium">Номер отслеживания</p>
                          <p className="text-sm text-muted-foreground">{order.trackingNumber}</p>
                          {order.estimatedDelivery && (
                            <p className="text-sm text-muted-foreground">
                              Ожидаемая доставка: {order.estimatedDelivery}
                            </p>
                          )}
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4 mr-2" />
                            Детали
                          </Button>
                          {order.status === "shipping" && (
                            <Button size="sm">
                              <Truck className="h-4 w-4 mr-2" />
                              Отследить
                            </Button>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
