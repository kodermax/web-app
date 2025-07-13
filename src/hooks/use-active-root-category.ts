import { useProductCategoryHierarchy } from "@/features/products/hooks/use-product-category-hierarchy";

export function useActiveRootCategory(productSlug?: string): "women" | "men" | "kids" | null {
    // Если productSlug не передан, возвращаем null
    if (!productSlug) return null;

    const { categoryHierarchy } = useProductCategoryHierarchy(productSlug);
    if (!categoryHierarchy || categoryHierarchy.length === 0) return null;
    const root = categoryHierarchy[0].slug.toLowerCase();
    if (root.includes("women") || root.includes("жен")) return "women";
    if (root.includes("men") || root.includes("муж")) return "men";
    if (root.includes("kids") || root.includes("дет")) return "kids";
    return null;
} 