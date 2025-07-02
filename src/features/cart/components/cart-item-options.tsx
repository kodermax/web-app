"use client";

import { Badge } from "@/components/ui/badge";

interface CartItemOptionsProps {
    options?: { name: string; value: string }[];
    variant?: {
        id: string;
        name: string;
        sku: string;
        price: number | string;
        compareAtPrice: number | string | null;
        stock: number;
        isDefault: boolean;
    } | null;
    attributes?: Record<string, string> | null;
}

export function CartItemOptions({ options, variant, attributes }: CartItemOptionsProps) {
    // Если нет опций и нет варианта, не показываем ничего
    if ((!options || options.length === 0) && !variant) {
        return null;
    }

    // Если есть опции, показываем их
    if (options && options.length > 0) {
        return (
            <div className="flex flex-wrap gap-2 text-sm">
                {options.map((option, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                        {option.name}: {option.value}
                    </Badge>
                ))}
            </div>
        );
    }

    // Если есть вариант, но нет опций, показываем название варианта
    if (variant && (!options || options.length === 0)) {
        return (
            <div className="flex gap-2 text-sm text-muted-foreground">
                <Badge variant="secondary" className="text-xs">
                    {variant.name || "Вариант"}
                </Badge>
            </div>
        );
    }

    // Если есть атрибуты, но нет опций (fallback)
    if (attributes && Object.keys(attributes).length > 0) {
        return (
            <div className="flex flex-wrap gap-2 text-sm">
                {Object.entries(attributes).map(([key, value], index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                        {key}: {value}
                    </Badge>
                ))}
            </div>
        );
    }

    return null;
} 