"use client"

import { useTRPC } from "@/trpc/react"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"
import { useCallback } from "react"
import type { TRPCClientErrorLike } from "@trpc/client"
import type { AppRouter } from "@qco/web-api"

export function useFavorites() {
  const trpc = useTRPC()
  const queryClient = useQueryClient()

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

  return {
    favorites: favorites || [],
    isLoading: isPending,
    isFavorite,
    toggleFavorite,
    addToFavorites,
    removeFromFavorites,
    isAddingToFavorites,
    isRemovingFromFavorites,
    error,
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
      isLoading: false,
      isFavorite: () => false,
      toggleFavorite: () => {},
      addToFavorites: () => {},
      removeFromFavorites: () => {},
      isAddingToFavorites: false,
      isRemovingFromFavorites: false,
      error: null,
    }
  }
}
