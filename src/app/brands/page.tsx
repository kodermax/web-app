'use client'
import { Suspense } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import Breadcrumbs from "@/components/breadcrumbs"
import { BrandsListPage } from "@/features/brands"

export default function BrandsPage() {
  const breadcrumbItems = [
    { label: "Главная", href: "/" },
    { label: "Бренды", href: "/brands" },
  ]

  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <Breadcrumbs items={breadcrumbItems} />
        <Suspense fallback={<div>Loading...</div>}>
          <BrandsListPage />
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}
