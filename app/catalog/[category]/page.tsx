import Header from "@/src/components/header"
import Footer from "@/src/components/footer"
import EnhancedCatalogPage from "@/src/features/products/components/enhanced-catalog-page"
import Breadcrumbs from "@/src/components/breadcrumbs"

interface CategoryPageProps {
  params: {
    category: string
  }
}

export default function CategoryPage({ params }: CategoryPageProps) {
  const { category } = params

  const categoryName = getCategoryName(category)

  const breadcrumbItems = [
    { label: "Главная", href: "/" },
    { label: "Каталог", href: "/catalog" },
    { label: categoryName, href: `/catalog/${category}` },
  ]

  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <Breadcrumbs items={breadcrumbItems} />
        <EnhancedCatalogPage categorySlug={category} />
      </main>
      <Footer />
    </div>
  )
}

function getCategoryName(slug: string): string {
  const categoryMap: Record<string, string> = {
    women: "Женщинам",
    men: "Мужчинам",
    kids: "Детям",
    accessories: "Аксессуары",
    beauty: "Красота",
  }

  return categoryMap[slug] || slug
}
