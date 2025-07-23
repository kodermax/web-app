import { useQuery } from "@tanstack/react-query";
import { useTRPC } from "@/trpc/react";

export type OrderStatus = "all" | "processing" | "shipping" | "delivered" | "cancelled";

interface UseOrdersOptions {
  status?: OrderStatus;
  limit?: number;
  offset?: number;
}

export function useOrders(options: UseOrdersOptions = {}) {
  const trpc = useTRPC();
  const { status = "all", limit = 20, offset = 0 } = options;

  return useQuery({
    queryKey: ["orders", status, limit, offset] as const,
    queryFn: async () => {
      return trpc.profile.getOrdersHistory.query({
        status,
        limit,
        offset,
      });
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  });
}

export function useOrderById(orderId: string) {
  const trpc = useTRPC();

  return useQuery({
    queryKey: ["order", orderId] as const,
    queryFn: async () => {
      return trpc.profile.getOrderById.query({ orderId });
    },
    enabled: !!orderId,
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  });
}
