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

  // Получение списка избранных товаров
  const favoritesQueryOptions = trpc.account.getFavorites.queryOptions()
  const { data: favorites, isLoading } = useQuery(favoritesQueryOptions)

  // Добавление в избранное
  const addToFavoritesMutationOptions = trpc.account.addToFavorites.mutationOptions({
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: trpc.account.getFavorites.queryKey(),
      })
      toast.success("Товар добавлен в избранное")
    },
    onError: (error: TRPCClientErrorLike<AppRouter>) => {
      toast.error(error.message || "Не удалось добавить в избранное")
    },
  })

  const { mutate: addToFavorites, isPending: isAddingToFavorites } = useMutation(addToFavoritesMutationOptions)

  // Удаление из избранного
  const removeFromFavoritesMutationOptions = trpc.account.removeFromFavorites.mutationOptions({
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: trpc.account.getFavorites.queryKey(),
      })
      toast.success("Товар удален из избранного")
    },
    onError: (error: TRPCClientErrorLike<AppRouter>) => {
      toast.error(error.message || "Не удалось удалить из избранного")
    },
  })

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
    favorites,
    isLoading,
    isFavorite,
    toggleFavorite,
    isAddingToFavorites,
    isRemovingFromFavorites,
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
      isAddingToFavorites: false,
      isRemovingFromFavorites: false,
    }
  }
}
