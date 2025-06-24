"use client"

import { useState } from "react"
import Link from "next/link"
import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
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
        return "БРЕНДЫ ЖЕНСКИХ ТОВАРОВ"
      case "men":
        return "БРЕНДЫ МУЖСКИХ ТОВАРОВ"
      case "kids":
        return "БРЕНДЫ ДЕТСКИХ ТОВАРОВ"
      default:
        return "ВСЕ БРЕНДЫ"
    }
  }

  // Group brands by first letter for alphabetical listing
  const brandsByLetter = filteredBrands.reduce(
    (acc, brand) => {
      const letter = brand.name.charAt(0).toUpperCase()
      if (!acc[letter]) {
        acc[letter] = []
      }
      acc[letter].push(brand)
      return acc
    },
    {} as Record<string, typeof brands>,
  )

  return (
    <div className="space-y-12">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-2xl font-bold tracking-wider mb-8">{getCategoryTitle()}</h1>

        {/* Search */}
        <div className="max-w-md mx-auto mb-12">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="НАЙТИ БРЕНД"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 h-12 text-center border-0 border-b border-gray-300 rounded-none bg-transparent focus:border-black focus:ring-0"
            />
          </div>
        </div>
      </div>

      {/* Featured Brands Grid */}
      {!searchQuery && !selectedLetter && (
        <div className="mb-16">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 md:gap-12">
            {brands.slice(0, 15).map((brand) => (
              <Link key={brand.id} href={`/brands/${brand.id}`} className="group block">
                <div className="aspect-[3/2] flex items-center justify-center p-4 hover:bg-gray-50 transition-colors">
                  <div className="text-center">
                    <div className="text-lg md:text-xl font-bold tracking-wider text-black group-hover:text-gray-600 transition-colors">
                      {brand.name}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Alphabet Filter */}
      <div className="flex flex-wrap justify-center gap-2 md:gap-4 text-sm tracking-wider">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setSelectedLetter(null)}
          className={`h-8 px-2 ${selectedLetter === null ? "text-black font-bold" : "text-gray-400 hover:text-black"}`}
        >
          ВСЕ
        </Button>
        {availableLetters.map((letter) => (
          <Button
            key={letter}
            variant="ghost"
            size="sm"
            onClick={() => setSelectedLetter(letter)}
            className={`h-8 px-2 ${selectedLetter === letter ? "text-black font-bold" : "text-gray-400 hover:text-black"}`}
          >
            {letter}
          </Button>
        ))}
        {/* Additional characters like numbers */}
        {["1", "2", "3", "4", "7", "№"].map((char) => (
          <Button key={char} variant="ghost" size="sm" className="h-8 px-2 text-gray-400 hover:text-black">
            {char}
          </Button>
        ))}
      </div>

      {/* Alphabetical Brand Listing */}
      {(selectedLetter || searchQuery) && (
        <div className="space-y-12">
          {Object.entries(brandsByLetter)
            .sort(([a], [b]) => a.localeCompare(b))
            .map(([letter, letterBrands]) => (
              <div key={letter}>
                <h2 className="text-4xl font-bold mb-8 text-center">{letter}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-4">
                  {letterBrands.map((brand) => (
                    <Link
                      key={brand.id}
                      href={`/brands/${brand.id}`}
                      className="text-sm tracking-wide hover:text-gray-600 transition-colors py-1"
                    >
                      {brand.name}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
        </div>
      )}

      {/* No Results */}
      {filteredBrands.length === 0 && (searchQuery || selectedLetter) && (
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
      )}
    </div>
  )
}
