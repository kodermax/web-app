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
        salePrice: number | string | null;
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
    let actualPrice: number = 0;
    let comparePrice: number | null = null;

    if (variant) {
        // Если есть вариант, используем его цену с приоритетом salePrice
        let variantPrice: number;

        if (variant.salePrice) {
            const salePrice = typeof variant.salePrice === "string" ? Number.parseFloat(variant.salePrice) : variant.salePrice;
            variantPrice = isNaN(salePrice) ? 0 : salePrice;
        } else {
            const price = typeof variant.price === "string" ? Number.parseFloat(variant.price) : variant.price;
            variantPrice = isNaN(price) ? 0 : price;
        }

        actualPrice = variantPrice;

        if (variant.compareAtPrice) {
            const compareAtPrice = typeof variant.compareAtPrice === "string"
                ? Number.parseFloat(variant.compareAtPrice)
                : variant.compareAtPrice;
            comparePrice = isNaN(compareAtPrice) ? null : compareAtPrice;
        }
    } else {
        // Если нет варианта, используем цену из корзины или продукта
        const basePrice = typeof price === "string" ? Number.parseFloat(price) : price;
        actualPrice = isNaN(basePrice) ? 0 : basePrice;

        // Если есть скидочная цена продукта, используем её
        if (product?.salePrice) {
            const salePrice = typeof product.salePrice === "string"
                ? Number.parseFloat(product.salePrice)
                : product.salePrice;
            if (!isNaN(salePrice) && salePrice < actualPrice) {
                comparePrice = actualPrice;
                actualPrice = salePrice;
            }
        }
    }

    const totalPrice = actualPrice * quantity;

    // Проверяем, что цены валидны перед форматированием
    const formatPrice = (price: number): string => {
        if (isNaN(price) || price === null || price === undefined) {
            return "0 ₽";
        }
        return `${price.toLocaleString("ru-RU")} ₽`;
    };

    return (
        <div className="text-right">
            <p className="font-semibold">
                {formatPrice(totalPrice)}
            </p>
            <p className="text-sm text-muted-foreground">
                {formatPrice(actualPrice)} за шт.
            </p>
            {comparePrice && comparePrice > actualPrice && (
                <p className="text-xs text-muted-foreground line-through">
                    {formatPrice(comparePrice)}
                </p>
            )}
        </div>
    );
} 
