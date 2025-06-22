import Header from "@/src/components/header"
import Footer from "@/src/components/footer"
import EnhancedCatalogPage from "@/src/features/products/components/enhanced-catalog-page"
import Breadcrumbs from "@/src/components/breadcrumbs"

interface SubcategoryPageProps {
  params: {
    category: string
    subcategory: string
  }
}

export default function SubcategoryPage({ params }: SubcategoryPageProps) {
  const { category, subcategory } = params

  const categoryName = getCategoryName(category)
  const subcategoryName = getSubcategoryName(subcategory)

  const breadcrumbItems = [
    { label: "Главная", href: "/" },
    { label: "Каталог", href: "/catalog" },
    { label: categoryName, href: `/catalog/${category}` },
    { label: subcategoryName, href: `/catalog/${category}/${subcategory}` },
  ]

  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <Breadcrumbs items={breadcrumbItems} />
        <EnhancedCatalogPage categorySlug={category} subcategorySlug={subcategory} />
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

function getSubcategoryName(slug: string): string {
  const subcategoryMap: Record<string, string> = {
    clothing: "Одежда",
    shoes: "Обувь",
    bags: "Сумки",
    accessories: "Аксессуары",
    jewelry: "Украшения",
    beauty: "Красота",
    watches: "Часы",
    new: "Новинки",
    girls: "Девочкам",
    boys: "Мальчикам",
  }

  return subcategoryMap[slug] || slug
}
