"use client"

import { useTRPC } from "@/trpc/react"
import { useQuery } from "@tanstack/react-query"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function TestApiPage() {
    const trpc = useTRPC()

    // Тестируем получение категорий
    const categoriesQueryOptions = trpc.categories.getAll.queryOptions()
    const { data: categories, isLoading: isCategoriesLoading, error: categoriesError } = useQuery(categoriesQueryOptions)

    // Тестируем получение продуктов
    const productsQueryOptions = trpc.products.getByCategory.queryOptions({
        categorySlug: "all",
        limit: 10,
        offset: 0,
        sort: "newest"
    })
    const { data: products, isLoading: isProductsLoading, error: productsError } = useQuery(productsQueryOptions)

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-8">Тестирование tRPC API</h1>

            {/* Тест категорий */}
            <Card className="mb-8">
                <CardHeader>
                    <CardTitle>Категории</CardTitle>
                </CardHeader>
                <CardContent>
                    {isCategoriesLoading && <p>Загрузка категорий...</p>}
                    {categoriesError && <p className="text-red-500">Ошибка: {categoriesError.message}</p>}
                    {categories && (
                        <div className="space-y-2">
                            <p className="text-sm text-muted-foreground">Найдено категорий: {categories.length}</p>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {categories.slice(0, 6).map((category) => (
                                    <div key={category.id} className="border rounded-lg p-4">
                                        <h3 className="font-medium">{category.name}</h3>
                                        <p className="text-sm text-muted-foreground">Slug: {category.slug}</p>
                                        <p className="text-sm text-muted-foreground">Товаров: {category.productCount}</p>
                                        {category.children && category.children.length > 0 && (
                                            <Badge variant="secondary" className="mt-2">
                                                Подкатегорий: {category.children.length}
                                            </Badge>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </CardContent>
            </Card>

            {/* Тест продуктов */}
            <Card>
                <CardHeader>
                    <CardTitle>Продукты</CardTitle>
                </CardHeader>
                <CardContent>
                    {isProductsLoading && <p>Загрузка продуктов...</p>}
                    {productsError && <p className="text-red-500">Ошибка: {productsError.message}</p>}
                    {products && (
                        <div className="space-y-2">
                            <p className="text-sm text-muted-foreground">
                                Найдено продуктов: {products.total} (показано: {products.products.length})
                            </p>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {products.products.map((product) => (
                                    <div key={product.id} className="border rounded-lg p-4">
                                        <h3 className="font-medium">{product.name}</h3>
                                        <p className="text-sm text-muted-foreground">Slug: {product.slug}</p>
                                        <p className="text-sm text-muted-foreground">Бренд: {product.brand}</p>
                                        <p className="text-sm text-muted-foreground">
                                            Цена: {product.basePrice} ₽
                                            {product.onSale && product.salePrice && (
                                                <span className="text-red-500 ml-2">
                                                    Скидка: {product.salePrice} ₽
                                                </span>
                                            )}
                                        </p>
                                        {product.image && (
                                            <img
                                                src={product.image}
                                                alt={product.name}
                                                className="w-full h-32 object-cover rounded mt-2"
                                            />
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </CardContent>
            </Card>

            {/* Кнопки для тестирования */}
            <div className="mt-8 space-x-4">
                <Button
                    onClick={() => {
                        window.location.href = "/catalog/women"
                    }}
                >
                    Тест страницы категории "women"
                </Button>
                <Button
                    variant="outline"
                    onClick={() => {
                        window.location.href = "/catalog"
                    }}
                >
                    Тест главной страницы каталога
                </Button>
            </div>
        </div>
    )
} 