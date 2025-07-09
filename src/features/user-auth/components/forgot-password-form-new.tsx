"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import Link from "next/link"
import { Button } from "@qco/ui/components/button"
import { Input } from "@qco/ui/components/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@qco/ui/components/card"
import { Alert, AlertDescription } from "@qco/ui/components/alert"
import { Loader2, CheckCircle } from "lucide-react"
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@qco/ui/components/form"
import { passwordResetSchema, type PasswordResetFormValues } from "@qco/web-validators"
import { usePasswordReset } from "../hooks/use-password-reset"

export function ForgotPasswordFormNew() {
    const [isSubmitted, setIsSubmitted] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const { resetPassword } = usePasswordReset()

    const form = useForm<PasswordResetFormValues>({
        resolver: zodResolver(passwordResetSchema),
        defaultValues: {
            email: "",
        },
    })

    async function onSubmit(values: PasswordResetFormValues) {
        setIsLoading(true)
        setError(null)

        try {
            await resetPassword(values)
            setIsSubmitted(true)
        } catch (err: any) {
            setError(err.message || "Произошла ошибка при сбросе пароля")
        } finally {
            setIsLoading(false)
        }
    }

    if (isSubmitted) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 py-8 px-4 sm:px-6 lg:px-8">
                <Card className="w-full max-w-md shadow-xl">
                    <CardHeader className="space-y-2 text-center">
                        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
                            <CheckCircle className="h-6 w-6 text-green-600" />
                        </div>
                        <CardTitle className="text-2xl font-bold tracking-tight">
                            Проверьте вашу почту
                        </CardTitle>
                        <CardDescription className="text-muted-foreground">
                            Мы отправили инструкции по сбросу пароля на ваш email
                        </CardDescription>
                    </CardHeader>

                    <CardContent className="space-y-6">
                        <div className="text-center space-y-4">
                            <p className="text-sm text-muted-foreground">
                                Если вы не получили письмо, проверьте папку "Спам" или попробуйте еще раз
                            </p>

                            <div className="space-y-3">
                                <Button
                                    variant="outline"
                                    onClick={() => setIsSubmitted(false)}
                                    className="w-full"
                                >
                                    Отправить еще раз
                                </Button>

                                <Link href="/auth/login">
                                    <Button variant="ghost" className="w-full">
                                        Вернуться к входу
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        )
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 py-8 px-4 sm:px-6 lg:px-8">
            <Card className="w-full max-w-md shadow-xl">
                <CardHeader className="space-y-2 text-center">
                    <CardTitle className="text-2xl font-bold tracking-tight">
                        Забыли пароль?
                    </CardTitle>
                    <CardDescription className="text-muted-foreground">
                        Введите ваш email для сброса пароля
                    </CardDescription>
                </CardHeader>

                <CardContent className="space-y-6">
                    {error && (
                        <Alert variant="destructive">
                            <AlertDescription>{error}</AlertDescription>
                        </Alert>
                    )}

                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                            <FormField
                                control={form.control}
                                name="email"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Email</FormLabel>
                                        <FormControl>
                                            <Input
                                                type="email"
                                                placeholder="example@email.com"
                                                disabled={isLoading}
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormDescription>
                                            Введите адрес электронной почты, указанный при регистрации
                                        </FormDescription>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <Button
                                type="submit"
                                className="w-full"
                                disabled={isLoading}
                                size="lg"
                            >
                                {isLoading ? (
                                    <>
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                        Отправка...
                                    </>
                                ) : (
                                    "Отправить инструкции"
                                )}
                            </Button>
                        </form>
                    </Form>

                    <div className="text-center space-y-2">
                        <p className="text-sm text-muted-foreground">
                            Вспомнили пароль?{" "}
                            <Link
                                href="/auth/login"
                                className="text-primary hover:text-primary/80 font-medium transition-colors"
                            >
                                Войти
                            </Link>
                        </p>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
} 
