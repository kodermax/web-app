"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import Link from "next/link"
import { Button } from "@qco/ui/components/button"
import { Input } from "@qco/ui/components/input"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@qco/ui/components/form"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@qco/ui/components/card"
import { Checkbox } from "@qco/ui/components/checkbox"
import { Alert, AlertDescription } from "@qco/ui/components/alert"
import { Eye, EyeOff, Loader2, AlertCircle } from "lucide-react"
import { registerSchema, type RegisterFormValues } from "@qco/web-validators"
import { useAuth } from "../hooks/use-auth"

export function RegisterForm() {
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const { signUp } = useAuth()

  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      agreeToTerms: false,
    },
  })

  const onSubmit = async (data: RegisterFormValues) => {
    setIsLoading(true)
    setError(null)

    try {
      const result = await signUp(data)
      if (!result.success && result.error) {
        setError(result.error)
      }
    } catch (err: any) {
      setError(err.message || "Произошла ошибка при регистрации")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen-content flex items-center justify-center bg-background p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-md mx-auto">
        <Card className="w-full">
          <CardHeader className="space-y-1 px-4 sm:px-6 pt-6 pb-4">
            <CardTitle className="text-xl sm:text-2xl font-semibold text-center">Регистрация</CardTitle>
            <CardDescription className="text-center text-sm sm:text-base">Заполните форму для создания аккаунта</CardDescription>
          </CardHeader>
          <CardContent className="px-4 sm:px-6 pb-6">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 sm:space-y-6">
                {error && (
                  <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription className="text-sm">
                      {error}
                    </AlertDescription>
                  </Alert>
                )}
                <FormField
                  control={form.control}
                  name="firstName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm sm:text-base">Имя *</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Иван"
                          className="h-10 sm:h-12 text-sm sm:text-base"
                          {...field}
                          disabled={isLoading}
                        />
                      </FormControl>
                      <FormMessage className="text-xs sm:text-sm" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="lastName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm sm:text-base">Фамилия (необязательно)</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Иванов"
                          className="h-10 sm:h-12 text-sm sm:text-base"
                          {...field}
                          disabled={isLoading}
                        />
                      </FormControl>
                      <FormMessage className="text-xs sm:text-sm" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm sm:text-base">Email *</FormLabel>
                      <FormControl>
                        <Input
                          type="email"
                          placeholder="ваш.email@пример.com"
                          className="h-10 sm:h-12 text-sm sm:text-base"
                          {...field}
                          disabled={isLoading}
                        />
                      </FormControl>
                      <FormMessage className="text-xs sm:text-sm" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm sm:text-base">Пароль *</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Input
                            type={showPassword ? "text" : "password"}
                            placeholder="••••••••"
                            className="h-10 sm:h-12 text-sm sm:text-base pr-10"
                            {...field}
                            disabled={isLoading}
                          />
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="absolute right-0 top-0 h-full px-2 sm:px-3 hover:bg-transparent"
                            onClick={() => setShowPassword(!showPassword)}
                            disabled={isLoading}
                          >
                            {showPassword ? <EyeOff className="h-4 w-4 text-muted-foreground" /> : <Eye className="h-4 w-4 text-muted-foreground" />}
                            <span className="sr-only">{showPassword ? "Скрыть пароль" : "Показать пароль"}</span>
                          </Button>
                        </div>
                      </FormControl>
                      <FormMessage className="text-xs sm:text-sm" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="agreeToTerms"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                      <FormControl>
                        <Checkbox
                          checked={field.value}
                          onCheckedChange={field.onChange}
                          disabled={isLoading}
                          className="mt-0.5 sm:mt-1"
                        />
                      </FormControl>
                      <div className="space-y-1 leading-none">
                        <FormLabel className="text-xs sm:text-sm">
                          Я согласен с{" "}
                          <Link href="/terms" className="text-primary underline underline-offset-4 hover:text-primary/80">
                            условиями использования
                          </Link>{" "}
                          и{" "}
                          <Link href="/privacy" className="text-primary underline underline-offset-4 hover:text-primary/80">
                            политикой конфиденциальности
                          </Link>
                        </FormLabel>
                        <FormMessage className="text-xs sm:text-sm" />
                      </div>
                    </FormItem>
                  )}
                />

                <Button
                  type="submit"
                  className="w-full h-10 sm:h-12 text-sm sm:text-base"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      <span className="hidden sm:inline">Создание аккаунта...</span>
                      <span className="sm:hidden">Создание...</span>
                    </>
                  ) : (
                    "Создать аккаунт"
                  )}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center mt-6 sm:mt-8 px-4">
          <p className="text-xs sm:text-sm text-muted-foreground">
            Уже есть аккаунт?{" "}
            <Link
              href="/auth/login"
              className="font-medium text-primary hover:text-primary/80 transition-colors"
            >
              Войти в систему
            </Link>
          </p>
          <p className="text-xs sm:text-sm text-muted-foreground mt-2">
            <Link href="/" className="underline underline-offset-4 hover:text-foreground">
              Вернуться на главную
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
