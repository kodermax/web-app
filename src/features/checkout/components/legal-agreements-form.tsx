"use client"

import { Card, CardContent } from "@qco/ui/components/card"
import { Checkbox } from "@qco/ui/components/checkbox"
import {
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@qco/ui/components/form"
import type { UseFormReturn } from "react-hook-form"

interface LegalAgreementsFormProps {
    form: UseFormReturn<any>
}

export function LegalAgreementsForm({ form }: LegalAgreementsFormProps) {
    return (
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
    )
} 
