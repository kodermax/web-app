"use client"

import { CreditCard } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
    FormControl,
    FormField,
    FormItem,
    FormMessage,
} from "@/components/ui/form"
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
    )
} 