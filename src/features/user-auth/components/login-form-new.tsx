"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { Button } from "@qco/ui/components/button"
import { Input } from "@qco/ui/components/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@qco/ui/components/card"
import { Alert, AlertDescription } from "@qco/ui/components/alert"
import { Loader2 } from "lucide-react"
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@qco/ui/components/form"
import { loginSchema, type LoginFormValues } from "@qco/web-validators"
import { useAuth } from "../hooks/use-auth"
import { PasswordInput } from "./password-input"

export function LoginFormNew() {
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const { signIn } = useAuth()
    const searchParams = useSearchParams()
    const redirectTo = searchParams.get("redirect")

    const form = useForm<LoginFormValues>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: "",
            password: "",
        },
    })

    async function onSubmit(values: LoginFormValues) {
        setIsLoading(true)
        setError(null)

        try {
            await signIn(values)
        } catch (err: any) {
            setError(err.message || "Произошла ошибка при входе")
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 py-8 px-4 sm:px-6 lg:px-8">
            <Card className="w-full max-w-md shadow-xl">
                <CardHeader className="space-y-2 text-center">
                    <CardTitle className="text-2xl font-bold tracking-tight">
                        Вход в аккаунт
                    </CardTitle>
                    <CardDescription className="text-muted-foreground">
                        {redirectTo
                            ? `Для доступа к ${redirectTo} необходимо войти в систему`
                            : "Введите ваши данные для входа"
                        }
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
                                            Введите ваш адрес электронной почты
                                        </FormDescription>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="password"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Пароль</FormLabel>
                                        <FormControl>
                                            <PasswordInput
                                                placeholder="Введите пароль"
                                                disabled={isLoading}
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormDescription>
                                            Введите ваш пароль
                                        </FormDescription>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <div className="flex items-center justify-end">
                                <Link
                                    href="/auth/forgot-password"
                                    className="text-sm text-primary hover:text-primary/80 transition-colors"
                                >
                                    Забыли пароль?
                                </Link>
                            </div>

                            <Button
                                type="submit"
                                className="w-full"
                                disabled={isLoading}
                                size="lg"
                            >
                                {isLoading ? (
                                    <>
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                        Вход...
                                    </>
                                ) : (
                                    "Войти"
                                )}
                            </Button>
                        </form>
                    </Form>

                    <div className="text-center space-y-2">
                        <p className="text-sm text-muted-foreground">
                            Нет аккаунта?{" "}
                            <Link
                                href="/auth/register"
                                className="text-primary hover:text-primary/80 font-medium transition-colors"
                            >
                                Зарегистрироваться
                            </Link>
                        </p>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
} 
