import { useTRPC } from "@/trpc/react";
import { useQuery } from "@tanstack/react-query";

export function useCategoriesWithProducts() {
    const trpc = useTRPC();

    const queryOptions = trpc.categories.getWithProductsSimple.queryOptions();

    return useQuery(queryOptions);
} 
