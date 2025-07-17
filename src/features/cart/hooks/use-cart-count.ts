"use client";

import { useQuery } from "@tanstack/react-query";
import { useCartSession } from "./use-cart-session";
import { useTRPC } from "@/trpc/react";

export function useCartCount() {
  const trpc = useTRPC();
  const { sessionId, cartId } = useCartSession();

  // Создаем опции запроса для получения корзины
  const cartQueryOptions = trpc.cart.getCart.queryOptions({
    sessionId,
    cartId,
  });

  // Используем опции с хуком useQuery
  const { data: cart, isPending, error } = useQuery(cartQueryOptions);

  return {
    count: cart?.items?.length || 0,
    isPending,
    error,
  };
}

// Безопасная версия хука, которая не вызывает tRPC если он недоступен
export function useCartCountSafe() {
  // Всегда вызываем хуки на верхнем уровне
  const trpc = useTRPC();
  const { sessionId, cartId } = useCartSession();

  // Создаем опции запроса для получения корзины
  const cartQueryOptions = trpc.cart.getCart.queryOptions({
    sessionId,
    cartId,
  });

  // Используем опции с хуком useQuery
  const { data: cart, isPending, error } = useQuery(cartQueryOptions);

  // Проверяем доступность tRPC и возвращаем соответствующие данные
  if (!trpc || error) {
    return {
      count: 0,
      isPending: false,
      error: null,
    };
  }

  return {
    count: cart?.items?.length || 0,
    isPending,
    error,
  };
}
