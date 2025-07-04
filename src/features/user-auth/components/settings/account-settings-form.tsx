"use client"

import React from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { useTRPC } from "@/trpc/react"
import { updateAccountSettingsInput } from "@qco/web-validators/profile"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Separator } from "@/components/ui/separator"
import { Loader2, Save } from "lucide-react"

type AccountSettingsFormValues = {
    language: "ru" | "en"
    currency: "RUB" | "USD" | "EUR"
    timezone: string
    privacyLevel: "public" | "private" | "friends"
    twoFactorEnabled: boolean
}

type FormData = {
    language?: "ru" | "en"
    currency?: "RUB" | "USD" | "EUR"
    timezone?: string
    privacyLevel?: "public" | "private" | "friends"
    twoFactorEnabled?: boolean
}

const timezones = [
    { value: "Europe/Moscow", label: "Москва (UTC+3)" },
    { value: "Europe/London", label: "Лондон (UTC+0)" },
    { value: "America/New_York", label: "Нью-Йорк (UTC-5)" },
    { value: "Asia/Tokyo", label: "Токио (UTC+9)" },
]

export function AccountSettingsForm() {
    const trpc = useTRPC()
    const queryClient = useQueryClient()

    const { data: settings, isLoading } = useQuery(
        trpc.profile.getAccountSettings.queryOptions({})
    )

    const { mutate, isPending, error } = useMutation(
        trpc.profile.updateAccountSettings.mutationOptions({
            onSuccess: () => {
                queryClient.invalidateQueries(trpc.profile.getAccountSettings.queryFilter())
            },
        })
    )

    const form = useForm<FormData>({
        resolver: zodResolver(updateAccountSettingsInput),
        defaultValues: {
            language: "ru",
            currency: "RUB",
            timezone: "Europe/Moscow",
            privacyLevel: "private",
            twoFactorEnabled: false,
        },
    })

    // Обновляем значения формы когда данные загружены
    React.useEffect(() => {
        if (settings) {
            form.reset(settings)
        }
    }, [settings, form])

    const onSubmit = (data: FormData) => {
        mutate(data as AccountSettingsFormValues)
    }

    if (isLoading) {
        return (
            <Card>
                <CardHeader>
                    <CardTitle>Настройки аккаунта</CardTitle>
                    <CardDescription>Управляйте основными настройками вашего аккаунта</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center space-x-2">
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Загрузка настроек...</span>
                    </div>
                </CardContent>
            </Card>
        )
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Настройки аккаунта</CardTitle>
                <CardDescription>Управляйте основными настройками вашего аккаунта</CardDescription>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                        {error && (
                            <Alert variant="destructive">
                                <AlertDescription>{error.message}</AlertDescription>
                            </Alert>
                        )}

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <FormField
                                control={form.control}
                                name="language"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Язык</FormLabel>
                                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                                            <FormControl>
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Выберите язык" />
                                                </SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                                <SelectItem value="ru">Русский</SelectItem>
                                                <SelectItem value="en">English</SelectItem>
                                            </SelectContent>
                                        </Select>
                                        <FormDescription>
                                            Язык интерфейса сайта
                                        </FormDescription>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="currency"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Валюта</FormLabel>
                                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                                            <FormControl>
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Выберите валюту" />
                                                </SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                                <SelectItem value="RUB">Рубль (₽)</SelectItem>
                                                <SelectItem value="USD">Доллар ($)</SelectItem>
                                                <SelectItem value="EUR">Евро (€)</SelectItem>
                                            </SelectContent>
                                        </Select>
                                        <FormDescription>
                                            Валюта для отображения цен
                                        </FormDescription>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>

                        <FormField
                            control={form.control}
                            name="timezone"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Часовой пояс</FormLabel>
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Выберите часовой пояс" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            {timezones.map((tz) => (
                                                <SelectItem key={tz.value} value={tz.value}>
                                                    {tz.label}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    <FormDescription>
                                        Часовой пояс для корректного отображения времени
                                    </FormDescription>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <Separator />

                        <FormField
                            control={form.control}
                            name="privacyLevel"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Уровень приватности</FormLabel>
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Выберите уровень приватности" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            <SelectItem value="private">Приватный</SelectItem>
                                            <SelectItem value="friends">Только друзья</SelectItem>
                                            <SelectItem value="public">Публичный</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <FormDescription>
                                        Кто может видеть ваш профиль и активность
                                    </FormDescription>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="twoFactorEnabled"
                            render={({ field }) => (
                                <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                                    <div className="space-y-0.5">
                                        <FormLabel className="text-base">Двухфакторная аутентификация</FormLabel>
                                        <FormDescription>
                                            Дополнительная защита вашего аккаунта
                                        </FormDescription>
                                    </div>
                                    <FormControl>
                                        <Switch
                                            checked={field.value}
                                            onCheckedChange={field.onChange}
                                        />
                                    </FormControl>
                                </FormItem>
                            )}
                        />

                        <Button type="submit" disabled={isPending} className="w-full">
                            {isPending ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Сохранение...
                                </>
                            ) : (
                                <>
                                    <Save className="mr-2 h-4 w-4" />
                                    Сохранить настройки
                                </>
                            )}
                        </Button>
                    </form>
                </Form>
            </CardContent>
        </Card>
    )
} 