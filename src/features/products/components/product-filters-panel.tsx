"use client"

import { useState } from "react"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { ChevronDown, X } from "lucide-react"
import type { CatalogFilters } from "../types/catalog"

interface ProductFiltersPanelProps {
  filters: CatalogFilters
  onFilterChange: (filterType: keyof CatalogFilters, value: any) => void
  onClearFilters: () => void
}

const brands = [
  { id: "chanel", name: "CHANEL", count: 24 },
  { id: "hermès", name: "HERMÈS", count: 18 },
  { id: "gucci", name: "GUCCI", count: 32 },
  { id: "christian louboutin", name: "CHRISTIAN LOUBOUTIN", count: 15 },
  { id: "dior", name: "DIOR", count: 30 },
  { id: "prada", name: "PRADA", count: 28 },
  { id: "versace", name: "VERSACE", count: 22 },
  { id: "burberry", name: "BURBERRY", count: 19 },
  { id: "tiffany & co.", name: "TIFFANY & CO.", count: 12 },
  { id: "rolex", name: "ROLEX", count: 8 },
]

const sizes = [
  "XS",
  "S",
  "M",
  "L",
  "XL",
  "XXL",
  "35",
  "36",
  "37",
  "38",
  "39",
  "40",
  "41",
  "42",
  "46",
  "48",
  "50",
  "52",
  "54",
]

const colors = [
  { value: "black", label: "Черный", hex: "#000000" },
  { value: "white", label: "Белый", hex: "#FFFFFF" },
  { value: "red", label: "Красный", hex: "#FF0000" },
  { value: "blue", label: "Синий", hex: "#0000FF" },
  { value: "navy", label: "Темно-синий", hex: "#000080" },
  { value: "brown", label: "Коричневый", hex: "#A52A2A" },
  { value: "beige", label: "Бежевый", hex: "#F5F5DC" },
  { value: "gray", label: "Серый", hex: "#808080" },
  { value: "gold", label: "Золотой", hex: "#FFD700" },
  { value: "silver", label: "Серебряный", hex: "#C0C0C0" },
  { value: "pink", label: "Розовый", hex: "#FFC0CB" },
]

