"use client";

import { Button } from "@qco/ui/components/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@qco/ui/components/select";
import { Grid, List, SlidersHorizontal } from "lucide-react";
import type { SortOption, ViewMode } from "../types/catalog";

interface CatalogHeaderProps {
  title: string;
  productsCount: number;
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
  sortBy: string;
  onSortChange: (sort: string) => void;
  onFiltersToggle: () => void;
}

const sortOptions: SortOption[] = [
  { value: "newest", label: "Сначала новые" },
  { value: "price-low", label: "Сначала дешевые" },
  { value: "price-high", label: "Сначала дорогие" },
  { value: "popular", label: "Популярные" },
  { value: "rating", label: "По рейтингу" },
  { value: "name", label: "По алфавиту" },
];

export default function CatalogHeader({
  title,
  productsCount,
  viewMode,
  onViewModeChange,
  sortBy,
  onSortChange,
  onFiltersToggle,
}: CatalogHeaderProps) {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="font-playfair text-3xl md:text-4xl font-bold mb-2">
          {title}
        </h1>
        <p className="text-muted-foreground">
          {productsCount === 0
            ? "Товары не найдены"
            : `Найдено ${productsCount} товаров`}
        </p>
      </div>

      <div className="flex items-center justify-between">
        <Button
          variant="outline"
          size="sm"
          className="lg:hidden"
          onClick={onFiltersToggle}
        >
          <SlidersHorizontal className="h-4 w-4 mr-2" />
          Фильтры
        </Button>

        <div className="flex items-center gap-4 ml-auto">
          {/* Сортировка */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground hidden sm:inline">
              Сортировать:
            </span>
            <Select value={sortBy} onValueChange={onSortChange}>
              <SelectTrigger className="w-[180px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {sortOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Режим просмотра */}
          <div className="hidden md:flex border">
            <Button
              variant={viewMode === "grid" ? "default" : "ghost"}
              size="sm"
              onClick={() => onViewModeChange("grid")}
            >
              <Grid className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === "list" ? "default" : "ghost"}
              size="sm"
              onClick={() => onViewModeChange("list")}
            >
              <List className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
