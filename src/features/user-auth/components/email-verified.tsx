"use client"

import Link from "next/link"
import { Button } from "@qco/ui/components/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@qco/ui/components/card"
import { CheckCircle, ArrowRight, Mail } from "lucide-react"

export function EmailVerified() {
    return (
        <div className="flex min-h-screen-content items-center justify-center bg-white px-2 py-12 flex-col">
            <Card className="w-full max-w-md shadow-lg border border-slate-200 rounded-2xl bg-white">
                <CardHeader className="space-y-2 text-center">
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                        <CheckCircle className="h-8 w-8 text-green-600" />
                    </div>
                    <CardTitle className="text-2xl font-bold text-green-700">Почта подтверждена</CardTitle>
                    <CardDescription className="text-base">
                        Ваш email успешно подтверждён. Теперь вы можете войти в аккаунт.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="text-center space-y-4">
                        <div className="flex items-center justify-center space-x-2 text-sm text-muted-foreground">
                            <Mail className="h-4 w-4" />
                            <span>Подтверждение завершено</span>
                        </div>
                        <div className="text-xs sm:text-sm text-muted-foreground space-y-2">
                            <p>
                                Отлично! Ваш аккаунт теперь полностью активирован. Вы можете войти в систему, используя ваш email и пароль.
                            </p>
                            <p>
                                Спасибо за регистрацию в нашем сервисе!
                            </p>
                        </div>
                    </div>
                    <div className="space-y-4">
                        <Button className="w-full h-11 text-base font-semibold" asChild>
                            <Link href="/auth/login">
                                <ArrowRight className="mr-2 h-5 w-5" />
                                Войти в систему
                            </Link>
                        </Button>
                        <Button variant="outline" className="w-full h-11 text-base" asChild>
                            <Link href="/">
                                Перейти на главную
                            </Link>
                        </Button>
                    </div>
                    <div className="text-center">
                        <div className="text-xs sm:text-sm text-muted-foreground">
                            Нужна помощь?{" "}
                            <Button variant="link" className="p-0 h-auto text-xs sm:text-sm" asChild>
                                <Link href="/help">
                                    Обратитесь в поддержку
                                </Link>
                            </Button>
                        </div>
                    </div>
                </CardContent>
            </Card>
            {/* Footer */}
            <div className="text-center mt-8 px-4">
                <p className="text-xs sm:text-sm text-muted-foreground">
                    Добро пожаловать в наше сообщество! 🎉
                </p>
            </div>
        </div>
    )
} 
