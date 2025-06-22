"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { brands } from "@/src/data/brands"

interface BrandsPageProps {
  category?: "women" | "men" | "kids"
}

export default function BrandsPage({ category }: BrandsPageProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedLetter, setSelectedLetter] = useState<string | null>(null)

  // Filter brands based on category if provided
  const filteredBrands = brands.filter((brand) => {
    const matchesSearch = brand.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory =
      !category ||
      brand.categories.some((cat) => {
        if (category === "women")
          return (
            cat.includes("Одежда") ||
            cat.includes("Сумки") ||
            cat.includes("Обувь") ||
            cat.includes("Аксессуары") ||
            cat.includes("Парфюмерия") ||
            cat.includes("Украшения")
          )
        if (category === "men")
          return cat.includes("Одежда") || cat.includes("Обувь") || cat.includes("Аксессуары") || cat.includes("Часы")
        if (category === "kids") return cat.includes("Одежда") || cat.includes("Обувь")
        return true
      })
    const matchesLetter = !selectedLetter || brand.name.charAt(0).toUpperCase() === selectedLetter

    return matchesSearch && matchesCategory && matchesLetter
  })

  // Get unique first letters for alphabet filter
  const availableLetters = Array.from(new Set(brands.map((brand) => brand.name.charAt(0).toUpperCase()))).sort()

  const getCategoryTitle = () => {
    switch (category) {
      case "women":
        return "Женские бренды"
      case "men":
        return "Мужские бренды"
      case "kids":
        return "Детские бренды"
      default:
        return "Все бренды"
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="font-playfair text-3xl md:text-4xl font-bold mb-4">{getCategoryTitle()}</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Откройте для себя коллекции ведущих мировых брендов класса люкс. От классических домов моды до современных
          дизайнеров.
        </p>
      </div>

      {/* Search */}
      <div className="max-w-md mx-auto">
        <div className="relative">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Поиск брендов..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 h-12"
          />
        </div>
      </div>

      {/* Alphabet Filter */}
      <div className="flex flex-wrap justify-center gap-2">
        <Button
          variant={selectedLetter === null ? "default" : "outline"}
          size="sm"
          onClick={() => setSelectedLetter(null)}
        >
          Все
        </Button>
        {availableLetters.map((letter) => (
          <Button
            key={letter}
            variant={selectedLetter === letter ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedLetter(letter)}
            className="w-10 h-10 p-0"
          >
            {letter}
          </Button>
        ))}
      </div>

      {/* Results Count */}
      <div className="text-center">
        <p className="text-muted-foreground">
          Найдено {filteredBrands.length}{" "}
          {filteredBrands.length === 1 ? "бренд" : filteredBrands.length < 5 ? "бренда" : "брендов"}
        </p>
      </div>

      {/* Brands Grid */}
      {filteredBrands.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-muted-foreground mb-4">По вашему запросу ничего не найдено</p>
          <Button
            variant="outline"
            onClick={() => {
              setSearchQuery("")
              setSelectedLetter(null)
            }}
          >
            Сбросить фильтры
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredBrands.map((brand) => (
            <Link key={brand.id} href={`/brands/${brand.id}`} className="group block">
              <div className="bg-white border rounded-lg p-6 hover:shadow-lg transition-all duration-300 group-hover:scale-105">
                {/* Brand Logo */}
                <div className="aspect-[3/2] mb-4 flex items-center justify-center bg-gray-50 rounded-lg">
                  <Image
                    src={brand.logo || "/placeholder.svg"}
                    alt={brand.name}
                    width={120}
                    height={80}
                    className="max-w-full max-h-full object-contain"
                  />
                </div>

                {/* Brand Info */}
                <div className="space-y-3">
                  <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">{brand.name}</h3>

                  <p className="text-sm text-muted-foreground line-clamp-2">{brand.description}</p>

                  {/* Brand Details */}
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{brand.country}</span>
                    <span>с {brand.founded}</span>
                  </div>

                  {/* Categories */}
                  <div className="flex flex-wrap gap-1">
                    {brand.categories.slice(0, 3).map((cat) => (
                      <Badge key={cat} variant="secondary" className="text-xs">
                        {cat}
                      </Badge>
                    ))}
                    {brand.categories.length > 3 && (
                      <Badge variant="secondary" className="text-xs">
                        +{brand.categories.length - 3}
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* Featured Brands Section */}
      {!searchQuery && !selectedLetter && (
        <div className="mt-16">
          <h2 className="font-playfair text-2xl font-bold text-center mb-8">Рекомендуемые бренды</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {brands.slice(0, 6).map((brand) => (
              <Link key={brand.id} href={`/brands/${brand.id}`} className="group block">
                <div className="aspect-square bg-gray-50 rounded-lg p-4 flex items-center justify-center hover:bg-gray-100 transition-colors">
                  <Image
                    src={brand.logo || "/placeholder.svg"}
                    alt={brand.name}
                    width={80}
                    height={60}
                    className="max-w-full max-h-full object-contain opacity-70 group-hover:opacity-100 transition-opacity"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
