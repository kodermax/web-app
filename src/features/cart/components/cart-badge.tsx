"use client";

import { ShoppingCart } from "lucide-react";
import { useCart } from "@/features/cart/hooks/use-cart";
import { cn } from "@/lib/utils";

interface CartBadgeProps {
    className?: string;
    showCount?: boolean;
}

export function CartBadge({ className, showCount = true }: CartBadgeProps) {
    const { itemCount } = useCart();

    return (
        <div className={cn("relative", className)}>
            <ShoppingCart className="h-5 w-5" />
            {showCount && itemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium">
                    {itemCount > 99 ? "99+" : itemCount}
                </span>
            )}
        </div>
    );
} 