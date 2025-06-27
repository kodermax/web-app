import { LoginForm } from "@/features/user-auth/components/login-form"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Вход в аккаунт | Eleganter",
  description: "Войдите в свой аккаунт Eleganter",
}

export default function LoginPage() {
  return <LoginForm />
}
