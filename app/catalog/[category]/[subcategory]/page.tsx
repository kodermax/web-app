import Header from "@/src/components/header"
import Footer from "@/src/components/footer"
import CatalogCategories from "@/src/components/catalog-categories"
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

  const subsubcategories = getSubSubcategories(category, subcategory)

  // If no subsubcategories, redirect to products page
  if (subsubcategories.length === 0) {
    return (
      <div className="min-h-screen">
        <Header />
        <main className="container mx-auto px-4 py-8">
          <Breadcrumbs items={breadcrumbItems} />
          <div className="text-center py-16">
            <h1 className="font-playfair text-3xl md:text-4xl font-bold mb-4">{subcategoryName}</h1>
            <p className="text-muted-foreground mb-8">Товары в этой категории</p>
            <div className="text-sm text-muted-foreground">
              Здесь будут отображаться товары категории "{subcategoryName}"
            </div>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <Breadcrumbs items={breadcrumbItems} />
        <CatalogCategories
          title={subcategoryName}
          description={getSubcategoryDescription(category, subcategory)}
          categories={subsubcategories}
          basePath={`/catalog/${category}/${subcategory}`}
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

function getSubcategoryDescription(category: string, subcategory: string): string {
  const key = `${category}-${subcategory}`
  const descriptionMap: Record<string, string> = {
    "women-clothing": "Выберите тип женской одежды",
    "women-shoes": "Различные виды женской обуви",
    "women-bags": "Стильные женские сумки",
    "men-clothing": "Выберите тип мужской одежды",
    "men-shoes": "Различные виды мужской обуви",
    "kids-girls": "Одежда и аксессуары для девочек",
    "kids-boys": "Одежда и аксессуары для мальчиков",
  }
  return descriptionMap[key] || ""
}

function getSubSubcategories(category: string, subcategory: string) {
  const key = `${category}-${subcategory}`
  const subsubcategoriesMap: Record<string, any[]> = {
    "women-clothing": [
      {
        id: "dresses",
        name: "Платья",
        slug: "платья",
        image: "/placeholder.svg?height=300&width=400&text=Платья",
        description: "Повседневные и вечерние платья",
        itemCount: 234,
      },
      {
        id: "blouses",
        name: "Блузы и рубашки",
        slug: "блузы-рубашки",
        image: "/placeholder.svg?height=300&width=400&text=Блузы",
        description: "Стильные блузы и рубашки",
        itemCount: 187,
      },
      {
        id: "skirts",
        name: "Юбки",
        slug: "юбки",
        image: "/placeholder.svg?height=300&width=400&text=Юбки",
        description: "Юбки различных фасонов",
        itemCount: 156,
      },
      {
        id: "pants",
        name: "Брюки",
        slug: "брюки",
        image: "/placeholder.svg?height=300&width=400&text=Брюки",
        description: "Классические и повседневные брюки",
        itemCount: 198,
      },
      {
        id: "jeans",
        name: "Джинсы",
        slug: "джинсы",
        image: "/placeholder.svg?height=300&width=400&text=Джинсы",
        description: "Джинсы различных фасонов",
        itemCount: 145,
      },
      {
        id: "jackets",
        name: "Жакеты и пиджаки",
        slug: "жакеты-пиджаки",
        image: "/placeholder.svg?height=300&width=400&text=Жакеты",
        description: "Деловые и повседневные жакеты",
        itemCount: 123,
      },
      {
        id: "coats",
        name: "Пальто и верхняя одежда",
        slug: "пальто-верхняя-одежда",
        image: "/placeholder.svg?height=300&width=400&text=Пальто",
        description: "Пальто, куртки, плащи",
        itemCount: 167,
      },
      {
        id: "sweaters",
        name: "Свитеры и кардиганы",
        slug: "свитеры-кардиганы",
        image: "/placeholder.svg?height=300&width=400&text=Свитеры",
        description: "Теплые свитеры и кардиганы",
        itemCount: 189,
      },
      {
        id: "tops",
        name: "Топы и футболки",
        slug: "топы-футболки",
        image: "/placeholder.svg?height=300&width=400&text=Топы",
        description: "Легкие топы и футболки",
        itemCount: 234,
      },
      {
        id: "underwear",
        name: "Нижнее белье",
        slug: "нижнее-белье",
        image: "/placeholder.svg?height=300&width=400&text=Белье",
        description: "Комфортное нижнее белье",
        itemCount: 145,
      },
    ],
    "women-shoes": [
      {
        id: "heels",
        name: "Туфли",
        slug: "туфли",
        image: "/placeholder.svg?height=300&width=400&text=Туфли",
        description: "Классические и модные туфли",
        itemCount: 156,
      },
      {
        id: "boots",
        name: "Сапоги",
        slug: "сапоги",
        image: "/placeholder.svg?height=300&width=400&text=Сапоги",
        description: "Зимние и демисезонные сапоги",
        itemCount: 134,
      },
      {
        id: "sneakers",
        name: "Кроссовки",
        slug: "кроссовки",
        image: "/placeholder.svg?height=300&width=400&text=Кроссовки",
        description: "Спортивные и повседневные кроссовки",
        itemCount: 123,
      },
      {
        id: "sandals",
        name: "Сандалии",
        slug: "сандалии",
        image: "/placeholder.svg?height=300&width=400&text=Сандалии",
        description: "Летние сандалии",
        itemCount: 110,
      },
    ],
    "men-clothing": [
      {
        id: "shirts",
        name: "Рубашки",
        slug: "рубашки",
        image: "/placeholder.svg?height=300&width=400&text=Рубашки",
        description: "Деловые и повседневные рубашки",
        itemCount: 234,
      },
      {
        id: "pants",
        name: "Брюки",
        slug: "брюки",
        image: "/placeholder.svg?height=300&width=400&text=Мужские+брюки",
        description: "Классические и повседневные брюки",
        itemCount: 187,
      },
      {
        id: "suits",
        name: "Костюмы",
        slug: "костюмы",
        image: "/placeholder.svg?height=300&width=400&text=Костюмы",
        description: "Деловые костюмы",
        itemCount: 89,
      },
      {
        id: "jeans",
        name: "Джинсы",
        slug: "джинсы",
        image: "/placeholder.svg?height=300&width=400&text=Мужские+джинсы",
        description: "Джинсы различных фасонов",
        itemCount: 156,
      },
      {
        id: "sweaters",
        name: "Свитеры",
        slug: "свитеры",
        image: "/placeholder.svg?height=300&width=400&text=Мужские+свитеры",
        description: "Теплые свитеры",
        itemCount: 134,
      },
      {
        id: "tshirts",
        name: "Футболки",
        slug: "футболки",
        image: "/placeholder.svg?height=300&width=400&text=Футболки",
        description: "Повседневные футболки",
        itemCount: 123,
      },
    ],
  }

  return subsubcategoriesMap[key] || []
}
