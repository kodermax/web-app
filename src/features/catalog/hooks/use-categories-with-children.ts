import { useTRPC } from "@/trpc/react";
import { useQuery } from "@tanstack/react-query";

export function useCategoriesWithChildren() {
    const trpc = useTRPC();

    const queryOptions = trpc.categories.getTree.queryOptions();

    return useQuery(queryOptions);
} 
