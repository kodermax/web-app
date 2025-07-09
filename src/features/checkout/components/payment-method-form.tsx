"use client"

import { CreditCard, DollarSign } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@qco/ui/components/card"
import { Label } from "@qco/ui/components/label"
import { RadioGroup, RadioGroupItem } from "@qco/ui/components/radio-group"
import {
    FormControl,
    FormField,
    FormItem,
    FormMessage,
} from "@qco/ui/components/form"
import type { UseFormReturn } from "react-hook-form"

interface PaymentMethodFormProps {
    form: UseFormReturn<any>
}

export function PaymentMethodForm({ form }: PaymentMethodFormProps) {
    return (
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
                                        <RadioGroupItem value="cash-on-delivery" id="cash-on-delivery" className="mt-1" />
                                        <div className="flex-1">
                                            <div className="flex items-center gap-2 mb-1">
                                                <DollarSign className="h-5 w-5" />
                                                <Label htmlFor="cash-on-delivery" className="font-medium cursor-pointer">
                                                    Наличные курьеру
                                                </Label>
                                            </div>
                                            <p className="text-sm text-muted-foreground">Оплата наличными при получении заказа</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start space-x-3 p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                                        <RadioGroupItem value="card-on-delivery" id="card-on-delivery" className="mt-1" />
                                        <div className="flex-1">
                                            <div className="flex items-center gap-2 mb-1">
                                                <CreditCard className="h-5 w-5" />
                                                <Label htmlFor="card-on-delivery" className="font-medium cursor-pointer">
                                                    Банковской картой курьеру
                                                </Label>
                                            </div>
                                            <p className="text-sm text-muted-foreground">Оплата картой при получении заказа</p>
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
    )
} 
