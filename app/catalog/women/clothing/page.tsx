import Header from "@/src/components/header"
import Footer from "@/src/components/footer"
import CatalogCategories from "@/src/components/catalog-categories"
import Breadcrumbs from "@/src/components/breadcrumbs"

export default function WomenClothingPage() {
  const breadcrumbItems = [
    { label: "Главная", href: "/" },
    { label: "Каталог", href: "/catalog" },
    { label: "Женщинам", href: "/catalog/women" },
    { label: "Одежда", href: "/catalog/women/clothing" },
  ]

  const clothingCategories = [
    {
      id: "dresses",
      name: "Платья",
      slug: "платья",
      image: "/placeholder.svg?height=400&width=300&text=Платья",
      description: "Повседневные и вечерние платья",
      itemCount: 234,
      isNew: false,
    },
    {
      id: "blouses",
      name: "Блузы и рубашки",
      slug: "блузы-рубашки",
      image: "/placeholder.svg?height=400&width=300&text=Блузы+и+рубашки",
      description: "Стильные блузы и рубашки",
      itemCount: 187,
      isNew: false,
    },
    {
      id: "skirts",
      name: "Юбки",
      slug: "юбки",
      image: "/placeholder.svg?height=400&width=300&text=Юбки",
      description: "Юбки различных фасонов",
      itemCount: 156,
      isNew: false,
    },
    {
      id: "pants",
      name: "Брюки",
      slug: "брюки",
      image: "/placeholder.svg?height=400&width=300&text=Брюки",
      description: "Классические и повседневные брюки",
      itemCount: 198,
      isNew: false,
    },
    {
      id: "jeans",
      name: "Джинсы",
      slug: "джинсы",
      image: "/placeholder.svg?height=400&width=300&text=Джинсы",
      description: "Джинсы различных фасонов",
      itemCount: 145,
      isNew: false,
    },
    {
      id: "jackets",
      name: "Жакеты и пиджаки",
      slug: "жакеты-пиджаки",
      image: "/placeholder.svg?height=400&width=300&text=Жакеты+и+пиджаки",
      description: "Деловые и повседневные жакеты",
      itemCount: 123,
      isNew: false,
    },
    {
      id: "coats",
      name: "Пальто и верхняя одежда",
      slug: "пальто-верхняя-одежда",
      image: "/placeholder.svg?height=400&width=300&text=Пальто+и+верхняя+одежда",
      description: "Пальто, куртки, плащи",
      itemCount: 167,
      isNew: true,
    },
    {
      id: "sweaters",
      name: "Свитеры и кардиганы",
      slug: "свитеры-кардиганы",
      image: "/placeholder.svg?height=400&width=300&text=Свитеры+и+кардиганы",
      description: "Теплые свитеры и кардиганы",
      itemCount: 189,
      isNew: false,
    },
    {
      id: "tops",
      name: "Топы и футболки",
      slug: "топы-футболки",
      image: "/placeholder.svg?height=400&width=300&text=Топы+и+футболки",
      description: "Легкие топы и футболки",
      itemCount: 234,
      isNew: false,
    },
    {
      id: "underwear",
      name: "Нижнее белье",
      slug: "нижнее-белье",
      image: "/placeholder.svg?height=400&width=300&text=Нижнее+белье",
      description: "Комфортное нижнее белье",
      itemCount: 145,
      isNew: false,
    },
    {
      id: "activewear",
      name: "Спортивная одежда",
      slug: "спортивная-одежда",
      image: "/placeholder.svg?height=400&width=300&text=Спортивная+одежда",
      description: "Одежда для спорта и активного отдыха",
      itemCount: 98,
      isNew: true,
    },
    {
      id: "swimwear",
      name: "Купальники",
      slug: "купальники",
      image: "/placeholder.svg?height=400&width=300&text=Купальники",
      description: "Стильные купальники и пляжная одежда",
      itemCount: 67,
      isNew: false,
    },
  ]

  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <Breadcrumbs items={breadcrumbItems} />

        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="font-playfair text-4xl md:text-5xl font-bold mb-4">Женская одежда</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-6">
            Откройте для себя нашу коллекцию женской одежды. От повседневных образов до вечерних нарядов — найдите
            идеальный стиль для любого случая.
          </p>
          <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
            <span>Всего категорий: {clothingCategories.length}</span>
            <span>•</span>
            <span>Товаров: {clothingCategories.reduce((sum, cat) => sum + cat.itemCount, 0)}</span>
          </div>
        </div>

        <CatalogCategories title="" categories={clothingCategories} basePath="/catalog/women/clothing" />

        {/* Additional Info Section */}
        <div className="mt-16 bg-gray-50 rounded-2xl p-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-playfair text-2xl font-bold mb-6 text-center">О нашей коллекции женской одежды</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-semibold mb-3">Качество и стиль</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Мы тщательно отбираем каждую вещь в нашей коллекции, чтобы предложить вам только лучшие образцы
                  современной моды. Наша одежда сочетает в себе актуальные тренды и классические силуэты.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-3">Размерная линейка</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Мы предлагаем широкий размерный ряд от XS до XXL, чтобы каждая женщина могла найти идеально сидящую
                  вещь. Подробную размерную сетку вы найдете на странице каждого товара.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-3">Материалы</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Мы используем только качественные натуральные и инновационные синтетические материалы, которые
                  обеспечивают комфорт, долговечность и легкость в уходе.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-3">Новые поступления</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Следите за новинками! Мы регулярно обновляем коллекцию, добавляя актуальные модели от ведущих
                  дизайнеров и брендов. Новые товары отмечены специальным значком.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