export default function ProductFiltersPanel({ filters, onFilterChange, onClearFilters }: ProductFiltersPanelProps) {
  const [openSections, setOpenSections] = useState<string[]>(["price", "brands", "sizes", "colors"])

  const toggleSection = (section: string) => {
    setOpenSections((prev) => (prev.includes(section) ? prev.filter((s) => s !== section) : [...prev, section]))
  }

  const isSectionOpen = (section: string) => openSections.includes(section)

  const handleBrandChange = (brandId: string, checked: boolean) => {
    const newBrands = checked ? [...filters.brands, brandId] : filters.brands.filter((id) => id !== brandId)
    onFilterChange("brands", newBrands)
  }

  const handleSizeChange = (size: string, checked: boolean) => {
    const newSizes = checked ? [...filters.sizes, size] : filters.sizes.filter((s) => s !== size)
    onFilterChange("sizes", newSizes)
  }

  const handleColorChange = (color: string, checked: boolean) => {
    const newColors = checked ? [...filters.colors, color] : filters.colors.filter((c) => c !== color)
    onFilterChange("colors", newColors)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-lg">Фильтры</h3>
        <Button
          variant="ghost"
          size="sm"
          onClick={onClearFilters}
          className="text-sm text-muted-foreground hover:text-foreground"
        >
          <X className="w-4 h-4 mr-1" />
          Очистить
        </Button>
      </div>

      {/* Быстрые фильтры */}
      <div className="space-y-3">
        <div className="flex items-center space-x-2">
          <Switch
            id="in-stock"
            checked={filters.inStock}
            onCheckedChange={(checked) => onFilterChange("inStock", checked)}
          />
          <Label htmlFor="in-stock" className="text-sm">
            Только в наличии
          </Label>
        </div>

        <div className="flex items-center space-x-2">
          <Switch
            id="on-sale"
            checked={filters.onSale}
            onCheckedChange={(checked) => onFilterChange("onSale", checked)}
          />
          <Label htmlFor="on-sale" className="text-sm">
            Только со скидкой
          </Label>
        </div>
      </div>

      <Separator />

      {/* Цена */}
      <Collapsible open={isSectionOpen("price")} onOpenChange={() => toggleSection("price")}>
        <CollapsibleTrigger className="flex items-center justify-between w-full">
          <h4 className="font-medium">Цена</h4>
          <ChevronDown className={`h-4 w-4 transition-transform ${isSectionOpen("price") ? "rotate-180" : ""}`} />
        </CollapsibleTrigger>
        <CollapsibleContent className="pt-4 space-y-4">
          <div className="px-2">
            <Slider
              value={filters.priceRange}
              onValueChange={(value) => onFilterChange("priceRange", value as [number, number])}
              max={1000000}
              step={10000}
              className="w-full"
            />
            <div className="flex justify-between text-sm text-muted-foreground mt-2">
              <span>{filters.priceRange[0].toLocaleString("ru-RU")} ₽</span>
              <span>{filters.priceRange[1].toLocaleString("ru-RU")} ₽</span>
            </div>
          </div>
        </CollapsibleContent>
      </Collapsible>

      <Separator />

      {/* Бренды */}
      <Collapsible open={isSectionOpen("brands")} onOpenChange={() => toggleSection("brands")}>
        <CollapsibleTrigger className="flex items-center justify-between w-full">
          <h4 className="font-medium">Бренды</h4>
          <ChevronDown className={`h-4 w-4 transition-transform ${isSectionOpen("brands") ? "rotate-180" : ""}`} />
        </CollapsibleTrigger>
        <CollapsibleContent className="pt-4 space-y-3 max-h-[300px] overflow-y-auto">
          {brands.map((brand) => (
            <div key={brand.id} className="flex items-center space-x-2">
              <Checkbox
                id={`brand-${brand.id}`}
                checked={filters.brands.includes(brand.id)}
                onCheckedChange={(checked) => handleBrandChange(brand.id, checked as boolean)}
              />
              <Label htmlFor={`brand-${brand.id}`} className="text-sm flex-1 cursor-pointer">
                {brand.name}
              </Label>
              <span className="text-xs text-muted-foreground">({brand.count})</span>
            </div>
          ))}
        </CollapsibleContent>
      </Collapsible>

      <Separator />

      {/* Размеры */}
      <Collapsible open={isSectionOpen("sizes")} onOpenChange={() => toggleSection("sizes")}>
        <CollapsibleTrigger className="flex items-center justify-between w-full">
          <h4 className="font-medium">Размеры</h4>
          <ChevronDown className={`h-4 w-4 transition-transform ${isSectionOpen("sizes") ? "rotate-180" : ""}`} />
        </CollapsibleTrigger>
        <CollapsibleContent className="pt-4">
          <div className="grid grid-cols-4 gap-2">
            {sizes.map((size) => (
              <div key={size} className="flex items-center space-x-1">
                <Checkbox
                  id={`size-${size}`}
                  checked={filters.sizes.includes(size)}
                  onCheckedChange={(checked) => handleSizeChange(size, checked as boolean)}
                />
                <Label htmlFor={`size-${size}`} className="text-sm cursor-pointer">
                  {size}
                </Label>
              </div>
            ))}
          </div>
        </CollapsibleContent>
      </Collapsible>

      <Separator />

      {/* Цвета */}
      <Collapsible open={isSectionOpen("colors")} onOpenChange={() => toggleSection("colors")}>
        <CollapsibleTrigger className="flex items-center justify-between w-full">
          <h4 className="font-medium">Цвета</h4>
          <ChevronDown className={`h-4 w-4 transition-transform ${isSectionOpen("colors") ? "rotate-180" : ""}`} />
        </CollapsibleTrigger>
        <CollapsibleContent className="pt-4">
          <div className="grid grid-cols-2 gap-3">
            {colors.map((color) => (
              <div key={color.value} className="flex items-center space-x-2">
                <Checkbox
                  id={`color-${color.value}`}
                  checked={filters.colors.includes(color.value)}
                  onCheckedChange={(checked) => handleColorChange(color.value, checked as boolean)}
                />
                <div className="flex items-center gap-2">
                  <div
                    className="w-4 h-4 border"
                    style={{
                      backgroundColor: color.hex,
                      borderColor: color.hex === "#FFFFFF" ? "#e2e2e2" : color.hex,
                    }}
                  />
                  <Label htmlFor={`color-${color.value}`} className="text-sm cursor-pointer">
                    {color.label}
                  </Label>
                </div>
              </div>
            ))}
          </div>
        </CollapsibleContent>
      </Collapsible>
    </div>
  )
}
