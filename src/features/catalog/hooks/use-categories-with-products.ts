import { useQuery } from "@tanstack/react-query";
import { useTRPC } from "@/trpc/react";

export function useCategoriesWithProducts() {
  const trpc = useTRPC();

  const queryOptions = trpc.categories.getWithProductsSimple.queryOptions();

  return useQuery(queryOptions);
}
