import Header from "@/src/components/header"
import Footer from "@/src/components/footer"
import CatalogCategories from "@/src/components/catalog-categories"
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

  const subcategories = getSubcategories(category)

  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <Breadcrumbs items={breadcrumbItems} />
        <CatalogCategories
          title={categoryName}
          description={getCategoryDescription(category)}
          categories={subcategories}
          basePath={`/catalog/${category}`}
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
    home: "Дом",
  }
  return categoryMap[slug] || slug
}

function getCategoryDescription(slug: string): string {
  const descriptionMap: Record<string, string> = {
    women: "Откройте для себя коллекцию женской моды",
    men: "Стильная мужская одежда и аксессуары",
    kids: "Детская мода для всех возрастов",
    accessories: "Дополните свой образ стильными аксессуарами",
    beauty: "Косметика и средства по уходу",
    home: "Создайте уютный дом с нашими товарами",
  }
  return descriptionMap[slug] || ""
}

function getSubcategories(category: string) {
  const subcategoriesMap: Record<string, any[]> = {
    women: [
      {
        id: "clothing",
        name: "Одежда",
        slug: "clothing",
        image: "/placeholder.svg?height=300&width=400&text=Женская+одежда",
        description: "Платья, блузы, юбки и многое другое",
        itemCount: 1847,
      },
      {
        id: "shoes",
        name: "Обувь",
        slug: "shoes",
        image: "/placeholder.svg?height=300&width=400&text=Женская+обувь",
        description: "Туфли, сапоги, кроссовки",
        itemCount: 523,
      },
      {
        id: "bags",
        name: "Сумки",
        slug: "bags",
        image: "/placeholder.svg?height=300&width=400&text=Женские+сумки",
        description: "Сумки, клатчи, рюкзаки",
        itemCount: 312,
      },
      {
        id: "accessories",
        name: "Аксессуары",
        slug: "accessories",
        image: "/placeholder.svg?height=300&width=400&text=Женские+аксессуары",
        description: "Украшения, часы, шарфы",
        itemCount: 165,
      },
    ],
    men: [
      {
        id: "clothing",
        name: "Одежда",
        slug: "clothing",
        image: "/placeholder.svg?height=300&width=400&text=Мужская+одежда",
        description: "Рубашки, брюки, костюмы",
        itemCount: 923,
      },
      {
        id: "shoes",
        name: "Обувь",
        slug: "shoes",
        image: "/placeholder.svg?height=300&width=400&text=Мужская+обувь",
        description: "Туфли, ботинки, кроссовки",
        itemCount: 387,
      },
      {
        id: "accessories",
        name: "Аксессуары",
        slug: "accessories",
        image: "/placeholder.svg?height=300&width=400&text=Мужские+аксессуары",
        description: "Часы, ремни, галстуки",
        itemCount: 213,
      },
    ],
    kids: [
      {
        id: "girls",
        name: "Девочкам",
        slug: "girls",
        image: "/placeholder.svg?height=300&width=400&text=Девочкам",
        description: "Одежда для девочек",
        itemCount: 456,
      },
      {
        id: "boys",
        name: "Мальчикам",
        slug: "boys",
        image: "/placeholder.svg?height=300&width=400&text=Мальчикам",
        description: "Одежда для мальчиков",
        itemCount: 436,
      },
    ],
    accessories: [
      {
        id: "jewelry",
        name: "Украшения",
        slug: "jewelry",
        image: "/placeholder.svg?height=300&width=400&text=Украшения",
        description: "Кольца, серьги, браслеты",
        itemCount: 234,
      },
      {
        id: "watches",
        name: "Часы",
        slug: "watches",
        image: "/placeholder.svg?height=300&width=400&text=Часы",
        description: "Наручные часы",
        itemCount: 187,
      },
      {
        id: "bags",
        name: "Сумки",
        slug: "bags",
        image: "/placeholder.svg?height=300&width=400&text=Сумки",
        description: "Различные виды сумок",
        itemCount: 233,
      },
    ],
    beauty: [
      {
        id: "skincare",
        name: "Уход за кожей",
        slug: "skincare",
        image: "/placeholder.svg?height=300&width=400&text=Уход+за+кожей",
        description: "Кремы, сыворотки, маски",
        itemCount: 156,
      },
      {
        id: "makeup",
        name: "Макияж",
        slug: "makeup",
        image: "/placeholder.svg?height=300&width=400&text=Макияж",
        description: "Косметика для макияжа",
        itemCount: 189,
      },
      {
        id: "fragrance",
        name: "Парфюмерия",
        slug: "fragrance",
        image: "/placeholder.svg?height=300&width=400&text=Парфюмерия",
        description: "Духи и туалетная вода",
        itemCount: 78,
      },
    ],
    home: [
      {
        id: "decor",
        name: "Декор",
        slug: "decor",
        image: "/placeholder.svg?height=300&width=400&text=Декор",
        description: "Предметы интерьера",
        itemCount: 145,
      },
      {
        id: "textiles",
        name: "Текстиль",
        slug: "textiles",
        image: "/placeholder.svg?height=300&width=400&text=Текстиль",
        description: "Постельное белье, полотенца",
        itemCount: 167,
      },
    ],
  }

  return subcategoriesMap[category] || []
}
