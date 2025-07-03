import type React from "react"
import { Manrope } from "next/font/google"

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  variable: "--font-manrope",
})

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen flex-col items-center p-4">
      <div className="w-full max-w-md ">
        {children}
      </div>
    </div>
  )
}
