import Header from "@/src/components/header"
import Footer from "@/src/components/footer"
import Breadcrumbs from "@/src/components/breadcrumbs"
import CatalogPageLayout from "@/src/features/products/components/catalog-page-layout"

interface SubsubcategoryPageProps {
  params: {
    category: string
    subcategory: string
    subsubcategory: string
  }
}

export default function SubsubcategoryPage({ params }: SubsubcategoryPageProps) {
  const { category, subcategory, subsubcategory } = params

  const breadcrumbItems = [
    { label: "Главная", href: "/" },
    { label: "Каталог", href: "/catalog" },
    { label: getCategoryName(category), href: `/catalog/${category}` },
    { label: getSubcategoryName(subcategory), href: `/catalog/${category}/${subcategory}` },
    { label: getSubsubcategoryName(subsubcategory), href: `/catalog/${category}/${subcategory}/${subsubcategory}` },
  ]

  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <Breadcrumbs items={breadcrumbItems} />
        <CatalogPageLayout category={category} subcategory={subcategory} subsubcategory={subsubcategory} />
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
    watches: "Часы",
    girls: "Девочкам",
    boys: "Мальчикам",
    fragrance: "Парфюмерия",
    skincare: "Уход за кожей",
    makeup: "Макияж",
  }
  return subcategoryMap[slug] || slug
}

function getSubsubcategoryName(slug: string): string {
  const subsubcategoryMap: Record<string, string> = {
    dresses: "Платья",
    blouses: "Блузы",
    skirts: "Юбки",
    pants: "Брюки",
    jackets: "Жакеты",
    heels: "Туфли",
    boots: "Сапоги",
    sneakers: "Кроссовки",
    sandals: "Сандалии",
    handbags: "Сумки",
    clutches: "Клатчи",
    backpacks: "Рюкзаки",
    suits: "Костюмы",
    shirts: "Рубашки",
    earrings: "Серьги",
    necklaces: "Ожерелья",
    rings: "Кольца",
    luxury: "Люкс",
    sport: "Спортивные",
    classic: "Классические",
    perfume: "Духи",
    cologne: "Туалетная вода",
  }
  return subsubcategoryMap[slug] || slug
}
