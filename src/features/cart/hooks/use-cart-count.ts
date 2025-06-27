"use client";

import { useTRPC } from "@/trpc/react";
import { useQuery } from "@tanstack/react-query";

/**
 * Хук для получения только количества товаров в корзине
 * Оптимизирован для использования в навигации и других компонентах,
 * где не нужны полные данные корзины
 */
export function useCartCount(cartId?: string, sessionId?: string) {
  const trpc = useTRPC();

  // Получение корзины с минимальными настройками кэширования для быстрого обновления
  const cartQueryOptions = trpc.cart.getCart.queryOptions({
    cartId,
    sessionId,
  }, {
    staleTime: 1 * 60 * 1000, // 1 минута для быстрого обновления
    gcTime: 2 * 60 * 1000, // 2 минуты
    refetchOnWindowFocus: false,
    select: (data) => {
      // Выбираем только количество товаров для оптимизации
      return data?.items?.reduce((count, item) => count + item.quantity, 0) || 0;
    },
  });

  const { data: itemCount, isLoading, error } = useQuery(cartQueryOptions);

  return {
    itemCount: itemCount || 0,
    isLoading,
    error,
  };
}

// Безопасная версия хука для использования вне TRPCProvider
export function useCartCountSafe(cartId?: string, sessionId?: string) {
  try {
    return useCartCount(cartId, sessionId);
  } catch (error) {
    // Возвращаем fallback значения если tRPC недоступен
    return {
      itemCount: 0,
      isLoading: false,
      error: null,
    };
  }
} 