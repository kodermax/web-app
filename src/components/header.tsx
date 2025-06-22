"use client"

import type React from "react"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Search, User, Menu, X, ChevronRight, Heart, ShoppingBag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

const menuCategories = {
  women: {
    title: "Женщинам",
    subcategories: [
      { name: "Новинки", href: "/women/new" },
      {
        name: "Одежда",
        href: "/women/clothing",
        items: [
          "Платья",
          "Блузы и рубашки",
          "Юбки",
          "Брюки",
          "Джинсы",
          "Жакеты и пиджаки",
          "Пальто и верхняя одежда",
          "Свитеры и кардиганы",
          "Топы и футболки",
          "Нижнее белье",
        ],
      },
      { name: "Обувь", href: "/women/shoes", items: ["Туфли", "Сапоги", "Ботинки", "Кроссовки", "Сандалии"] },
      { name: "Сумки", href: "/women/bags", items: ["Сумки через плечо", "Клатчи", "Рюкзаки", "Кошельки"] },
      { name: "Аксессуары", href: "/women/accessories", items: ["Украшения", "Часы", "Шарфы", "Очки", "Ремни"] },
      { name: "Красота", href: "/women/beauty", items: ["Парфюмерия", "Макияж", "Уход за кожей", "Уход за волосами"] },
      { name: "Бренды", href: "/women/brands" },
    ],
  },
  men: {
    title: "Мужчинам",
    subcategories: [
      { name: "Новинки", href: "/men/new" },
      { name: "Одежда", href: "/men/clothing", items: ["Костюмы", "Рубашки", "Джинсы", "Свитеры", "Куртки"] },
      { name: "Обувь", href: "/men/shoes", items: ["Ботинки", "Кроссовки", "Лоферы", "Сандалии"] },
      { name: "Аксессуары", href: "/men/accessories", items: ["Часы", "Ремни", "Кошельки", "Запонки", "Очки"] },
      { name: "Бренды", href: "/men/brands" },
    ],
  },
  kids: {
    title: "Детям",
    subcategories: [
      { name: "Новинки", href: "/kids/new" },
      { name: "Девочкам", href: "/kids/girls", items: ["Платья", "Блузы", "Юбки", "Брюки"] },
      { name: "Мальчикам", href: "/kids/boys", items: ["Рубашки", "Брюки", "Свитеры", "Куртки"] },
      { name: "Обувь", href: "/kids/shoes", items: ["Кроссовки", "Ботинки", "Сандалии"] },
      { name: "Бренды", href: "/kids/brands" },
    ],
  },
}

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
        onClick={() => {
          onClick()
          setIsExpanded(!isExpanded)
        }}
        className={`w-full flex items-center justify-between p-3 rounded-lg text-left transition-colors ${
          isActive ? "bg-gray-100 text-foreground" : "text-muted-foreground hover:bg-gray-50"
        }`}
      >
        <span className="font-medium">{category.title}</span>
        <ChevronRight className={`h-4 w-4 transition-transform ${isExpanded ? "rotate-90" : ""}`} />
      </button>

      {isExpanded && (
        <div className="pl-4 space-y-1 animate-in slide-in-from-top-2 duration-200">
          {category.subcategories.map((subcategory) => (
            <div key={subcategory.name}>
              <Link
                href={subcategory.href}
                className="block p-2 text-sm text-muted-foreground hover:text-foreground hover:bg-gray-50 rounded"
              >
                {subcategory.name}
              </Link>
              {subcategory.items && (
                <div className="pl-4 space-y-1 mt-1">
                  {subcategory.items.map((item: string) => (
                    <Link
                      key={item}
                      href={`${subcategory.href}/${item.toLowerCase().replace(/\s+/g, "-").replace(/и\s/g, "")}`}
                      className="block p-1 text-xs text-muted-foreground hover:text-foreground"
                    >
                      {item}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

interface MobileMenuItemProps {
  icon?: React.ReactNode
  label: string
  href: string
  badge?: string | number
}

function MobileMenuItem({ icon, label, href, badge }: MobileMenuItemProps) {
  return (
    <Link
      href={href}
      className="flex items-center justify-between p-3 rounded-lg text-muted-foreground hover:text-foreground hover:bg-gray-50 transition-colors"
    >
      <div className="flex items-center gap-3">
        {icon}
        <span className="font-medium">{label}</span>
      </div>
      {badge && (
        <Badge variant="secondary" className="text-xs">
          {badge}
        </Badge>
      )}
    </Link>
  )
}

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeCategory, setActiveCategory] = useState<keyof typeof menuCategories>("women")
  const [hoveredSubcategory, setHoveredSubcategory] = useState<string | null>(null)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  return (
    <header className="sticky top-0 z-[100] w-full bg-white">
      <div className="container mx-auto px-0">
        {/* Main header - Level 1 */}
        <div className="flex items-center justify-between h-20 px-3">
          {/* Left - Main Categories */}
          <div className="flex items-center">
            <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>

            <nav className="hidden md:flex items-center space-x-8">
              {Object.entries(menuCategories).map(([key, category]) => (
                <div key={key} className="relative group">
                  <button
                    onClick={() => setActiveCategory(key as keyof typeof menuCategories)}
                    className={`font-medium transition-colors hover:text-foreground text-base uppercase ${
                      activeCategory === key ? "text-foreground border-b-2 border-black" : "text-muted-foreground"
                    }`}
                  >
                    {category.title}
                  </button>

                  {/* Submenu dropdown */}
                  <div className="absolute top-full left-0 mt-2 w-64 bg-white border rounded-lg shadow-lg p-4 z-[110] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                    <div className="space-y-2">
                      {category.subcategories.map((subcategory) => (
                        <div key={subcategory.name}>
                          <Link
                            href={subcategory.href}
                            className="block text-sm font-medium text-foreground hover:text-primary transition-colors py-1"
                          >
                            {subcategory.name}
                          </Link>
                          {subcategory.items && (
                            <div className="pl-3 space-y-1 mt-1">
                              {subcategory.items.slice(0, 6).map((item: string) => (
                                <Link
                                  key={item}
                                  href={`${subcategory.href}/${item.toLowerCase().replace(/\s+/g, "-").replace(/и\s/g, "")}`}
                                  className="block text-xs text-muted-foreground hover:text-foreground transition-colors"
                                >
                                  {item}
                                </Link>
                              ))}
                              {subcategory.items.length > 6 && (
                                <Link
                                  href={subcategory.href}
                                  className="block text-xs text-primary hover:text-primary/80 transition-colors font-medium"
                                >
                                  Показать все →
                                </Link>
                              )}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </nav>
          </div>

          {/* Center - Logo */}
          <Link href="/" className="flex items-center">
            <Image src="/logo.svg" alt="Eleganter" width={300} height={90} className="h-12 md:h-20 w-auto" priority />
          </Link>

          {/* Right - Actions */}
          <div className="flex items-center space-x-2">
            {!isSearchOpen ? (
              <Button variant="ghost" size="icon" onClick={() => setIsSearchOpen(true)}>
                <Search className="h-5 w-5" />
              </Button>
            ) : (
              <div className="relative w-64 md:w-96">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Поиск товаров..."
                  className="pl-10 w-full"
                  autoFocus
                  onBlur={() => setIsSearchOpen(false)}
                  onKeyDown={(e) => {
                    if (e.key === "Escape") {
                      setIsSearchOpen(false)
                    }
                  }}
                />
              </div>
            )}

            {/* Desktop Actions */}
            <div className="hidden md:flex items-center space-x-2">
              <Button variant="ghost" size="icon" asChild>
                <Link href="/favorites" className="relative">
                  <Heart className="h-5 w-5" />
                  <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-primary text-xs text-primary-foreground flex items-center justify-center">
                    3
                  </span>
                </Link>
              </Button>

              <Button variant="ghost" size="icon" asChild>
                <Link href="/cart" className="relative">
                  <ShoppingBag className="h-5 w-5" />
                  <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-primary text-xs text-primary-foreground flex items-center justify-center">
                    2
                  </span>
                </Link>
              </Button>

              <Button variant="ghost" size="icon" asChild>
                <Link href="/profile">
                  <User className="h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Level 2 - Subcategories */}
        <div className="hidden md:block border-b bg-white">
          <div className="flex items-center py-2.5 justify-start space-x-10 mx-4">
            {menuCategories[activeCategory].subcategories.map((subcategory) => (
              <div
                key={subcategory.name}
                className="relative font-medium"
                onMouseEnter={() => setHoveredSubcategory(subcategory.name)}
                onMouseLeave={() => setHoveredSubcategory(null)}
              >
                <Link
                  href={subcategory.href}
                  className="hover:text-foreground transition-colors leading-8 font-normal text-sm text-slate-800"
                >
                  {subcategory.name}
                </Link>

                {/* Dropdown for subcategories with items */}
                {subcategory.items && hoveredSubcategory === subcategory.name && (
                  <div className="absolute top-full left-0 mt-2 w-56 bg-white border rounded-lg shadow-lg p-4 z-[110]">
                    <div className="space-y-2">
                      {subcategory.items.map((item) => (
                        <Link
                          key={item}
                          href={`${subcategory.href}/${item.toLowerCase().replace(/\s+/g, "-").replace(/и\s/g, "")}`}
                          className="block text-sm text-muted-foreground hover:text-foreground transition-colors"
                        >
                          {item}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Level 3 - Main Category Tabs - Mobile Only */}
        <div className="border-b bg-white md:hidden">
          <div className="flex items-center py-3 px-6">
            <div className="flex items-center justify-center gap-1 text-xs bg-gray-50 rounded-lg p-1 border border-gray-200 w-full">
              <Link
                href="/women"
                className="flex-1 text-center px-4 py-2.5 font-medium text-white bg-black rounded-md shadow-sm hover:bg-gray-800 transition-all duration-200 whitespace-nowrap"
              >
                ЖЕНЩИНАМ
              </Link>
              <Link
                href="/men"
                className="flex-1 text-center px-4 py-2.5 font-medium text-gray-700 hover:text-black hover:bg-white rounded-md transition-all duration-200 whitespace-nowrap hover:shadow-sm"
              >
                МУЖЧИНАМ
              </Link>
              <Link
                href="/kids"
                className="flex-1 text-center px-4 py-2.5 font-medium text-gray-700 hover:text-black hover:bg-white rounded-md transition-all duration-200 whitespace-nowrap hover:shadow-sm"
              >
                ДЕТЯМ
              </Link>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && isMounted && (
          <div className="fixed inset-0 z-[120] md:hidden">
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/50" onClick={() => setIsMenuOpen(false)} />

            {/* Menu Panel */}
            <div className="absolute inset-y-0 left-0 w-full bg-white transform transition-transform duration-300 ease-in-out">
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b">
                <Image src="/logo.svg" alt="Eleganter" width={100} height={32} className="h-8 w-auto" />
                <Button variant="ghost" size="icon" onClick={() => setIsMenuOpen(false)}>
                  <X className="h-6 w-6" />
                </Button>
              </div>

              {/* Search */}
              <div className="p-4 border-b">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Поиск товаров..." className="pl-10 h-12" />
                </div>
              </div>

              {/* Menu Content */}
              <div className="flex-1 overflow-y-auto">
                {/* Main Categories */}
                <div className="p-4 space-y-1">
                  {Object.entries(menuCategories).map(([key, category]) => (
                    <MobileCategoryItem
                      key={key}
                      category={category}
                      isActive={activeCategory === key}
                      onClick={() => setActiveCategory(key as keyof typeof menuCategories)}
                    />
                  ))}
                </div>

                {/* Divider */}
                <div className="h-2 bg-gray-100" />

                {/* User Actions */}
                <div className="p-4 space-y-1">
                  <MobileMenuItem icon={<User className="h-5 w-5" />} label="Мой аккаунт" href="/profile" />
                </div>

                {/* Divider */}
                <div className="h-2 bg-gray-100" />

                {/* Additional Links */}
                <div className="p-4 space-y-1">
                  <MobileMenuItem label="Контакты" href="/contact" />
                  <MobileMenuItem label="Помощь" href="/help" />
                  <MobileMenuItem label="О нас" href="/about" />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
