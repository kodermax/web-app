"use client"

import { CartCount } from "@/features/cart/components/cart-count"
import { useState, useEffect } from "react"
import Link from "next/link"
import { Search, User, Menu, X, ChevronRight, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { FavoritesCount } from "@/features/favorites/components/favorites-count"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"

const menuData: Record<string, { categories: string[]; brands: string[] }> = {
  ОДЕЖДА: {
    categories: [
      "Блузы и рубашки",
      "Поло",
      "Боди",
      "Рубашки",
      "Броки",
      "Спортивная одежда",
      "Верхняя одежда",
      "Толстовки",
      "Джинсы",
      "Топы",
      "Жилеты",
      "Трикотаж",
      "Комбинезоны",
      "Туники",
      "Корсеты",
      "Футболки",
      "Костюмы",
      "Шорты",
      "Пиджаки",
      "Юбки",
      "Платья",
      "Пляжная одежда",
    ],
    brands: [
      "SAINT LAURENT",
      "VALENTINO",
      "BALENCIAGA",
      "BALMAIN",
      "BOTTEGA VENETA",
      "BRUNELLO CUCINELLI",
      "DOLCE & GABBANA",
      "ETRO",
      "GUCCI",
      "LOEWE",
      "LORO PIANA",
      "PHILIPP PLEIN",
      "PRADA",
      "S.FERRAGAMO",
    ],
  },
  ОБУВЬ: {
    categories: [
      "Балетки",
      "Монки",
      "Босоножки",
      "Мюли",
      "Ботильоны",
      "Оксфорды",
      "Ботинки",
      "Полуботинки",
      "Боуфорты",
      "Сандалии",
      "Сапоги",
      "Дерби",
      "Слипоны",
      "Домашняя обувь",
      "Туфли",
      "Кеды",
      "Угги и луноходы",
      "Кроссовки",
      "Челси",
      "Лоферы",
      "Шлепанцы",
      "Мокасины",
      "Эспадрильи",
    ],
    brands: [
      "SERGIO ROSSI",
      "STUART WEITZMAN",
      "VALENTINO",
      "BALLY",
      "BOTTEGA VENETA",
      "DOLCE & GABBANA",
      "GIANVITO ROSSI",
      "GUCCI",
      "LE SILLA",
      "PERTINI",
      "PHILIPP PLEIN",
      "PRADA",
      "S.FERRAGAMO",
      "SAINT LAURENT",
      "SANTONI",
    ],
  },
  СУМКИ: {
    categories: [
      "Сумки через плечо",
      "Клатчи",
      "Рюкзаки",
      "Кошельки",
      "Поясные сумки",
      "Дорожные сумки",
      "Портфели",
      "Косметички",
      "Чехлы для телефонов",
      "Сумки-шопперы",
    ],
    brands: [
      "BOTTEGA VENETA",
      "GUCCI",
      "PRADA",
      "SAINT LAURENT",
      "BALENCIAGA",
      "DOLCE & GABBANA",
      "VALENTINO",
      "LOEWE",
      "LORO PIANA",
      "BRUNELLO CUCINELLI",
    ],
  },
  АКСЕССУАРЫ: {
    categories: [
      "Украшения",
      "Часы",
      "Шарфы",
      "Очки",
      "Ремни",
      "Перчатки",
      "Шляпы",
      "Платки",
      "Заколки",
      "Броши",
      "Запонки",
      "Галстуки",
    ],
    brands: [
      "GUCCI",
      "PRADA",
      "SAINT LAURENT",
      "BOTTEGA VENETA",
      "DOLCE & GABBANA",
      "VALENTINO",
      "BALENCIAGA",
      "LOEWE",
      "BRUNELLO CUCINELLI",
    ],
  },
}

const mainCategories: Array<{
  name: string;
  href: string;
  hasDropdown?: boolean;
  isRed?: boolean;
}> = [
    { name: "НОВИНКИ", href: "/new" },
    { name: "БРЕНДЫ", href: "/brands" },
    { name: "ОДЕЖДА", href: "/clothing", hasDropdown: true },
    { name: "ОБУВЬ", href: "/shoes", hasDropdown: true },
    { name: "СУМКИ", href: "/bags", hasDropdown: true },
    { name: "АКСЕССУАРЫ", href: "/accessories", hasDropdown: true },
  ]

interface MobileCategoryItemProps {
  category: { title: string; subcategories: any[] }
  isActive: boolean
  onClick: () => void
}

function MobileCategoryItem({ category, isActive, onClick }: MobileCategoryItemProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <div className="space-y-1">
      <button
        type="button"
        onClick={() => {
          onClick()
          setIsExpanded(!isExpanded)
        }}
        className={`w-full flex items-center justify-between p-3 rounded-lg text-left transition-colors ${isActive ? "bg-gray-100 text-foreground" : "text-muted-foreground hover:bg-gray-50"
          }`}
      >
        <span className="font-medium">{category.title}</span>
        <ChevronRight className={`h-4 w-4 transition-transform ${isExpanded ? "rotate-90" : ""}`} />
      </button>
    </div>
  )
}

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [_isSearchOpen, _setIsSearchOpenn] = useState(false)
  const [isMounted, setIsMounted] = useState(false)
  const [_isSearchOverlayOpen, setIsSearchOverlayOpen] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  return (
    <header className="block sticky top-0 z-[100] w-full bg-white">
      {/* Top Bar */}
      <div className="bg-black text-white text-xs">
        <div className="container mx-auto px-4 py-2 flex flex-col sm:flex-row justify-between items-center gap-2 sm:gap-0">
          <div className="flex items-center gap-2">
            <MapPin className="h-3 w-3" />
            <span>Казань</span>
          </div>
          <div className="text-center sm:text-left text-xs">
            <span className="hidden sm:inline">Бесплатный звонок (по России и Казахстану): </span>
            <span className="block sm:inline">8 800 333 49 29</span>
            <span className="hidden sm:inline"> / круглосуточно</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-0">
        {/* Main Categories - Level 1 */}
        <div className="flex items-center justify-between h-16 px-4 border-b">
          <div className="flex items-center space-x-4 sm:space-x-8">
            <Button variant="ghost" size="icon" className="sm:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>

            <nav className="hidden sm:flex items-center space-x-4 md:space-x-8">
              <Link href="/women" className="text-xs md:text-sm font-medium hover:text-primary transition-colors">
                ЖЕНСКОЕ
              </Link>
              <Link href="/men" className="text-xs md:text-sm font-medium hover:text-primary transition-colors">
                МУЖСКОЕ
              </Link>
              <Link href="/kids" className="text-xs md:text-sm font-medium hover:text-primary transition-colors">
                ДЕТСКОЕ
              </Link>
            </nav>
          </div>

          {/* Center - Logo */}
          <Link href="/" className="flex items-center">
            <svg
              width="180"
              height="50"
              viewBox="0 0 203 45"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="h-8 sm:h-10 w-auto"
            >
              <path
                d="M0 34.0186H17.0412V31.3913H2.65335V21.8882H15.4031V19.236H2.65335V3.6646H17.0412V1.00621H0V34.0186Z"
                fill="black"
              />
              <path d="M29.3675 1.00621H26.6892V34.0186H29.3675V1.00621Z" fill="black" />
              <path
                d="M57.1342 12.7143C55.602 11.3478 53.7023 10.3478 51.5659 9.87578C45.6115 8.57143 39.5947 11.7764 37.4085 17.4162C35.2223 23.0559 37.5331 29.4286 42.8336 32.4037C48.1278 35.3789 54.8172 34.0683 58.5793 29.3354C58.3924 29.1863 56.6173 27.7826 56.5052 27.6957C54.0574 30.7826 49.959 32.0807 46.1596 30.9627C42.3602 29.8447 39.6321 26.5466 39.2833 22.6335H61.189C61.4631 18.764 59.8748 15.1491 57.1342 12.7019V12.7143ZM39.4141 20.0186C40.2736 15.4969 44.2599 12.2174 48.9064 12.2174C53.5528 12.2174 55.2159 13.8944 56.9598 16.5031C57.6574 17.5404 58.1557 18.7267 58.3986 20.0186H39.4141Z"
                fill="black"
              />
              <path
                d="M115.857 14.2298C112.811 10.4099 107.766 8.75155 103.02 10.0062C98.2736 11.2609 94.7296 15.1988 94.0133 20.0186H89.8776V9.59006H87.1993V14.1925C83.9418 10.1366 78.4545 8.56521 73.5153 10.2671C68.5698 11.9752 65.25 16.5963 65.25 21.7888C65.25 26.9814 68.5636 31.6087 73.5153 33.3106C78.4545 35.0124 83.9418 33.441 87.1993 29.3851V33.3478C86.8505 37.1863 84.2034 40.3975 80.485 41.5217C76.7665 42.6398 72.7367 41.4161 70.2889 38.4224C70.2826 38.4286 70.2764 38.4348 70.2764 38.4348C70.2764 38.4348 68.4764 39.9006 68.2397 40.0932C71.3913 43.9379 76.5984 45.4907 81.3694 44C86.1592 42.5031 89.5412 38.2484 89.8776 33.2795V22.6398H93.9137C94.2687 27.6584 97.7006 31.9503 102.553 33.441C107.417 34.9379 112.705 33.3106 115.863 29.3478V34.0124H118.516V9.57764H115.863V14.2174L115.857 14.2298ZM77.3832 31.3665C72.3069 31.2733 68.1712 27.3043 67.9158 22.2795C67.6604 17.2547 71.3664 12.8882 76.4115 12.2857C81.4628 11.6832 86.1218 15.0621 87.0623 20.0186H74.5367V22.646H87.1931C86.7446 27.6522 82.4656 31.4596 77.3894 31.3665H77.3832ZM115.844 22.2795C115.589 27.3043 111.447 31.2733 106.377 31.3665C101.307 31.4596 97.0279 27.6522 96.5732 22.646H109.198V20.0186H96.704C97.6445 15.0621 102.303 11.6832 107.355 12.2857C112.394 12.8882 116.106 17.2547 115.844 22.2795Z"
                fill="black"
              />
              <path
                d="M175.377 9.65839C168.799 8.95031 162.826 13.5217 161.861 20.0124H154.505V1H151.826V20.0124H145.181C145.417 15.7205 142.845 11.795 138.846 10.2422C135.009 8.75156 130.643 9.74534 127.847 12.7453V9.58385H125.168V34.0186H127.847V19.5093C127.847 16.9193 129.267 14.5093 131.534 13.2112C133.801 11.913 136.592 11.913 138.852 13.2112C141.269 14.5901 142.695 17.2236 142.496 20.0124H134.505V22.6398H142.515V34.0186H145.168V22.6398H151.826V24.1056C151.826 26.7329 152.879 29.2547 154.754 31.118C156.629 32.9752 159.164 34.0186 161.811 34.0248V31.3975C161.811 31.3975 161.811 31.3851 161.811 31.3665C157.787 31.3416 154.536 28.1056 154.536 24.1118V22.646H161.761C162.116 27.6832 165.56 31.9752 170.431 33.4596C175.296 34.9379 180.571 33.3043 183.717 29.3416C183.523 29.1863 181.642 27.7019 181.642 27.7019C179.195 30.7888 175.096 32.087 171.297 30.9689C167.497 29.8509 164.769 26.5528 164.421 22.6398H186.326C186.787 16.0994 181.954 10.3665 175.377 9.65839ZM183.511 20.0124H164.551C165.411 15.4907 169.397 12.2112 174.044 12.2112C178.69 12.2112 180.353 13.8882 182.097 16.4969C182.795 17.5342 183.293 18.7205 183.536 20.0124H183.505H183.511Z"
                fill="black"
              />
              <path
                d="M203 9.55901C200.222 9.57143 197.575 10.7267 195.694 12.7515V9.59006H193.016V34.0248H195.694V19.5031C195.694 17.5776 196.466 15.7329 197.837 14.3727C199.207 13.0124 201.063 12.2484 203 12.2484V9.59006C203 9.59006 203 9.57764 203 9.56522V9.55901Z"
                fill="black"
              />
            </svg>
          </Link>

          {/* Right - Actions */}
          <div className="flex items-center space-x-1 sm:space-x-2">
            <Button variant="ghost" size="icon" onClick={() => setIsSearchOverlayOpen(true)}>
              <Search className="h-5 w-5" />
            </Button>

            <div className="flex items-center space-x-2">
              <Button variant="ghost" size="icon" asChild>
                <Link href="/favorites">
                  <FavoritesCount />
                </Link>
              </Button>

              <Button variant="ghost" size="icon" asChild>
                <Link href="/profile">
                  <User className="h-5 w-5" />
                </Link>
              </Button>

              <Button variant="ghost" size="icon" asChild>
                <Link href="/cart">
                  <CartCount />
                </Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Secondary Navigation - Level 2 */}
        <div className="hidden lg:block border-b bg-white">
          <div className="container mx-auto px-4">
            <NavigationMenu>
              <NavigationMenuList className="space-x-8">
                {mainCategories.map((category) => (
                  <NavigationMenuItem key={category.name}>
                    {category.hasDropdown ? (
                      <>
                        <NavigationMenuTrigger className="text-sm font-medium transition-colors hover:text-primary bg-transparent [&>svg]:hidden">
                          {category.name}
                        </NavigationMenuTrigger>
                        <NavigationMenuContent>
                          <div className="w-[900px] p-0">
                            <div className="grid grid-cols-2 gap-0">
                              {/* Left Column - Categories */}
                              <div className="p-8 border-r">
                                <h3 className="font-medium text-base mb-4 uppercase tracking-wide">{category.name}</h3>
                                <div className="mb-3">
                                  <NavigationMenuLink asChild>
                                    <Link
                                      href={category.href}
                                      className="block text-sm text-muted-foreground hover:text-foreground transition-colors py-1"
                                    >
                                      Все категории
                                    </Link>
                                  </NavigationMenuLink>
                                </div>
                                <div className="grid grid-cols-2 gap-x-8 gap-y-1">
                                  {menuData[category.name]?.categories.map((cat) => (
                                    <NavigationMenuLink key={cat} asChild>
                                      <Link
                                        href={`${category.href}/${cat.toLowerCase().replace(/\s+/g, "-")}`}
                                        className="block text-sm text-foreground hover:text-primary transition-colors py-1"
                                      >
                                        {cat}
                                      </Link>
                                    </NavigationMenuLink>
                                  ))}
                                </div>
                              </div>

                              {/* Right Column - Top Brands */}
                              <div className="p-8">
                                <h3 className="font-medium text-base mb-4 uppercase tracking-wide">ТОП-БРЕНДЫ</h3>
                                <div className="mb-3">
                                  <NavigationMenuLink asChild>
                                    <Link
                                      href="/brands"
                                      className="block text-sm text-muted-foreground hover:text-foreground transition-colors py-1"
                                    >
                                      Все бренды
                                    </Link>
                                  </NavigationMenuLink>
                                </div>
                                <div className="grid grid-cols-2 gap-x-8 gap-y-1">
                                  {menuData[category.name]?.brands.map((brand) => (
                                    <NavigationMenuLink key={brand} asChild>
                                      <Link
                                        href={`/brands/${brand.toLowerCase().replace(/\s+/g, "-").replace(/&/g, "and")}`}
                                        className="block text-sm text-foreground hover:text-primary transition-colors py-1"
                                      >
                                        {brand}
                                      </Link>
                                    </NavigationMenuLink>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>
                        </NavigationMenuContent>
                      </>
                    ) : (
                      <NavigationMenuLink asChild>
                        <Link
                          href={category.href}
                          className="text-sm font-medium transition-colors hover:text-primary text-foreground"
                        >
                          {category.name}
                        </Link>
                      </NavigationMenuLink>
                    )}
                  </NavigationMenuItem>
                ))}
              </NavigationMenuList>
            </NavigationMenu>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && isMounted && (
          <div className="fixed inset-0 z-[120] sm:hidden">
            <div
              className="absolute inset-0 bg-black/50"
              onClick={() => setIsMenuOpen(false)}
              onKeyDown={(e) => e.key === 'Escape' && setIsMenuOpen(false)}
              role="button"
              tabIndex={0}
              aria-label="Закрыть меню"
            />
            <div className="absolute inset-y-0 left-0 w-full bg-white transform transition-transform duration-300 ease-in-out">
              <div className="flex items-center justify-between p-4 border-b">
                <svg
                  width="120"
                  height="27"
                  viewBox="0 0 203 45"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-8 w-auto"
                >
                  <path
                    d="M0 34.0186H17.0412V31.3913H2.65335V21.8882H15.4031V19.236H2.65335V3.6646H17.0412V1.00621H0V34.0186Z"
                    fill="black"
                  />
                  <path d="M29.3675 1.00621H26.6892V34.0186H29.3675V1.00621Z" fill="black" />
                  <path
                    d="M57.1342 12.7143C55.602 11.3478 53.7023 10.3478 51.5659 9.87578C45.6115 8.57143 39.5947 11.7764 37.4085 17.4162C35.2223 23.0559 37.5331 29.4286 42.8336 32.4037C48.1278 35.3789 54.8172 34.0683 58.5793 29.3354C58.3924 29.1863 56.6173 27.7826 56.5052 27.6957C54.0574 30.7826 49.959 32.0807 46.1596 30.9627C42.3602 29.8447 39.6321 26.5466 39.2833 22.6335H61.189C61.4631 18.764 59.8748 15.1491 57.1342 12.7019V12.7143ZM39.4141 20.0186C40.2736 15.4969 44.2599 12.2174 48.9064 12.2174C53.5528 12.2174 55.2159 13.8944 56.9598 16.5031C57.6574 17.5404 58.1557 18.7267 58.3986 20.0186H39.4141Z"
                    fill="black"
                  />
                  <path
                    d="M115.857 14.2298C112.811 10.4099 107.766 8.75155 103.02 10.0062C98.2736 11.2609 94.7296 15.1988 94.0133 20.0186H89.8776V9.59006H87.1993V14.1925C83.9418 10.1366 78.4545 8.56521 73.5153 10.2671C68.5698 11.9752 65.25 16.5963 65.25 21.7888C65.25 26.9814 68.5636 31.6087 73.5153 33.3106C78.4545 35.0124 83.9418 33.441 87.1993 29.3851V33.3478C86.8505 37.1863 84.2034 40.3975 80.485 41.5217C76.7665 42.6398 72.7367 41.4161 70.2889 38.4224C70.2826 38.4286 70.2764 38.4348 70.2764 38.4348C70.2764 38.4348 68.4764 39.9006 68.2397 40.0932C71.3913 43.9379 76.5984 45.4907 81.3694 44C86.1592 42.5031 89.5412 38.2484 89.8776 33.2795V22.6398H93.9137C94.2687 27.6584 97.7006 31.9503 102.553 33.441C107.417 34.9379 112.705 33.3106 115.863 29.3478V34.0124H118.516V9.57764H115.863V14.2174L115.857 14.2298ZM77.3832 31.3665C72.3069 31.2733 68.1712 27.3043 67.9158 22.2795C67.6604 17.2547 71.3664 12.8882 76.4115 12.2857C81.4628 11.6832 86.1218 15.0621 87.0623 20.0186H74.5367V22.646H87.1931C86.7446 27.6522 82.4656 31.4596 77.3894 31.3665H77.3832ZM115.844 22.2795C115.589 27.3043 111.447 31.2733 106.377 31.3665C101.307 31.4596 97.0279 27.6522 96.5732 22.646H109.198V20.0186H96.704C97.6445 15.0621 102.303 11.6832 107.355 12.2857C112.394 12.8882 116.106 17.2547 115.844 22.2795Z"
                    fill="black"
                  />
                  <path
                    d="M175.377 9.65839C168.799 8.95031 162.826 13.5217 161.861 20.0124H154.505V1H151.826V20.0124H145.181C145.417 15.7205 142.845 11.795 138.846 10.2422C135.009 8.75156 130.643 9.74534 127.847 12.7453V9.58385H125.168V34.0186H127.847V19.5093C127.847 16.9193 129.267 14.5093 131.534 13.2112C133.801 11.913 136.592 11.913 138.852 13.2112C141.269 14.5901 142.695 17.2236 142.496 20.0124H134.505V22.6398H142.515V34.0186H145.168V22.6398H151.826V24.1056C151.826 26.7329 152.879 29.2547 154.754 31.118C156.629 32.9752 159.164 34.0186 161.811 34.0248V31.3975C161.811 31.3975 161.811 31.3851 161.811 31.3665C157.787 31.3416 154.536 28.1056 154.536 24.1118V22.646H161.761C162.116 27.6832 165.56 31.9752 170.431 33.4596C175.296 34.9379 180.571 33.3043 183.717 29.3416C183.523 29.1863 181.642 27.7019 181.642 27.7019C179.195 30.7888 175.096 32.087 171.297 30.9689C167.497 29.8509 164.769 26.5528 164.421 22.6398H186.326C186.787 16.0994 181.954 10.3665 175.377 9.65839ZM183.511 20.0124H164.551C165.411 15.4907 169.397 12.2112 174.044 12.2112C178.69 12.2112 180.353 13.8882 182.097 16.4969C182.795 17.5342 183.293 18.7205 183.536 20.0124H183.505H183.511Z"
                    fill="black"
                  />
                  <path
                    d="M203 9.55901C200.222 9.57143 197.575 10.7267 195.694 12.7515V9.59006H193.016V34.0248H195.694V19.5031C195.694 17.5776 196.466 15.7329 197.837 14.3727C199.207 13.0124 201.063 12.2484 203 12.2484V9.59006C203 9.59006 203 9.57764 203 9.56522V9.55901Z"
                    fill="black"
                  />
                </svg>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsMenuOpen(false)}
                  className="h-8 w-8"
                  aria-label="Закрыть меню"
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>
              <div className="p-4 space-y-4">
                {/* Основные ссылки */}
                <div className="space-y-2">
                  <Link href="/women" className="block p-3 text-sm font-medium hover:bg-gray-50 rounded-lg transition-colors">
                    ЖЕНСКОЕ
                  </Link>
                  <Link href="/men" className="block p-3 text-sm font-medium hover:bg-gray-50 rounded-lg transition-colors">
                    МУЖСКОЕ
                  </Link>
                  <Link href="/kids" className="block p-3 text-sm font-medium hover:bg-gray-50 rounded-lg transition-colors">
                    ДЕТСКОЕ
                  </Link>
                </div>

                <div className="border-t pt-4">
                  <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-3">КАТЕГОРИИ</h3>
                  <div className="space-y-2">
                    {mainCategories.map((category) => (
                      <Link
                        key={category.name}
                        href={category.href}
                        className="block p-3 text-sm hover:bg-gray-50 rounded-lg transition-colors"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {category.name}
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="border-t pt-4">
                  <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-3">АККАУНТ</h3>
                  <div className="space-y-2">
                    <Link href="/profile" className="block p-3 text-sm hover:bg-gray-50 rounded-lg transition-colors" onClick={() => setIsMenuOpen(false)}>
                      Профиль
                    </Link>
                    <Link href="/favorites" className="block p-3 text-sm hover:bg-gray-50 rounded-lg transition-colors" onClick={() => setIsMenuOpen(false)}>
                      Избранное
                    </Link>
                    <Link href="/cart" className="block p-3 text-sm hover:bg-gray-50 rounded-lg transition-colors" onClick={() => setIsMenuOpen(false)}>
                      Корзина
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
