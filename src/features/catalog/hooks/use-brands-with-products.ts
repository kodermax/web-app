import { useTRPC } from "@/trpc/react";
import { useQuery } from "@tanstack/react-query";

export function useBrandsWithProducts() {
    const trpc = useTRPC();

    const queryOptions = trpc.brands.getWithProducts.queryOptions();

    return useQuery(queryOptions);
} 
