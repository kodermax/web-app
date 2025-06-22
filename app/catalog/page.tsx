import Header from "@/src/components/header"
import Footer from "@/src/components/footer"
import DetailedCatalogPage from "@/src/features/products/components/detailed-catalog-page"
import Breadcrumbs from "@/src/components/breadcrumbs"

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
