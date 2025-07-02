"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import Link from "next/link"
import { Button } from "@qco/ui/components/button"
import { Input } from "@qco/ui/components/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@qco/ui/components/card"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@qco/ui/components/form"
import { Eye, EyeOff, Loader2 } from "lucide-react"
import { loginSchema, type LoginFormValues } from "@qco/web-validators"
import { useAuth } from "../hooks/use-auth"
import { AuthError } from "./auth-error"
import React from "react"

export function LoginForm() {
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [authError, setAuthError] = useState<string | null>(null)
  const { signIn } = useAuth()

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  })

  // Очищаем ошибку при изменении полей
  const watchedFields = form.watch()
  React.useEffect(() => {
    if (authError) {
      setAuthError(null)
    }
  }, [watchedFields.email, watchedFields.password])

  const onSubmit = async (data: LoginFormValues) => {
    setIsLoading(true)
    setAuthError(null) // Очищаем предыдущую ошибку

    try {
      await signIn(data)
    } catch (error: any) {
      // Обрабатываем ошибку аутентификации
      if (error?.status === 403) {
        setAuthError("Пожалуйста, подтвердите ваш email перед входом в систему")
      } else {
        setAuthError("Неверный email или пароль. Пожалуйста, проверьте введенные данные и попробуйте снова")
      }
      // Добавляем небольшую задержку перед сбросом состояния загрузки
      await new Promise(resolve => setTimeout(resolve, 100))
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background py-12 px-4 sm:px-6 lg:px-8">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl font-bold text-center">Вход в аккаунт</CardTitle>
          <CardDescription className="text-center">
            Введите ваши данные для входа
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              {/* Отображение ошибки аутентификации */}
              <AuthError error={authError} />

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
                      <div className="relative">
                        <Input
                          type={showPassword ? "text" : "password"}
                          placeholder="Введите пароль"
                          disabled={isLoading}
                          {...field}
                        />
                        <button
                          type="button"
                          className="absolute inset-y-0 right-0 pr-3 flex items-center text-muted-foreground hover:text-foreground transition-colors"
                          onClick={() => setShowPassword(!showPassword)}
                          disabled={isLoading}
                        >
                          {showPassword ? (
                            <EyeOff className="h-4 w-4" />
                          ) : (
                            <Eye className="h-4 w-4" />
                          )}
                        </button>
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="flex items-center justify-between">
                <Link
                  href="/auth/forgot-password"
                  className="text-sm text-primary hover:text-primary/80 transition-colors font-medium"
                >
                  Забыли пароль?
                </Link>
              </div>

              <Button
                type="submit"
                className="w-full"
                disabled={isLoading}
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

              <div className="text-center">
                <span className="text-sm text-muted-foreground">
                  Нет аккаунта?{" "}
                  <Link
                    href="/auth/register"
                    className="text-primary hover:text-primary/80 font-medium transition-colors"
                  >
                    Зарегистрироваться
                  </Link>
                </span>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  )
}
