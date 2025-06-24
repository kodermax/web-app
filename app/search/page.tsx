import Header from "@/src/components/header"
import Footer from "@/src/components/footer"
import SearchResultsPage from "@/src/features/products/components/search-results-page"
import Breadcrumbs from "@/src/components/breadcrumbs"
import type { Metadata } from "next"

interface SearchPageProps {
  searchParams: {
    q?: string
    category?: string
    brand?: string
    minPrice?: string
    maxPrice?: string
    sort?: string
  }
}

export async function generateMetadata({ searchParams }: SearchPageProps): Promise<Metadata> {
  const query = searchParams.q || ""

  return {
    title: query ? `Поиск: "${query}" - Eleganter` : "Поиск товаров - Eleganter",
    description: query
      ? `Результаты поиска по запросу "${query}". Найдите лучшие товары в каталоге Eleganter.`
      : "Поиск товаров в каталоге Eleganter. Найдите то, что ищете среди тысяч товаров.",
    openGraph: {
      title: query ? `Поиск: "${query}"` : "Поиск товаров",
      description: "Поиск товаров в интернет-магазине Eleganter",
    },
  }
}

export default function SearchPage({ searchParams }: SearchPageProps) {
  const query = searchParams.q || ""
  const filters = {
    category: searchParams.category,
    brand: searchParams.brand,
    minPrice: searchParams.minPrice ? Number.parseInt(searchParams.minPrice) : undefined,
    maxPrice: searchParams.maxPrice ? Number.parseInt(searchParams.maxPrice) : undefined,
    sort: searchParams.sort || "relevance",
  }

  const breadcrumbItems = [
    { label: "Главная", href: "/" },
    { label: "Поиск", href: "/search" },
  ]

  if (query) {
    breadcrumbItems.push({ label: `"${query}"`, href: `/search?q=${encodeURIComponent(query)}` })
  }

  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <Breadcrumbs items={breadcrumbItems} />
        <SearchResultsPage searchQuery={query} filters={filters} />
      </main>
      <Footer />
    </div>
  )
}
