import { Card, CardContent } from "@qco/ui/components/card";
import Image from "next/image";
import { AddToCartButton } from "@/features/cart/components";

export function CatalogNewProducts() {
    return (
        <div className="mb-8">
            <h2 className="text-xl font-semibold mb-4">Новинки</h2>
            <div className="grid md:grid-cols-4 gap-4">
                {/* Здесь можно добавить реальные товары из API */}
                <Card>
                    <CardContent className="p-4">
                        <div className="relative aspect-square bg-gray-100 rounded-lg overflow-hidden mb-3">
                            <Image
                                src="/placeholder.svg"
                                alt="Пример товара"
                                fill
                                className="object-cover"
                            />
                        </div>
                        <h3 className="font-semibold mb-2">Пример товара</h3>
                        <p className="text-lg font-bold mb-3">15,000 ₽</p>
                        <AddToCartButton
                            productId="example-product-id"
                            size="sm"
                            className="w-full"
                        />
                    </CardContent>
                </Card>
            </div>
        </div>
    );
} 
