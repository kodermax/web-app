"use client"

import React from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { useTRPC } from "@/trpc/react"
import { updateProfileInput } from "@qco/web-validators/profile"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Loader2, Save, User } from "lucide-react"

type ProfileFormValues = {
    firstName: string
    lastName: string
    phone?: string
}

type FormData = {
    firstName: string
    lastName: string
    phone?: string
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

    const { data: profile, isLoading } = useQuery(
        trpc.profile.getProfile.queryOptions({})
    )

    const { mutate, isPending, error } = useMutation(
        trpc.profile.updateProfile.mutationOptions({
            onSuccess: () => {
                queryClient.invalidateQueries(trpc.profile.getProfile.queryFilter())
            },
        })
    )

    const form = useForm<FormData>({
        resolver: zodResolver(updateProfileInput),
        defaultValues: {
            firstName: "",
            lastName: "",
            phone: "",
        },
    })

    // Обновляем значения формы когда данные загружены
    React.useEffect(() => {
        if (profile) {
            form.reset({
                firstName: (profile as any).firstName || "",
                lastName: (profile as any).lastName || "",
                phone: (profile as any).phone || "",
            })
        }
    }, [profile, form])

    const onSubmit = (data: FormData) => {
        mutate(data as ProfileFormValues)
    }

    if (isLoading) {
        return (
            <Card>
                <CardHeader>
                    <CardTitle>Настройки аккаунта</CardTitle>
                    <CardDescription>Управляйте основной информацией профиля</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center space-x-2">
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Загрузка профиля...</span>
                    </div>
                </CardContent>
            </Card>
        )
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Настройки аккаунта</CardTitle>
                <CardDescription>Управляйте основной информацией профиля</CardDescription>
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
                                name="firstName"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Имя</FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="Введите ваше имя"
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormDescription>
                                            Ваше имя для отображения в профиле
                                        </FormDescription>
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
                                            <Input
                                                placeholder="Введите вашу фамилию"
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormDescription>
                                            Ваша фамилия для отображения в профиле
                                        </FormDescription>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>

                        <FormField
                            control={form.control}
                            name="phone"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Номер телефона</FormLabel>
                                    <FormControl>
                                        <Input
                                            placeholder="+7 (999) 123-45-67"
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormDescription>
                                        Номер телефона для связи (необязательно)
                                    </FormDescription>
                                    <FormMessage />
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
                                    Сохранить изменения
                                </>
                            )}
                        </Button>
                    </form>
                </Form>
            </CardContent>
        </Card>
    )
} 