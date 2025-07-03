"use client"

import { Truck, CalendarIcon, Clock } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import {
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { format } from "date-fns"
import { ru } from "date-fns/locale"
import { cn } from "@/lib/utils"
import type { UseFormReturn } from "react-hook-form"

interface ShippingMethod {
    id: string
    name: string
    description: string
    price: number
    estimatedDelivery: string
}

interface ShippingMethodFormProps {
    form: UseFormReturn<any>
    shippingMethods: ShippingMethod[]
}

export function ShippingMethodForm({ form, shippingMethods }: ShippingMethodFormProps) {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Truck className="h-5 w-5" />
                    Способ доставки
                </CardTitle>
                <CardDescription>Выберите удобный способ получения заказа</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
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

                {/* Поля для даты и времени доставки (только для курьера) */}
                {form.watch("shippingMethod") === "courier" && (
                    <div className="space-y-4 pt-4 border-t">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <FormField
                                control={form.control}
                                name="deliveryDate"
                                render={({ field }) => (
                                    <FormItem className="flex flex-col">
                                        <FormLabel className="flex items-center gap-2">
                                            <CalendarIcon className="h-4 w-4" />
                                            Дата доставки
                                        </FormLabel>
                                        <Popover>
                                            <PopoverTrigger asChild>
                                                <FormControl>
                                                    <Button
                                                        variant="outline"
                                                        className={cn(
                                                            "w-full pl-3 text-left font-normal",
                                                            !field.value && "text-muted-foreground"
                                                        )}
                                                    >
                                                        {field.value ? (
                                                            format(field.value, "PPP", { locale: ru })
                                                        ) : (
                                                            <span>Выберите дату</span>
                                                        )}
                                                        <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                                    </Button>
                                                </FormControl>
                                            </PopoverTrigger>
                                            <PopoverContent className="w-auto p-0" align="start">
                                                <Calendar
                                                    mode="single"
                                                    selected={field.value}
                                                    onSelect={field.onChange}
                                                    disabled={(date) => {
                                                        const today = new Date()
                                                        today.setHours(0, 0, 0, 0)
                                                        return date < today
                                                    }}
                                                    initialFocus
                                                />
                                            </PopoverContent>
                                        </Popover>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="deliveryTimeSlot"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="flex items-center gap-2">
                                            <Clock className="h-4 w-4" />
                                            Время доставки
                                        </FormLabel>
                                        <Select onValueChange={field.onChange} value={field.value}>
                                            <FormControl>
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Выберите время" />
                                                </SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                                <SelectItem value="09:00-12:00">09:00 - 12:00</SelectItem>
                                                <SelectItem value="12:00-15:00">12:00 - 15:00</SelectItem>
                                                <SelectItem value="15:00-18:00">15:00 - 18:00</SelectItem>
                                                <SelectItem value="18:00-21:00">18:00 - 21:00</SelectItem>
                                            </SelectContent>
                                        </Select>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>
                        <FormField
                            control={form.control}
                            name="deliveryInstructions"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Дополнительные инструкции для доставки</FormLabel>
                                    <FormControl>
                                        <Textarea
                                            placeholder="Например: позвонить за 15 минут до доставки, код домофона, этаж и т.д."
                                            className="resize-none"
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormDescription>
                                        Укажите любые дополнительные инструкции для курьера
                                    </FormDescription>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>
                )}
            </CardContent>
        </Card>
    )
} 