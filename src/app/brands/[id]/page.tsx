import Header from "@/components/header"
import Footer from "@/components/footer"
import BrandDetailPage from "@/components/brand-detail-page"
import Breadcrumbs from "@/components/breadcrumbs"
import { getBrand } from "@/data/brands"
import { notFound } from "next/navigation"

interface BrandPageProps {
  params: {
    id: string
  }
}

export default function BrandPage({ params }: BrandPageProps) {
  const brand = getBrand(params.id)

  if (!brand) {
    notFound()
  }

  const breadcrumbItems = [
    { label: "Главная", href: "/" },
    { label: "Бренды", href: "/brands" },
    { label: brand.name, href: `/brands/${brand.id}` },
  ]

  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <Breadcrumbs items={breadcrumbItems} />
        <BrandDetailPage brand={brand} />
      </main>
      <Footer />
    </div>
  )
}
