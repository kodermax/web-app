'use client'
import { Suspense } from "react"
import Footer from "@/components/footer"
import Breadcrumbs from "@/components/breadcrumbs"
import { BrandsAlphabetical, BrandsNavigation } from "@/features/brands"

export default function BrandsPage() {
  const breadcrumbItems = [
    { label: "Главная", href: "/" },
    { label: "Бренды", href: "/brands" },
  ]

  return (
    <div className="min-h-screen">
      <main className="container mx-auto px-4 py-8">
        <Breadcrumbs items={breadcrumbItems} />

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-center mb-4">
            Все бренды
          </h1>
          <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-6">
            Откройте для себя мир роскошных брендов и эксклюзивных коллекций
          </p>

          <BrandsNavigation className="max-w-md mx-auto" />
        </div>

        <Suspense fallback={<div>Loading...</div>}>
          <BrandsAlphabetical />
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}
