import { useTRPC } from "@/trpc/react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import type { OrdersFilterInput } from "@qco/web-validators";
import {
  getOrdersHistoryInput,
  getOrderByIdInput
} from '@qco/web-validators/profile';

export function useOrders(filters?: OrdersFilterInput) {
  const trpc = useTRPC();
  const queryClient = useQueryClient();

  // Получение заказов
  const ordersQueryOptions = trpc.account.getOrders.queryOptions(filters || {}, {
    staleTime: 2 * 60 * 1000, // 2 минуты
    gcTime: 5 * 60 * 1000, // 5 минут
  });

  const {
    data: ordersData,
    isPending: ordersLoading,
    error: ordersError,
  } = useQuery(ordersQueryOptions);

  return {
    orders: ordersData?.orders || [],
    pagination: {
      page: ordersData?.page || 1,
      limit: ordersData?.limit || 10,
      total: ordersData?.total || 0,
      totalPages: ordersData?.totalPages || 0,
      nextPage: ordersData?.nextPage,
    },
    ordersLoading,
    ordersError,
  };
}

export function useOrderDetail(orderId: string) {
  const trpc = useTRPC();

  // Получение деталей заказа
  const orderDetailQueryOptions = trpc.account.getOrderDetail.queryOptions({ orderId }, {
    staleTime: 5 * 60 * 1000, // 5 минут
    gcTime: 10 * 60 * 1000, // 10 минут
  });

  const {
    data: orderDetail,
    isPending: orderDetailLoading,
    error: orderDetailError,
  } = useQuery(orderDetailQueryOptions);

  return {
    orderDetail,
    orderDetailLoading,
    orderDetailError,
  };
}

export function useOrdersHistory(status = 'all', limit = 10, offset = 0) {
  const trpc = useTRPC();

  // Получение истории заказов
  const ordersQueryOptions = trpc.profile.getOrdersHistory.queryOptions({
    status,
    limit,
    offset
  }, {
    staleTime: 5 * 60 * 1000, // 5 минут
    gcTime: 10 * 60 * 1000, // 10 минут
  });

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
  const orderQueryOptions = trpc.profile.getOrderById.queryOptions({ orderId }, {
    staleTime: 5 * 60 * 1000, // 5 минут
    gcTime: 10 * 60 * 1000, // 10 минут
  });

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