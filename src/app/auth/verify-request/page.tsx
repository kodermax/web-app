import Link from "next/link"
import { Button } from "@qco/ui/components/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@qco/ui/components/card"
import { Mail, ArrowLeft, CheckCircle } from "lucide-react"

export default function VerifyRequestPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-background p-4 sm:p-6 lg:p-8">
            <div className="w-full max-w-md mx-auto">
                <Card className="w-full">
                    <CardHeader className="space-y-1 px-4 sm:px-6 pt-6 pb-4 text-center">
                        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                            <Mail className="h-8 w-8 text-primary" />
                        </div>
                        <CardTitle className="text-xl sm:text-2xl font-semibold">Проверьте ваш email</CardTitle>
                        <CardDescription className="text-sm sm:text-base">
                            Мы отправили ссылку для подтверждения на ваш email адрес
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="px-4 sm:px-6 pb-6">
                        <div className="space-y-6">
                            <div className="text-center space-y-4">
                                <div className="flex items-center justify-center space-x-2 text-sm text-muted-foreground">
                                    <CheckCircle className="h-4 w-4 text-green-500" />
                                    <span>Ссылка отправлена успешно</span>
                                </div>

                                <div className="text-xs sm:text-sm text-muted-foreground space-y-2">
                                    <p>
                                        Перейдите по ссылке в письме, чтобы подтвердить ваш email адрес и завершить регистрацию.
                                    </p>
                                    <p>
                                        Если вы не видите письмо, проверьте папку "Спам" или "Нежелательная почта".
                                    </p>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <Button className="w-full h-10 sm:h-12 text-sm sm:text-base" asChild>
                                    <Link href="/auth/login">
                                        Перейти к входу
                                    </Link>
                                </Button>

                                <Button variant="outline" className="w-full h-10 text-sm" asChild>
                                    <Link href="/auth/register">
                                        Зарегистрироваться с другим email
                                    </Link>
                                </Button>
                            </div>

                            <div className="text-center">
                                <div className="text-xs sm:text-sm text-muted-foreground">
                                    Не получили письмо?{" "}
                                    <Button variant="link" className="p-0 h-auto text-xs sm:text-sm" asChild>
                                        <Link href="/auth/register">
                                            Попробуйте зарегистрироваться снова
                                        </Link>
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Footer */}
                <div className="text-center mt-6 sm:mt-8 px-4">
                    <Link
                        href="/"
                        className="inline-flex items-center text-xs sm:text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Вернуться на главную
                    </Link>
                </div>
            </div>
        </div>
    )
} 
