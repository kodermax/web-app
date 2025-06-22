import Header from "@/src/components/header"
import Footer from "@/src/components/footer"
import DetailedCatalogPage from "@/src/features/products/components/detailed-catalog-page"
import Breadcrumbs from "@/src/components/breadcrumbs"

interface SearchPageProps {
  searchParams: {
    q?: string
  }
}

export default function SearchPage({ searchParams }: SearchPageProps) {
  const query = searchParams.q || ""

  const breadcrumbItems = [
    { label: "Главная", href: "/" },
    { label: "Поиск", href: "/search" },
  ]

  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <Breadcrumbs items={breadcrumbItems} />
        <DetailedCatalogPage searchQuery={query} title={query ? `Поиск: "${query}"` : "Поиск товаров"} />
      </main>
      <Footer />
    </div>
  )
}
