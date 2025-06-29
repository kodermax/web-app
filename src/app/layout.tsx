import type React from "react"
import type { Metadata } from "next"
import { Manrope } from "next/font/google"
import "./globals.css"
import MobileBottomNav from "@/components/mobile-bottom-nav"
import { TRPCReactProvider } from "@/trpc/react"
import { Toaster } from "@/components/ui/sonner"
import PWAProvider from "@/components/pwa/pwa-provider"

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  variable: "--font-manrope",
})

export const metadata: Metadata = {
  title: "Eleganter - Роскошный универмаг",
  description: "Эксклюзивная коллекция одежды, обуви, аксессуаров и косметики от ведущих мировых брендов",
  manifest: "/manifest.json",
  themeColor: "#000000",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Eleganter",
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
  },
  icons: {
    icon: [
      { url: "/icon-192x192.svg", sizes: "192x192", type: "image/svg+xml" },
      { url: "/icon-512x512.svg", sizes: "512x512", type: "image/svg+xml" },
    ],
    apple: [
      { url: "/icon-192x192.svg", sizes: "192x192", type: "image/svg+xml" },
    ],
  },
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
        <PWAProvider />
      </body>
    </html>
  )
}
