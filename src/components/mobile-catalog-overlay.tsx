"use client"
import Link from "next/link"
import { X, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

interface MobileCatalogOverlayProps {
  isOpen: boolean
  onClose: () => void
}

const catalogCategories = [
  {
    title: "Женщинам",
    items: [
      { name: "Новинки", href: "/women/new", badge: "NEW" },
      { name: "Одежда", href: "/women/clothing" },
      { name: "Обувь", href: "/women/shoes" },
      { name: "Сумки", href: "/women/bags" },
      { name: "Аксессуары", href: "/women/accessories" },
      { name: "Красота", href: "/women/beauty" },
    ],
  },
  {
    title: "Мужчинам",
    items: [
      { name: "Новинки", href: "/men/new", badge: "NEW" },
      { name: "Одежда", href: "/men/clothing" },
      { name: "Обувь", href: "/men/shoes" },
      { name: "Аксессуары", href: "/men/accessories" },
    ],
  },
  {
    title: "Детям",
    items: [
      { name: "Новинки", href: "/kids/new", badge: "NEW" },
      { name: "Девочкам", href: "/kids/girls" },
      { name: "Мальчикам", href: "/kids/boys" },
      { name: "Обувь", href: "/kids/shoes" },
    ],
  },
]

export default function MobileCatalogOverlay({ isOpen, onClose }: MobileCatalogOverlayProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 bg-white md:hidden">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b">
        <h1 className="text-lg font-semibold">Каталог</h1>
        <Button variant="ghost" size="icon" onClick={onClose}>
          <X className="h-5 w-5" />
        </Button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {catalogCategories.map((category, categoryIndex) => (
          <div key={category.title} className="border-b border-gray-100 last:border-0">
            <div className="p-4 bg-gray-50">
              <h2 className="font-medium text-gray-900">{category.title}</h2>
            </div>
            <div className="divide-y divide-gray-100">
              {category.items.map((item, itemIndex) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={onClose}
                  className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium">{item.name}</span>
                    {item.badge && (
                      <span className="px-2 py-1 bg-red-100 text-red-600 text-xs font-medium rounded">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <ChevronRight className="h-4 w-4 text-gray-400" />
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
