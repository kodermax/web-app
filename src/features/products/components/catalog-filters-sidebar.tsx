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
import { Switch } from "@qco/ui/components/switch";
import { ChevronDown, X } from "lucide-react";
import { useState } from "react";
import type { CatalogFilters } from "../types/catalog";

interface CatalogFiltersSidebarProps {
  filters: CatalogFilters;
  onFilterChange: (filterType: keyof CatalogFilters, value: any) => void;
  onClearFilters: () => void;
}


export default function CatalogFiltersSidebar({
  filters,
  onFilterChange,
  onClearFilters,
}: CatalogFiltersSidebarProps) {
  const [openSections, setOpenSections] = useState<string[]>([
    "price",
    "brands",
    "sizes",
    "colors",
  ]);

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

      {/* В наличии */}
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

      <Separator />

      {/* Цена */}
      <Collapsible
        open={isSectionOpen("price")}
        onOpenChange={() => toggleSection("price")}
      >
        <CollapsibleTrigger className="flex items-center justify-between w-full">
          <h4 className="font-medium">Цена</h4>
          <ChevronDown
            className={`h-4 w-4 transition-transform ${isSectionOpen("price") ? "rotate-180" : ""}`}
          />
        </CollapsibleTrigger>
        <CollapsibleContent className="pt-4 space-y-4">
          <div className="px-2">
            <Slider
              value={filters.priceRange}
              onValueChange={(value) =>
                onFilterChange("priceRange", value as [number, number])
              }
              max={500000}
              step={5000}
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


    </div>
  );
}
