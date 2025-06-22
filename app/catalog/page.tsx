import Header from "@/src/components/header"
import Footer from "@/src/components/footer"
import EnhancedCatalogPage from "@/src/features/products/components/enhanced-catalog-page"
import Breadcrumbs from "@/src/components/breadcrumbs"

export default function Catalog() {
  const breadcrumbItems = [
    { label: "Главная", href: "/" },
    { label: "Каталог", href: "/catalog" },
  ]

  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <Breadcrumbs items={breadcrumbItems} />
        <EnhancedCatalogPage />
      </main>
      <Footer />
    </div>
  )
}
