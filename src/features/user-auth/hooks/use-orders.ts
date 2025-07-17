import type { OrdersFilterInput } from "@qco/web-validators";
import { getOrderByIdInput, getOrdersHistoryInput } from "@qco/web-validators";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { useTRPC } from "@/trpc/react";

export function useOrders(filters?: OrdersFilterInput) {
  const trpc = useTRPC();
  const queryClient = useQueryClient();

  // Получение заказов
  const ordersQueryOptions = trpc.orders.getOrders.queryOptions(filters, {
    staleTime: 5 * 60 * 1000, // 5 минут
    gcTime: 10 * 60 * 1000, // 10 минут
  });

  const {
    data: orders,
    isPending: ordersLoading,
    error: ordersError,
  } = useQuery(ordersQueryOptions);

  // Получение деталей заказа
  const orderDetailQueryOptions = trpc.orders.getOrderById.queryOptions(
    { orderId: filters?.orderId || "" },
    {
      staleTime: 5 * 60 * 1000,
      gcTime: 10 * 60 * 1000,
      enabled: !!filters?.orderId,
    },
  );

  const {
    data: orderDetail,
    isPending: orderDetailLoading,
    error: orderDetailError,
  } = useQuery(orderDetailQueryOptions);

  return {
    orders,
    ordersLoading,
    ordersError,
    orderDetail,
    orderDetailLoading,
    orderDetailError,
  };
}

export function useOrdersHistory(status = "all", limit = 10, offset = 0) {
  const trpc = useTRPC();

  // Получение истории заказов
  const ordersQueryOptions = trpc.profile.getOrdersHistory.queryOptions(
    {
      status,
      limit,
      offset,
    },
    {
      staleTime: 5 * 60 * 1000, // 5 минут
      gcTime: 10 * 60 * 1000, // 10 минут
    },
  );

  const {
    data: orders,
    isPending: ordersLoading,
    error: ordersError,
  } = useQuery(ordersQueryOptions);

  return {
    orders,
    ordersLoading,
    ordersError,
  };
}

export function useOrderById(orderId: string) {
  const trpc = useTRPC();

  // Получение заказа по ID
  const orderQueryOptions = trpc.profile.getOrderById.queryOptions(
    { orderId },
    {
      staleTime: 5 * 60 * 1000, // 5 минут
      gcTime: 10 * 60 * 1000, // 10 минут
    },
  );

  const {
    data: order,
    isPending: orderLoading,
    error: orderError,
  } = useQuery(orderQueryOptions);

  return {
    order,
    orderLoading,
    orderError,
  };
}
