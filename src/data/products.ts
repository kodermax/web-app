export const products = [
  {
    id: "1",
    name: "Твидовый жакет с золотыми пуговицами",
    brand: "CHANEL",
    price: 450000,
    originalPrice: 520000,
    description:
      "Классический твидовый жакет от Chanel из коллекции Осень-Зима 2024. Выполнен из эксклюзивного твида букле с добавлением шелка и кашемира. Фирменные золотые пуговицы с логотипом CC, контрастная отделка и классический крой делают этот жакет воплощением французской элегантности.",
    details: [
      "Состав: 70% шерсть, 20% шелк, 10% кашемир",
      "Подкладка: 100% шелк",
      "Фурнитура: позолоченные пуговицы",
      "Крой: приталенный",
      "Длина: до бедра",
      "Страна производства: Франция",
      "Артикул: P76849 V47791 94305",
      "Коллекция: Осень-Зима 2024",
    ],
    sizes: ["34", "36", "38", "40", "42"],
    colors: [
      { name: "Черный с белым", value: "#000000" },
      { name: "Розовый букле", value: "#FFB6C1" },
      { name: "Синий твид", value: "#191970" },
    ],
    images: [
      "/placeholder.svg?height=600&width=500&text=Chanel+Жакет+1",
      "/placeholder.svg?height=600&width=500&text=Chanel+Жакет+2",
      "/placeholder.svg?height=600&width=500&text=Chanel+Жакет+3",
      "/placeholder.svg?height=600&width=500&text=Chanel+Детали",
    ],
    category: "Женская одежда",
    subcategory: "Жакеты",
    inStock: true,
    rating: 4.9,
    reviewsCount: 47,
    isNew: true,
    isSale: true,
  },
  {
    id: "2",
    name: "Сумка Birkin 35 из кожи Togo",
    brand: "HERMÈS",
    price: 2850000,
    description:
      "Легендарная сумка Birkin 35 от Hermès из премиальной кожи Togo. Каждая сумка изготавливается вручную мастерами в ателье Hermès во Франции. Эта модель отличается мягкой фактурой кожи, устойчивой к царапинам, и классическими пропорциями, делающими её идеальной для повседневного использования.",
    details: [
      "Материал: кожа Togo (телячья кожа)",
      "Размеры: 35 x 25 x 18 см",
      "Фурнитура: палладированная",
      "Подкладка: кожа шевр",
      "Застежка: поворотный замок",
      "Ручки: двойные",
      "Страна производства: Франция",
      "Серийный номер: включен",
      "Сертификат подлинности: прилагается",
    ],
    sizes: ["35 см"],
    colors: [
      { name: "Черный (Noir)", value: "#000000" },
      { name: "Золотистый (Gold)", value: "#D4AF37" },
      { name: "Этуп (Etoupe)", value: "#8B7355" },
      { name: "Красный (Rouge H)", value: "#8B0000" },
    ],
    images: [
      "/placeholder.svg?height=600&width=500&text=Hermès+Birkin+1",
      "/placeholder.svg?height=600&width=500&text=Hermès+Birkin+2",
      "/placeholder.svg?height=600&width=500&text=Hermès+Birkin+3",
      "/placeholder.svg?height=600&width=500&text=Hermès+Детали",
    ],
    category: "Женские аксессуары",
    subcategory: "Сумки",
    inStock: true,
    rating: 5.0,
    reviewsCount: 23,
    isNew: false,
    isSale: false,
  },
  {
    id: "3",
    name: "Шелковый платок Flora с принтом",
    brand: "GUCCI",
    price: 45000,
    originalPrice: 52000,
    description:
      "Роскошный шелковый платок из коллекции Flora от Gucci. Культовый принт Flora, впервые созданный в 1966 году для принцессы Монако Грейс Келли, представлен в новой интерпретации. Изготовлен из чистого шелка твилл высочайшего качества в Италии.",
    details: [
      "Материал: 100% шелк твилл",
      "Размеры: 90 x 90 см",
      "Принт: Flora",
      "Обработка краев: ручная подшивка",
      "Плотность: 16 мм",
      "Уход: только химчистка",
      "Страна производства: Италия",
      "Коллекция: Flora",
      "Дизайнер: Vittorio Accornero",
    ],
    sizes: ["90x90 см"],
    colors: [
      { name: "Мультиколор на белом", value: "#FFFFFF" },
      { name: "Мультиколор на черном", value: "#000000" },
      { name: "Розовый Flora", value: "#FFB6C1" },
    ],
    images: [
      "/placeholder.svg?height=600&width=500&text=Gucci+Платок+1",
      "/placeholder.svg?height=600&width=500&text=Gucci+Платок+2",
      "/placeholder.svg?height=600&width=500&text=Gucci+Платок+3",
      "/placeholder.svg?height=600&width=500&text=Gucci+Детали",
    ],
    category: "Женские аксессуары",
    subcategory: "Платки и шарфы",
    inStock: true,
    rating: 4.8,
    reviewsCount: 156,
    isNew: false,
    isSale: true,
  },
  {
    id: "4",
    name: "Туфли So Kate 120 из лакированной кожи",
    brand: "CHRISTIAN LOUBOUTIN",
    price: 89000,
    description:
      "Культовые туфли So Kate от Christian Louboutin на шпильке 120 мм. Модель отличается острым мыском и элегантным силуэтом, который визуально удлиняет ногу. Изготовлены из итальянской лакированной кожи высочайшего качества с фирменной красной подошвой.",
    details: [
      "Материал верха: лакированная кожа",
      "Подкладка: кожа наппа",
      "Подошва: кожа с красным лаком",
      "Высота каблука: 120 мм",
      "Мысок: заостренный",
      "Посадка: узкая",
      "Страна производства: Италия",
      "Фирменная упаковка: включена",
      "Пыльник: прилагается",
    ],
    sizes: ["35", "35.5", "36", "36.5", "37", "37.5", "38", "38.5", "39", "39.5", "40", "40.5", "41"],
    colors: [
      { name: "Черный лак", value: "#000000" },
      { name: "Красный лак", value: "#8B0000" },
      { name: "Бежевый лак", value: "#F5F5DC" },
      { name: "Белый лак", value: "#FFFFFF" },
    ],
    images: [
      "/placeholder.svg?height=600&width=500&text=Louboutin+So+Kate+1",
      "/placeholder.svg?height=600&width=500&text=Louboutin+So+Kate+2",
      "/placeholder.svg?height=600&width=500&text=Louboutin+So+Kate+3",
      "/placeholder.svg?height=600&width=500&text=Louboutin+Детали",
    ],
    category: "Женская обувь",
    subcategory: "Туфли",
    inStock: true,
    rating: 4.7,
    reviewsCount: 89,
    isNew: true,
    isSale: false,
  },
  {
    id: "5",
    name: "Пальто Icon из кашемира и шерсти",
    brand: "MAX MARA",
    price: 285000,
    originalPrice: 340000,
    description:
      "Легендарное пальто Icon от Max Mara - воплощение итальянской элегантности и мастерства. Изготовлено из эксклюзивной смеси кашемира и шерсти, это пальто отличается безупречным кроем и роскошной мягкостью. Классический силуэт подходит для любого случая.",
    details: [
      "Состав: 90% шерсть, 10% кашемир",
      "Подкладка: 100% вискоза",
      "Застежка: пуговицы",
      "Длина: макси (до щиколотки)",
      "Силуэт: прямой с поясом",
      "Воротник: отложной",
      "Карманы: два боковых",
      "Страна производства: Италия",
      "Коллекция: Icon",
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Кэмел", value: "#C19A6B" },
      { name: "Черный", value: "#000000" },
      { name: "Серый меланж", value: "#808080" },
      { name: "Темно-синий", value: "#000080" },
    ],
    images: [
      "/placeholder.svg?height=600&width=500&text=Max+Mara+Пальто+1",
      "/placeholder.svg?height=600&width=500&text=Max+Mara+Пальто+2",
      "/placeholder.svg?height=600&width=500&text=Max+Mara+Пальто+3",
      "/placeholder.svg?height=600&width=500&text=Max+Mara+Детали",
    ],
    category: "Женская одежда",
    subcategory: "Пальто",
    inStock: true,
    rating: 4.9,
    reviewsCount: 67,
    isNew: false,
    isSale: true,
  },
  {
    id: "6",
    name: "Серьги T Wire с бриллиантами",
    brand: "TIFFANY & CO.",
    price: 125000,
    description:
      "Элегантные серьги T Wire от Tiffany & Co из коллекции Tiffany T. Выполнены из розового золота 18 карат с бриллиантами высочайшего качества. Современный дизайн сочетает в себе минимализм и роскошь, создавая универсальное украшение для любого образа.",
    details: [
      "Материал: розовое золото 18К",
      "Камни: бриллианты (общий вес 0.15 карат)",
      "Чистота бриллиантов: VS1-VS2",
      "Цвет бриллиантов: G-H",
      "Размер: 18 мм в диаметре",
      "Застежка: английская",
      "Вес: 4.2 г (пара)",
      "Страна производства: США",
      "Сертификат: прилагается",
      "Фирменная упаковка: включена",
    ],
    sizes: ["Один размер"],
    colors: [{ name: "Розовое золото", value: "#E8B4B8" }],
    images: [
      "/placeholder.svg?height=600&width=500&text=Tiffany+Серьги+1",
      "/placeholder.svg?height=600&width=500&text=Tiffany+Серьги+2",
      "/placeholder.svg?height=600&width=500&text=Tiffany+Серьги+3",
      "/placeholder.svg?height=600&width=500&text=Tiffany+Детали",
    ],
    category: "Украшения",
    subcategory: "Серьги",
    inStock: true,
    rating: 4.8,
    reviewsCount: 34,
    isNew: false,
    isSale: false,
  },
]

export const getProduct = (id: string) => {
  return products.find((product) => product.id === id) || null
}

export const getProductsByCategory = (category: string) => {
  return products.filter((product) => product.category === category)
}

export const getFeaturedProducts = () => {
  return products.slice(0, 4)
}

export const getNewProducts = () => {
  return products.filter((product) => product.isNew)
}

export const getSaleProducts = () => {
  return products.filter((product) => product.isSale)
}
