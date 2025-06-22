import Header from "@/src/components/header"
import Footer from "@/src/components/footer"
import EnhancedCatalogPage from "@/src/features/products/components/enhanced-catalog-page"
import Breadcrumbs from "@/src/components/breadcrumbs"

interface SubSubcategoryPageProps {
  params: {
    category: string
    subcategory: string
    subsubcategory: string
  }
}

export default function SubSubcategoryPage({ params }: SubSubcategoryPageProps) {
  const { category, subcategory, subsubcategory } = params

  const categoryName = getCategoryName(category)
  const subcategoryName = getSubcategoryName(subcategory)
  const subsubcategoryName = getSubSubcategoryName(subsubcategory)

  const breadcrumbItems = [
    { label: "Главная", href: "/" },
    { label: "Каталог", href: "/catalog" },
    { label: categoryName, href: `/catalog/${category}` },
    { label: subcategoryName, href: `/catalog/${category}/${subcategory}` },
    { label: subsubcategoryName, href: `/catalog/${category}/${subcategory}/${subsubcategory}` },
  ]

  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <Breadcrumbs items={breadcrumbItems} />
        <EnhancedCatalogPage
          categorySlug={category}
          subcategorySlug={subcategory}
          subsubcategorySlug={subsubcategory}
        />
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

function getSubSubcategoryName(slug: string): string {
  const subsubcategoryMap: Record<string, string> = {
    // Женская одежда
    платья: "Платья",
    "блузы-рубашки": "Блузы и рубашки",
    юбки: "Юбки",
    брюки: "Брюки",
    джинсы: "Джинсы",
    "жакеты-пиджаки": "Жакеты и пиджаки",
    "пальто-верхняя-одежда": "Пальто и верхняя одежда",
    "свитеры-кардиганы": "Свитеры и кардиганы",
    "топы-футболки": "Топы и футболки",
    "нижнее-белье": "Нижнее белье",

    // Обувь
    туфли: "Туфли",
    сапоги: "Сапоги",
    ботинки: "Ботинки",
    кроссовки: "Кроссовки",
    сандалии: "Сандалии",

    // Сумки
    "сумки-через-плечо": "Сумки через плечо",
    клатчи: "Клатчи",
    рюкзаки: "Рюкзаки",
    кошельки: "Кошельки",
  }

  return subsubcategoryMap[slug] || slug.replace(/-/g, " ")
}
