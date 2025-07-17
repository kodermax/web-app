"use client";

import { Button } from "@qco/ui/components/button";
import { Checkbox } from "@qco/ui/components/checkbox";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@qco/ui/components/collapsible";
import { Label } from "@qco/ui/components/label";
import { Separator } from "@qco/ui/components/separator";
import { Slider } from "@qco/ui/components/slider";
import { ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";

interface ProductFiltersProps {
  activeFilters: {
    brands: string[];
    priceRange: [number, number];
    sizes: string[];
    colors: string[];
  };
  onFilterChange: (filterType: string, value: any) => void;
}

const brands = [
  { id: "chanel", name: "CHANEL", count: 24 },
  { id: "hermes", name: "HERMÈS", count: 18 },
  { id: "gucci", name: "GUCCI", count: 32 },
  { id: "louboutin", name: "CHRISTIAN LOUBOUTIN", count: 15 },
  { id: "maxmara", name: "MAX MARA", count: 21 },
  { id: "tiffany", name: "TIFFANY & CO.", count: 12 },
  { id: "prada", name: "PRADA", count: 28 },
  { id: "dior", name: "DIOR", count: 30 },
  { id: "versace", name: "VERSACE", count: 22 },
  { id: "burberry", name: "BURBERRY", count: 19 },
];

const sizes = [
  { value: "XS", label: "XS" },
  { value: "S", label: "S" },
  { value: "M", label: "M" },
  { value: "L", label: "L" },
  { value: "XL", label: "XL" },
  { value: "XXL", label: "XXL" },
  { value: "35", label: "35" },
  { value: "36", label: "36" },
  { value: "37", label: "37" },
  { value: "38", label: "38" },
  { value: "39", label: "39" },
  { value: "40", label: "40" },
  { value: "41", label: "41" },
  { value: "42", label: "42" },
];

const colors = [
  { value: "black", label: "Черный", hex: "#000000" },
  { value: "white", label: "Белый", hex: "#FFFFFF" },
  { value: "red", label: "Красный", hex: "#FF0000" },
  { value: "blue", label: "Синий", hex: "#0000FF" },
  { value: "green", label: "Зеленый", hex: "#008000" },
  { value: "beige", label: "Бежевый", hex: "#F5F5DC" },
  { value: "brown", label: "Коричневый", hex: "#A52A2A" },
  { value: "gold", label: "Золотой", hex: "#FFD700" },
  { value: "silver", label: "Серебряный", hex: "#C0C0C0" },
  { value: "pink", label: "Розовый", hex: "#FFC0CB" },
];

export default function ProductFilters({
  activeFilters,
  onFilterChange,
}: ProductFiltersProps) {
  const [priceRange, setPriceRange] = useState<[number, number]>(
    activeFilters.priceRange,
  );
  const [openSections, setOpenSections] = useState<string[]>([
    "price",
    "brands",
    "sizes",
  ]);

  // Sync with parent component
  useEffect(() => {
    setPriceRange(activeFilters.priceRange);
  }, [activeFilters.priceRange]);

  const handleBrandChange = (brandId: string, checked: boolean) => {
    const newBrands = checked
      ? [...activeFilters.brands, brandId]
      : activeFilters.brands.filter((id) => id !== brandId);

    onFilterChange("brands", newBrands);
  };

  const handleSizeChange = (size: string, checked: boolean) => {
    const newSizes = checked
      ? [...activeFilters.sizes, size]
      : activeFilters.sizes.filter((s) => s !== size);

    onFilterChange("sizes", newSizes);
  };

  const handleColorChange = (color: string, checked: boolean) => {
    const newColors = checked
      ? [...activeFilters.colors, color]
      : activeFilters.colors.filter((c) => c !== color);

    onFilterChange("colors", newColors);
  };

  const handlePriceChange = (value: number[]) => {
    setPriceRange([value[0], value[1]]);
  };

  const applyPriceRange = () => {
    onFilterChange("priceRange", priceRange);
  };

  const toggleSection = (section: string) => {
    setOpenSections((prev) =>
      prev.includes(section)
        ? prev.filter((s) => s !== section)
        : [...prev, section],
    );
  };

  const isSectionOpen = (section: string) => openSections.includes(section);

  return (
    <div className="space-y-6">
      <h3 className="font-semibold">Фильтры</h3>

      {/* Price Range */}
      <Collapsible
        open={isSectionOpen("price")}
        onOpenChange={() => toggleSection("price")}
      >
        <CollapsibleTrigger className="flex items-center justify-between w-full">
          <h4 className="font-medium text-sm">Цена</h4>
          <ChevronDown
            className={`h-4 w-4 transition-transform ${isSectionOpen("price") ? "rotate-180" : ""}`}
          />
        </CollapsibleTrigger>
        <CollapsibleContent className="pt-4 space-y-4">
          <div className="px-2">
            <Slider
              value={[priceRange[0], priceRange[1]]}
              onValueChange={handlePriceChange}
              onValueCommit={applyPriceRange}
              max={500000}
              step={5000}
              className="w-full"
            />
            <div className="flex justify-between text-sm text-muted-foreground mt-2">
              <span>{priceRange[0].toLocaleString("ru-RU")} ₽</span>
              <span>{priceRange[1].toLocaleString("ru-RU")} ₽</span>
            </div>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              className="w-full text-xs"
              onClick={applyPriceRange}
            >
              Применить
            </Button>
          </div>
        </CollapsibleContent>
      </Collapsible>

      <Separator />

      {/* Brands */}
      <Collapsible
        open={isSectionOpen("brands")}
        onOpenChange={() => toggleSection("brands")}
      >
        <CollapsibleTrigger className="flex items-center justify-between w-full">
          <h4 className="font-medium text-sm">Бренды</h4>
          <ChevronDown
            className={`h-4 w-4 transition-transform ${isSectionOpen("brands") ? "rotate-180" : ""}`}
          />
        </CollapsibleTrigger>
        <CollapsibleContent className="pt-4 space-y-3 max-h-[300px] overflow-y-auto pr-2">
          {brands.map((brand) => (
            <div key={brand.id} className="flex items-center space-x-2">
              <Checkbox
                id={`brand-${brand.id}`}
                checked={activeFilters.brands.includes(brand.id)}
                onCheckedChange={(checked) =>
                  handleBrandChange(brand.id, checked as boolean)
                }
              />
              <Label
                htmlFor={`brand-${brand.id}`}
                className="text-sm flex-1 cursor-pointer"
              >
                {brand.name}
              </Label>
              <span className="text-xs text-muted-foreground">
                ({brand.count})
              </span>
            </div>
          ))}
        </CollapsibleContent>
      </Collapsible>

      <Separator />

      {/* Sizes */}
      <Collapsible
        open={isSectionOpen("sizes")}
        onOpenChange={() => toggleSection("sizes")}
      >
        <CollapsibleTrigger className="flex items-center justify-between w-full">
          <h4 className="font-medium text-sm">Размеры</h4>
          <ChevronDown
            className={`h-4 w-4 transition-transform ${isSectionOpen("sizes") ? "rotate-180" : ""}`}
          />
        </CollapsibleTrigger>
        <CollapsibleContent className="pt-4">
          <div className="grid grid-cols-4 gap-2">
            {sizes.map((size) => (
              <div key={size.value} className="flex items-center space-x-1">
                <Checkbox
                  id={`size-${size.value}`}
                  checked={activeFilters.sizes.includes(size.value)}
                  onCheckedChange={(checked) =>
                    handleSizeChange(size.value, checked as boolean)
                  }
                />
                <Label
                  htmlFor={`size-${size.value}`}
                  className="text-sm cursor-pointer"
                >
                  {size.label}
                </Label>
              </div>
            ))}
          </div>
        </CollapsibleContent>
      </Collapsible>

      <Separator />

      {/* Colors */}
      <Collapsible
        open={isSectionOpen("colors")}
        onOpenChange={() => toggleSection("colors")}
      >
        <CollapsibleTrigger className="flex items-center justify-between w-full">
          <h4 className="font-medium text-sm">Цвета</h4>
          <ChevronDown
            className={`h-4 w-4 transition-transform ${isSectionOpen("colors") ? "rotate-180" : ""}`}
          />
        </CollapsibleTrigger>
        <CollapsibleContent className="pt-4">
          <div className="grid grid-cols-2 gap-3">
            {colors.map((color) => (
              <div key={color.value} className="flex items-center space-x-2">
                <Checkbox
                  id={`color-${color.value}`}
                  checked={activeFilters.colors.includes(color.value)}
                  onCheckedChange={(checked) =>
                    handleColorChange(color.value, checked as boolean)
                  }
                />
                <div className="flex items-center gap-2">
                  <div
                    className="w-4 h-4 rounded-full border"
                    style={{
                      backgroundColor: color.hex,
                      borderColor:
                        color.hex === "#FFFFFF" ? "#e2e2e2" : color.hex,
                    }}
                  />
                  <Label
                    htmlFor={`color-${color.value}`}
                    className="text-sm cursor-pointer"
                  >
                    {color.label}
                  </Label>
                </div>
              </div>
            ))}
          </div>
        </CollapsibleContent>
      </Collapsible>
    </div>
  );
}
