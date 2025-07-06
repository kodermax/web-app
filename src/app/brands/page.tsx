'use client'
import { Suspense } from "react"
import Footer from "@/components/footer"
import Breadcrumbs from "@/components/breadcrumbs"
import { BrandsByCategory, BrandsNavigation, BrandsPageHeader } from "@/features/brands"

export default function BrandsPage() {
  const breadcrumbItems = [
    { label: "Главная", href: "/" },
    { label: "Бренды", href: "/brands" },
  ]

  return (
    <div className="min-h-screen">
      <main className="container mx-auto px-4 py-8">
        <Breadcrumbs items={breadcrumbItems} />
        <BrandsPageHeader
          title="Бренды для женщин"
          description="Откройте для себя мир роскошных брендов и эксклюзивных коллекций для женщин"
        />
        <div className="mb-8">
          <BrandsNavigation />
        </div>
        <Suspense fallback={<div>Loading...</div>}>
          <BrandsByCategory
            categorySlug="zhenschinam"
            limit={12}
            showViewAll={false}
            showHeader={false}
          />
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}
