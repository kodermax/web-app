"use client";

interface CartItemPriceProps {
    price: number | string;
    quantity: number;
    variant?: {
        id: string;
        name: string;
        sku: string;
        price: number | string;
        compareAtPrice: number | string | null;
        stock: number;
        isDefault: boolean;
    } | null;
    product?: {
        id: string;
        name: string;
        slug: string;
        sku: string;
        description: string | null;
        basePrice: number | string | null;
        salePrice: number | string | null;
        discountPercent: number | null;
        stock: number;
        mainImage: string | null;
        brand: { name: string; slug: string } | null;
    } | null;
}

export function CartItemPrice({ price, quantity, variant, product }: CartItemPriceProps) {
    // Определяем актуальную цену
    let actualPrice: number;
    let comparePrice: number | null = null;

    if (variant) {
        // Если есть вариант, используем его цену
        actualPrice = typeof variant.price === "string" ? Number.parseFloat(variant.price) : variant.price;
        if (variant.compareAtPrice) {
            comparePrice = typeof variant.compareAtPrice === "string"
                ? Number.parseFloat(variant.compareAtPrice)
                : variant.compareAtPrice;
        }
    } else {
        // Если нет варианта, используем цену из корзины или продукта
        actualPrice = typeof price === "string" ? Number.parseFloat(price) : price;

        // Если есть скидочная цена продукта, используем её
        if (product?.salePrice) {
            const salePrice = typeof product.salePrice === "string"
                ? Number.parseFloat(product.salePrice)
                : product.salePrice;
            if (salePrice < actualPrice) {
                comparePrice = actualPrice;
                actualPrice = salePrice;
            }
        }
    }

    const totalPrice = actualPrice * quantity;

    return (
        <div className="text-right">
            <p className="font-semibold">
                {totalPrice.toLocaleString("ru-RU")} ₽
            </p>
            <p className="text-sm text-muted-foreground">
                {actualPrice.toLocaleString("ru-RU")} ₽ за шт.
            </p>
            {comparePrice && comparePrice > actualPrice && (
                <p className="text-xs text-muted-foreground line-through">
                    {comparePrice.toLocaleString("ru-RU")} ₽
                </p>
            )}
        </div>
    );
} 