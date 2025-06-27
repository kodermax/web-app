import { RegisterForm } from "@/features/user-auth/components/register-form"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import type { Metadata } from "next"
import { Suspense } from "react"

export const metadata: Metadata = {
  title: "Регистрация | Eleganter",
  description: "Создайте новый аккаунт в Eleganter",
}

export default function RegisterPage() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <RegisterForm />
    </Suspense>
  )
}
