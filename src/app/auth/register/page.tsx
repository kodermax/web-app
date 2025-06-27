import { RegisterForm } from "@/features/user-auth/components/register-form"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Регистрация | Eleganter",
  description: "Создайте новый аккаунт в Eleganter",
}

export default function RegisterPage() {
  return <RegisterForm />
}
