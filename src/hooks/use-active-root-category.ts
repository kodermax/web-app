import { useProductCategoryHierarchy } from "@/features/products/hooks/use-product-category-hierarchy";

export function useActiveRootCategory(productSlug?: string): "women" | "men" | "kids" | null {
    // Если productSlug не передан, возвращаем null
    if (!productSlug) return null;

    const { categoryHierarchy } = useProductCategoryHierarchy(productSlug);
    if (!categoryHierarchy || categoryHierarchy.length === 0) return null;
    const root = categoryHierarchy[0].slug.toLowerCase();
    // Проверяем различные варианты slug'ов для женщин
    if (root === "zhenschinam") return "women";
    // Проверяем различные варианты slug'ов для мужчин
    if (root === "muzhchinam") return "men";
    // Проверяем различные варианты slug'ов для детей
    if (root === "detyam") return "kids";
    return null;
} 