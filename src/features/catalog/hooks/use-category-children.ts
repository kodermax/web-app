import { useTRPC } from "@/trpc/react";
import { useQuery } from "@tanstack/react-query";

export function useCategoryChildren(parentCategorySlug: string) {
    const trpc = useTRPC();

    const queryOptions = trpc.categories.getChildrenByParent.queryOptions({
        parentCategorySlug
    });

    return useQuery(queryOptions);
} 
