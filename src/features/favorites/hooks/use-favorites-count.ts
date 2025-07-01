"use client"

import { useTRPC } from "@/trpc/react"
import { useQuery } from "@tanstack/react-query"
import { useLocalFavorites } from "./use-local-favorites"

import { getSession } from "@qco/web-auth"
import { authClient } from "@qco/web-auth/client"

/**
 * Хук для получения только количества избранных товаров
 * Оптимизирован для использования в навигации и других компонентах,
 * где не нужны полные данные избранного
 */
export function useFavoritesCount() {
  const { data: session } = authClient.useSession()
  const localFavorites = useLocalFavorites()
  // Если пользователь не авторизован, используем локальное избранное
  if (!session) {
    return {
      favoritesCount: localFavorites.favoritesCount,
      isLoading: localFavorites.isLoading,
      error: localFavorites.error,
    }
  }


  // Для авторизованных пользователей используем API
  const trpc = useTRPC()

  // Создаем опции запроса с помощью queryOptions
  const favoritesQueryOptions = trpc.account.getFavorites.queryOptions(undefined, {
    staleTime: 5 * 60 * 1000, // 5 минут
    gcTime: 10 * 60 * 1000, // 10 минут
    refetchOnWindowFocus: false,
    select: (data) => {
      // Выбираем только количество избранных товаров для оптимизации
      return data?.length || 0;
    },
  })

  // Используем опции с хуком useQuery
  const { data: favoritesCount, isPending, error } = useQuery(favoritesQueryOptions)

  return {
    favoritesCount: favoritesCount || 0,
    isLoading: isPending,
    error,
  }
}

// Безопасная версия хука для использования вне TRPCProvider
export function useFavoritesCountSafe() {
  try {
    return useFavoritesCount()
  } catch (error) {
    // Возвращаем fallback значения если tRPC недоступен
    return {
      favoritesCount: 0,
      isLoading: false,
      error: null,
    }
  }
} 