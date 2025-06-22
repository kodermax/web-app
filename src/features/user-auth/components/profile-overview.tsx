"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Edit, Save, X, ShoppingBag, Heart, MapPin, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"

const profileSchema = z.object({
  firstName: z.string().min(2, "Имя должно содержать минимум 2 символа"),
  lastName: z.string().min(2, "Фамилия должна содержать минимум 2 символа"),
  email: z.string().email("Введите корректный email"),
  phone: z.string().min(10, "Введите корректный номер телефона"),
  birthDate: z.string().optional(),
  gender: z.string().optional(),
})

type ProfileFormData = z.infer<typeof profileSchema>

const recentOrders = [
  {
    id: "ORD-2024-001",
    date: "15 декабря 2024",
    total: 89000,
    status: "Доставлен",
    items: 2,
  },
  {
    id: "ORD-2024-002",
    date: "10 декабря 2024",
    total: 156000,
    status: "В пути",
    items: 1,
  },
  {
    id: "ORD-2024-003",
    date: "5 декабря 2024",
    total: 45000,
    status: "Доставлен",
    items: 3,
  },
]

const stats = [
  {
    label: "Всего заказов",
    value: "24",
    icon: ShoppingBag,
    color: "text-blue-600",
  },
  {
    label: "Избранные товары",
    value: "12",
    icon: Heart,
    color: "text-red-600",
  },
  {
    label: "Адреса доставки",
    value: "3",
    icon: MapPin,
    color: "text-green-600",
  },
  {
    label: "Бонусные баллы",
    value: "1,250",
    icon: Star,
    color: "text-yellow-600",
  },
]

export default function ProfileOverview() {
  const [isEditing, setIsEditing] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const form = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      firstName: "Анна",
      lastName: "Иванова",
      email: "anna.ivanova@email.com",
      phone: "+7 (999) 123-45-67",
      birthDate: "1990-05-15",
      gender: "female",
    },
  })

  const onSubmit = async (data: ProfileFormData) => {
    setIsSubmitting(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))
    console.log("Profile updated:", data)
    setIsSubmitting(false)
    setIsEditing(false)
  }

  const handleCancel = () => {
    form.reset()
    setIsEditing(false)
  }

  return (
    <div className="space-y-8">
      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.label}>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg bg-gray-100 ${stat.color}`}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-xs text-muted-foreground">{stat.label}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Personal Information */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Личная информация</CardTitle>
            {!isEditing ? (
              <Button variant="outline" size="sm" onClick={() => setIsEditing(true)}>
                <Edit className="h-4 w-4 mr-2" />
                Редактировать
              </Button>
            ) : (
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={handleCancel}>
                  <X className="h-4 w-4 mr-2" />
                  Отмена
                </Button>
                <Button size="sm" onClick={form.handleSubmit(onSubmit)} disabled={isSubmitting}>
                  <Save className="h-4 w-4 mr-2" />
                  {isSubmitting ? "Сохранение..." : "Сохранить"}
                </Button>
              </div>
            )}
          </CardHeader>
          <CardContent>
            {!isEditing ? (
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Имя</label>
                  <p className="text-sm">
                    {form.getValues("firstName")} {form.getValues("lastName")}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Email</label>
                  <p className="text-sm">{form.getValues("email")}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Телефон</label>
                  <p className="text-sm">{form.getValues("phone")}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Дата рождения</label>
                  <p className="text-sm">{form.getValues("birthDate") || "Не указана"}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Пол</label>
                  <p className="text-sm">{form.getValues("gender") === "female" ? "Женский" : "Мужской"}</p>
                </div>
              </div>
            ) : (
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="firstName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Имя</FormLabel>
                          <FormControl>
                            <Input {...field} />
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
                          <FormLabel>Фамилия</FormLabel>
                          <FormControl>
                            <Input {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <Input type="email" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Телефон</FormLabel>
                        <FormControl>
                          <Input {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="birthDate"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Дата рождения</FormLabel>
                        <FormControl>
                          <Input type="date" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="gender"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Пол</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Выберите пол" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="female">Женский</SelectItem>
                            <SelectItem value="male">Мужской</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </form>
              </Form>
            )}
          </CardContent>
        </Card>

        {/* Recent Orders */}
        <Card>
          <CardHeader>
            <CardTitle>Последние заказы</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentOrders.map((order) => (
                <div key={order.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="space-y-1">
                    <p className="font-medium text-sm">{order.id}</p>
                    <p className="text-xs text-muted-foreground">{order.date}</p>
                    <p className="text-xs text-muted-foreground">{order.items} товар(ов)</p>
                  </div>
                  <div className="text-right space-y-1">
                    <p className="font-semibold text-sm">{order.total.toLocaleString("ru-RU")} ₽</p>
                    <Badge variant={order.status === "Доставлен" ? "default" : "secondary"}>{order.status}</Badge>
                  </div>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4">
              Посмотреть все заказы
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Loyalty Program */}
      <Card>
        <CardHeader>
          <CardTitle>Программа лояльности LUXE</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="font-semibold">
                Статус: <span className="text-yellow-600">Золотой</span>
              </p>
              <p className="text-sm text-muted-foreground">До статуса Платиновый осталось 2,750 баллов</p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold">1,250</p>
              <p className="text-sm text-muted-foreground">бонусных баллов</p>
            </div>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
            <div className="bg-yellow-600 h-2 rounded-full" style={{ width: "33%" }} />
          </div>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-sm font-medium">Серебряный</p>
              <p className="text-xs text-muted-foreground">0 - 1,000</p>
            </div>
            <div>
              <p className="text-sm font-medium text-yellow-600">Золотой</p>
              <p className="text-xs text-muted-foreground">1,000 - 4,000</p>
            </div>
            <div>
              <p className="text-sm font-medium">Платиновый</p>
              <p className="text-xs text-muted-foreground">4,000+</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
