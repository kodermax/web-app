"use client";

import { useQuery } from "@tanstack/react-query";
import { useTRPC } from "@/trpc/react";
import { useCartSession } from "./use-cart-session";

export function useCartCount() {
  const trpc = useTRPC();
  const { sessionId, cartId } = useCartSession();

  // Создаем опции запроса для получения корзины
  const cartQueryOptions = trpc.cart.getCart.queryOptions({
    cartId,
    sessionId,
  });

  // Используем опции с хуком useQuery
  const { data: cart, isPending, error } = useQuery(cartQueryOptions);

  return {
    itemCount: cart?.itemCount || 0,
    isLoading: isPending,
    error,
  };
}

// Безопасная версия хука для использования вне TRPCProvider
export function useCartCountSafe() {
  try {
    return useCartCount();
  } catch (error) {
    // Возвращаем fallback значения если tRPC недоступен
    return {
      itemCount: 0,
      isLoading: false,
      error: null,
    };
  }
}
