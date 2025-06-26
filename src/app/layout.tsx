import type React from "react"
import type { Metadata } from "next"
import { Manrope } from "next/font/google"
import "./globals.css"
import MobileBottomNav from "@/components/mobile-bottom-nav"
import { TRPCReactProvider } from "@/trpc/react"
import { Toaster } from "@/components/ui/sonner"

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  variable: "--font-manrope",
})

export const metadata: Metadata = {
  title: "Eleganter - Роскошный универмаг",
  description: "Эксклюзивная коллекция одежды, обуви, аксессуаров и косметики от ведущих мировых брендов"
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html className={`${manrope.variable}`} lang="ru">
      <body className={`${manrope.className} pb-20 md:pb-0`}>
        <TRPCReactProvider>
          {children}
        </TRPCReactProvider>
        <MobileBottomNav />
        <Toaster />
      </body>
    </html>
  )
}
