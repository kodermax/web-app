"use client";

import { Button } from "@qco/ui/components/button";
import { Checkbox } from "@qco/ui/components/checkbox";
import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
} from "@qco/ui/components/collapsible";
import { Input } from "@qco/ui/components/input";
import { Label } from "@qco/ui/components/label";
import { Separator } from "@qco/ui/components/separator";
import { Skeleton } from "@qco/ui/components/skeleton";
import { Switch } from "@qco/ui/components/switch";
import { ChevronDown, X } from "lucide-react";
import { useState } from "react";
import { RangeSlider } from "@/components/ui/range-slider";
import { useCategoryFilters } from "../hooks/use-category-filters";
import type { CatalogFilters } from "../types/catalog";

interface ProductFiltersPanelDynamicProps {
    filters: CatalogFilters;
    onFilterChange: (filterType: keyof CatalogFilters, value: any) => void;
    onClearFilters: () => void;
    categorySlug: string; // Обязательный параметр категории
}

export default function ProductFiltersPanelDynamic({
    filters,
    onFilterChange,
    onClearFilters,
    categorySlug,
}: ProductFiltersPanelDynamicProps) {
    const [openSections, setOpenSections] = useState<string[]>([
        "price",
        "brands",
        "sizes",
        "colors",
    ]);

    // Используем новый хук для получения доступных фильтров
    const { filters: availableFilters, isPending, hasFilters } = useCategoryFilters(categorySlug);

    const toggleSection = (section: string) => {
        setOpenSections((prev) =>
            prev.includes(section)
                ? prev.filter((s) => s !== section)
                : [...prev, section],
        );
    };

    const handlePriceChange = (value: number[]) => {
        if (value.length === 2) {
            onFilterChange("priceRange", value as [number, number]);
        }
    };

    const handleMinPriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = Number.parseInt(e.target.value) || 0;
        const maxPrice = filters.priceRange[1];
        if (value <= maxPrice) {
            onFilterChange("priceRange", [value, maxPrice]);
        }
    };

    const handleMaxPriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = Number.parseInt(e.target.value) || 0;
        const minPrice = filters.priceRange[0];
        if (value >= minPrice) {
            onFilterChange("priceRange", [minPrice, value]);
        }
    };

    // Проверяем, есть ли валидный ценовой диапазон
    const hasValidPriceRange = availableFilters.priceRange.max > availableFilters.priceRange.min;

    const handleSizeChange = (size: string, checked: boolean) => {
        const currentSizes = filters.sizes || [];
        if (checked) {
            onFilterChange("sizes", [...currentSizes, size]);
        } else {
            onFilterChange("sizes", currentSizes.filter((s) => s !== size));
        }
    };

    const handleColorChange = (color: string, checked: boolean) => {
        const currentColors = filters.colors || [];
        if (checked) {
            onFilterChange("colors", [...currentColors, color]);
        } else {
            onFilterChange("colors", currentColors.filter((c) => c !== color));
        }
    };

    const handleBrandChange = (brand: string, checked: boolean) => {
        const currentBrands = filters.brands || [];
        if (checked) {
            onFilterChange("brands", [...currentBrands, brand]);
        } else {
            onFilterChange("brands", currentBrands.filter((b) => b !== brand));
        }
    };

    // Показываем скелетон во время загрузки
    if (isPending) {
        return (
            <div className="space-y-6">
                <div className="space-y-4">
                    <Skeleton className="h-6 w-20" />
                    <Skeleton className="h-32 w-full" />
                </div>
                <Separator />
                <div className="space-y-4">
                    <Skeleton className="h-6 w-16" />
                    <div className="space-y-2">
                        {Array.from({ length: 5 }).map((_, i) => (
                            <Skeleton key={i} className="h-4 w-full" />
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    // Если нет доступных фильтров, показываем сообщение
    if (!hasFilters) {
        return (
            <div className="text-center py-8">
                <p className="text-muted-foreground">
                    Нет доступных фильтров для данной категории
                </p>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Заголовок с количеством товаров */}
            <div className="flex items-center justify-between">
                <h3 className="font-semibold">Фильтры</h3>
                <span className="text-sm text-muted-foreground">
                    {availableFilters.totalProducts} товаров
                </span>
            </div>

            {/* Ценовой диапазон */}
            {hasValidPriceRange && (
                <>
                    <Collapsible
                        open={openSections.includes("price")}
                        onOpenChange={() => toggleSection("price")}
                    >
                        <CollapsibleTrigger className="flex w-full items-center justify-between">
                            <h4 className="font-medium">Цена</h4>
                            <ChevronDown className="h-4 w-4" />
                        </CollapsibleTrigger>
                        <CollapsibleContent className="space-y-4 pt-4">
                            <RangeSlider
                                value={filters.priceRange}
                                onValueChange={handlePriceChange}
                                max={availableFilters.priceRange.max}
                                min={availableFilters.priceRange.min}
                                step={1000}
                                className="w-full"
                            />
                            <div className="flex gap-2">
                                <Input
                                    type="number"
                                    placeholder="От"
                                    value={filters.priceRange[0]}
                                    onChange={handleMinPriceChange}
                                    min={availableFilters.priceRange.min}
                                    max={filters.priceRange[1]}
                                />
                                <Input
                                    type="number"
                                    placeholder="До"
                                    value={filters.priceRange[1]}
                                    onChange={handleMaxPriceChange}
                                    min={filters.priceRange[0]}
                                    max={availableFilters.priceRange.max}
                                />
                            </div>
                            <div className="text-sm text-muted-foreground">
                                {availableFilters.priceRange.min.toLocaleString()} ₽ - {availableFilters.priceRange.max.toLocaleString()} ₽
                            </div>
                        </CollapsibleContent>
                    </Collapsible>
                    <Separator />
                </>
            )}

            {/* Бренды */}
            {availableFilters.brands.length > 0 && (
                <>
                    <Collapsible
                        open={openSections.includes("brands")}
                        onOpenChange={() => toggleSection("brands")}
                    >
                        <CollapsibleTrigger className="flex w-full items-center justify-between">
                            <h4 className="font-medium">Бренды</h4>
                            <ChevronDown className="h-4 w-4" />
                        </CollapsibleTrigger>
                        <CollapsibleContent className="space-y-3 pt-4">
                            {availableFilters.brands.map((brand) => (
                                <div key={brand} className="flex items-center space-x-2">
                                    <Checkbox
                                        id={`brand-${brand}`}
                                        checked={filters.brands.includes(brand)}
                                        onCheckedChange={(checked) =>
                                            handleBrandChange(brand, checked as boolean)
                                        }
                                    />
                                    <Label
                                        htmlFor={`brand-${brand}`}
                                        className="text-sm font-normal cursor-pointer"
                                    >
                                        {brand}
                                    </Label>
                                </div>
                            ))}
                        </CollapsibleContent>
                    </Collapsible>
                    <Separator />
                </>
            )}

            {/* Размеры */}
            {availableFilters.sizes.length > 0 && (
                <>
                    <Collapsible
                        open={openSections.includes("sizes")}
                        onOpenChange={() => toggleSection("sizes")}
                    >
                        <CollapsibleTrigger className="flex w-full items-center justify-between">
                            <h4 className="font-medium">Размеры</h4>
                            <ChevronDown className="h-4 w-4" />
                        </CollapsibleTrigger>
                        <CollapsibleContent className="pt-4">
                            <div className="grid grid-cols-4 gap-2">
                                {availableFilters.sizes.map((size) => (
                                    <Label
                                        key={size}
                                        htmlFor={`size-${size}`}
                                        className={`
                      flex items-center justify-center h-10 border rounded cursor-pointer text-sm
                      ${filters.sizes.includes(size)
                                                ? "border-primary bg-primary text-primary-foreground"
                                                : "border-input hover:bg-accent"
                                            }
                    `}
                                    >
                                        <Checkbox
                                            id={`size-${size}`}
                                            checked={filters.sizes.includes(size)}
                                            onCheckedChange={(checked) =>
                                                handleSizeChange(size, checked as boolean)
                                            }
                                            className="sr-only"
                                        />
                                        {size}
                                    </Label>
                                ))}
                            </div>
                        </CollapsibleContent>
                    </Collapsible>
                    <Separator />
                </>
            )}

            {/* Цвета */}
            {availableFilters.colors.length > 0 && (
                <>
                    <Collapsible
                        open={openSections.includes("colors")}
                        onOpenChange={() => toggleSection("colors")}
                    >
                        <CollapsibleTrigger className="flex w-full items-center justify-between">
                            <h4 className="font-medium">Цвета</h4>
                            <ChevronDown className="h-4 w-4" />
                        </CollapsibleTrigger>
                        <CollapsibleContent className="space-y-3 pt-4">
                            {availableFilters.colors.map((color) => (
                                <div key={color} className="flex items-center space-x-2">
                                    <Checkbox
                                        id={`color-${color}`}
                                        checked={filters.colors.includes(color)}
                                        onCheckedChange={(checked) =>
                                            handleColorChange(color, checked as boolean)
                                        }
                                    />
                                    <Label
                                        htmlFor={`color-${color}`}
                                        className="text-sm font-normal cursor-pointer flex items-center gap-2"
                                    >
                                        <div className="w-4 h-4 rounded border bg-gray-200" />
                                        {color}
                                    </Label>
                                </div>
                            ))}
                        </CollapsibleContent>
                    </Collapsible>
                    <Separator />
                </>
            )}

            {/* Дополнительные фильтры */}
            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <Label htmlFor="in-stock" className="text-sm font-medium">
                        Только в наличии
                    </Label>
                    <Switch
                        id="in-stock"
                        checked={filters.inStock}
                        onCheckedChange={(checked) => onFilterChange("inStock", checked)}
                    />
                </div>
                <div className="flex items-center justify-between">
                    <Label htmlFor="on-sale" className="text-sm font-medium">
                        Со скидкой
                    </Label>
                    <Switch
                        id="on-sale"
                        checked={filters.onSale}
                        onCheckedChange={(checked) => onFilterChange("onSale", checked)}
                    />
                </div>
            </div>

            {/* Кнопка сброса */}
            <Button
                variant="outline"
                onClick={onClearFilters}
                className="w-full"
                size="sm"
            >
                <X className="h-4 w-4 mr-2" />
                Сбросить фильтры
            </Button>
        </div>
    );
} 