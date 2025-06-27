import { LoginForm } from "@/features/user-auth/components/login-form"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import type { Metadata } from "next"
import { Suspense } from "react"

export const metadata: Metadata = {
  title: "Вход в аккаунт | Eleganter",
  description: "Войдите в свой аккаунт Eleganter",
}

export default function LoginPage() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <LoginForm />
    </Suspense>
  )
}
