import Header from "@/components/header"
import Footer from "@/components/footer"
import DetailedCatalogPage from "@/features/products/components/detailed-catalog-page"
import Breadcrumbs from "@/components/breadcrumbs"

export default function CatalogPage() {
  const breadcrumbItems = [
    { label: "Главная", href: "/" },
    { label: "Каталог", href: "/catalog" },
  ]

  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <Breadcrumbs items={breadcrumbItems} />
        <DetailedCatalogPage title="Весь каталог" />
      </main>
      <Footer />
    </div>
  )
}
