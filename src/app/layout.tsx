import type React from "react"
import type { Metadata, Viewport } from "next"
import { Manrope } from "next/font/google"
import "./globals.css"
import MobileBottomNav from "@/components/mobile-bottom-nav"
import { TRPCReactProvider } from "@/trpc/react"
import { Toaster } from "@/components/ui/sonner"
import PWAProvider from "@/components/pwa/pwa-provider"
import CapacitorProvider from "@/components/capacitor/capacitor-provider"
import Header from "@/components/header"

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  variable: "--font-manrope",
})

export const metadata: Metadata = {
  title: "Eleganter - Роскошный универмаг",
  description: "Эксклюзивная коллекция одежды, обуви, аксессуаров и косметики от ведущих мировых брендов",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Eleganter",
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

export const viewport: Viewport = {
  themeColor: "white",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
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
          <CapacitorProvider>
            <Header />
            {children}
          </CapacitorProvider>
          <MobileBottomNav />
        </TRPCReactProvider>
        <Toaster />
        <PWAProvider />
        <script src="/sw-cleanup.js" async />
      </body>
    </html>
  )
}
