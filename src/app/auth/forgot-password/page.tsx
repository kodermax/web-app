import { ForgotPasswordForm } from "@/features/user-auth/components/forgot-password-form"
import { Suspense } from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Восстановление пароля | Eleganter",
  description: "Восстановите доступ к вашему аккаунту Eleganter",
}

export default function ForgotPasswordPage() {
  return (
    <Suspense fallback={<div>Загрузка...</div>}>
      <ForgotPasswordForm />
    </Suspense>
  )
}
