"use client";

import { useProductBySlug } from "@/features/products/hooks/use-product-by-slug";

export default function TestProductPage() {
    const { product, isLoading, error } = useProductBySlug("test-product");

    if (isLoading) {
        return <div>Загрузка...</div>;
    }

    if (error) {
        return <div>Ошибка: {error.message}</div>;
    }

    if (!product) {
        return <div>Продукт не найден</div>;
    }

    return (
        <div className="container mx-auto p-8">
            <h1 className="text-2xl font-bold mb-4">Тест API продукта</h1>
            <div className="bg-gray-100 p-4 rounded">
                <pre>{JSON.stringify(product, null, 2)}</pre>
            </div>
        </div>
    );
} 