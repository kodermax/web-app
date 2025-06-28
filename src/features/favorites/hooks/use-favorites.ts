"use client"

import { useTRPC } from "@/trpc/react"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"
import { useCallback } from "react"
import type { TRPCClientErrorLike } from "@trpc/client"
import type { AppRouter } from "@qco/web-api"
import { useLocalFavorites } from "./use-local-favorites"
import { useSession } from "@/features/user-auth/hooks/use-session"

export function useFavorites() {
  const trpc = useTRPC()
  const queryClient = useQueryClient()
  const { session, isAuthenticated } = useSession()
  const localFavorites = useLocalFavorites()

  // Если пользователь не авторизован, используем локальное избранное
  if (!isAuthenticated) {
    return {
      favorites: localFavorites.favorites,
      favoritesCount: localFavorites.favoritesCount,
      isLoading: localFavorites.isLoading,
      isFavorite: localFavorites.isFavorite,
      toggleFavorite: localFavorites.toggleFavorite,
      addToFavorites: localFavorites.addToFavorites,
      removeFromFavorites: localFavorites.removeFromFavorites,
      clearFavorites: localFavorites.clearFavorites,
      isAddingToFavorites: false,
      isRemovingFromFavorites: false,
      error: localFavorites.error,
      isLocal: true,
    }
  }

  // Для авторизованных пользователей используем API
  // Создаем опции запроса с помощью queryOptions
  const favoritesQueryOptions = trpc.account.getFavorites.queryOptions(undefined, {
    staleTime: 5 * 60 * 1000, // 5 минут
    gcTime: 10 * 60 * 1000, // 10 минут
    refetchOnWindowFocus: false,
  })
  
  // Используем опции с хуком useQuery
  const { data: favorites, isPending, error } = useQuery(favoritesQueryOptions)

  // Создаем опции мутации для добавления в избранное
  const addToFavoritesMutationOptions = trpc.account.addToFavorites.mutationOptions({
    onSuccess: (data) => {
      // Инвалидируем кэш избранного
      queryClient.invalidateQueries({
        queryKey: trpc.account.getFavorites.queryKey(),
      })
      
      // Инвалидируем кэш статистики аккаунта
      queryClient.invalidateQueries({
        queryKey: trpc.account.getStats.queryKey(),
      })
      
      toast.success("Товар добавлен в избранное", {
        description: data.message
      })
    },
    onError: (error: TRPCClientErrorLike<AppRouter>) => {
      toast.error("Ошибка", {
        description: error.message || "Не удалось добавить в избранное"
      })
    },
  })

  // Создаем опции мутации для удаления из избранного
  const removeFromFavoritesMutationOptions = trpc.account.removeFromFavorites.mutationOptions({
    onSuccess: (data) => {
      // Инвалидируем кэш избранного
      queryClient.invalidateQueries({
        queryKey: trpc.account.getFavorites.queryKey(),
      })
      
      // Инвалидируем кэш статистики аккаунта
      queryClient.invalidateQueries({
        queryKey: trpc.account.getStats.queryKey(),
      })
      
      toast.success("Товар удален из избранного", {
        description: data.message
      })
    },
    onError: (error: TRPCClientErrorLike<AppRouter>) => {
      toast.error("Ошибка", {
        description: error.message || "Не удалось удалить из избранного"
      })
    },
  })

  // Используем опции с хуком useMutation
  const { mutate: addToFavorites, isPending: isAddingToFavorites } = useMutation(addToFavoritesMutationOptions)
  const { mutate: removeFromFavorites, isPending: isRemovingFromFavorites } = useMutation(removeFromFavoritesMutationOptions)

  // Проверка, находится ли товар в избранном
  const isFavorite = useCallback((productId: string) => {
    return favorites?.some((favorite: any) => favorite.productId === productId) || false
  }, [favorites])

  // Переключение состояния избранного
  const toggleFavorite = useCallback((productId: string) => {
    if (isFavorite(productId)) {
      removeFromFavorites({ productId })
    } else {
      addToFavorites({ productId })
    }
  }, [isFavorite, addToFavorites, removeFromFavorites])

  // Очистка всего избранного
  const clearFavorites = useCallback(() => {
    if (favorites && favorites.length > 0) {
      // Удаляем все товары из избранного
      favorites.forEach((favorite: any) => {
        removeFromFavorites({ productId: favorite.productId })
      })
    }
  }, [favorites, removeFromFavorites])

  return {
    favorites: favorites || [],
    favoritesCount: favorites?.length || 0,
    isLoading: isPending,
    isFavorite,
    toggleFavorite,
    addToFavorites: (productId: string) => addToFavorites({ productId }),
    removeFromFavorites: (productId: string) => removeFromFavorites({ productId }),
    clearFavorites,
    isAddingToFavorites,
    isRemovingFromFavorites,
    error,
    isLocal: false,
  }
}

// Безопасная версия хука для использования вне TRPCProvider
export function useFavoritesSafe() {
  try {
    return useFavorites()
  } catch (error) {
    // Возвращаем fallback значения если tRPC недоступен
    return {
      favorites: [],
      favoritesCount: 0,
      isLoading: false,
      isFavorite: () => false,
      toggleFavorite: () => {},
      addToFavorites: () => {},
      removeFromFavorites: () => {},
      clearFavorites: () => {},
      isAddingToFavorites: false,
      isRemovingFromFavorites: false,
      error: null,
      isLocal: true,
    }
  }
}
