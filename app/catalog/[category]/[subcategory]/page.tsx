import Header from "@/src/components/header"
import Footer from "@/src/components/footer"
import Breadcrumbs from "@/src/components/breadcrumbs"
import CatalogPageLayout from "@/src/features/products/components/catalog-page-layout"

interface SubcategoryPageProps {
  params: {
    category: string
    subcategory: string
  }
}

export default function SubcategoryPage({ params }: SubcategoryPageProps) {
  const { category, subcategory } = params

  const breadcrumbItems = [
    { label: "Главная", href: "/" },
    { label: "Каталог", href: "/catalog" },
    { label: getCategoryName(category), href: `/catalog/${category}` },
    { label: getSubcategoryName(subcategory), href: `/catalog/${category}/${subcategory}` },
  ]

  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <Breadcrumbs items={breadcrumbItems} />
        <CatalogPageLayout category={category} subcategory={subcategory} />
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
    home: "Дом",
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
    skincare: "Уход за кожей",
    makeup: "Макияж",
    fragrance: "Парфюмерия",
    decor: "Декор",
    textiles: "Текстиль",
  }
  return subcategoryMap[slug] || slug
}
