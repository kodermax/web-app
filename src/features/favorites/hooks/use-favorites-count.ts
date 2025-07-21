"use client";

import { authClient } from "@qco/web-auth/client";
import { useQuery } from "@tanstack/react-query";
import { useTRPC } from "@/trpc/react";
import { useLocalFavorites } from "./use-local-favorites";

/**
 * Хук для получения только количества избранных товаров
 * Оптимизирован для использования в навигации и других компонентах,
 * где не нужны полные данные избранного
 */
export function useFavoritesCount() {
  const { data: session } = authClient.useSession();
  const localFavorites = useLocalFavorites();
  const trpc = useTRPC();

  // Создаем опции запроса с помощью queryOptions
  const favoritesQueryOptions = trpc.account.getFavorites.queryOptions(
    undefined,
    {
      staleTime: 5 * 60 * 1000, // 5 минут
      gcTime: 10 * 60 * 1000, // 10 минут
      refetchOnWindowFocus: false,
      enabled: !!session, // Запрос выполняется только если пользователь авторизован
      select: (data) => {
        // Выбираем только количество избранных товаров для оптимизации
        return data?.length || 0;
      },
    },
  );

  // Используем опции с хуком useQuery
  const {
    data: favoritesCount,
    isPending,
    error,
  } = useQuery(favoritesQueryOptions);

  // Возвращаем данные в зависимости от наличия сессии
  if (!session) {
    return {
      favoritesCount: localFavorites.favoritesCount,
      isLoading: localFavorites.isLoading,
      error: localFavorites.error,
    };
  }

  return {
    favoritesCount: favoritesCount || 0,
    isLoading: isPending,
    error,
  };
}
