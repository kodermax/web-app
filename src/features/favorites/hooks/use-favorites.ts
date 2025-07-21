"use client";

import type { AppRouter } from "@qco/web-api";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { TRPCClientErrorLike } from "@trpc/client";
import { useCallback } from "react";
import { toast } from "sonner";
import { useSession } from "@/features/user-auth/hooks/use-session";
import { useTRPC } from "@/trpc/react";
import { useLocalFavorites } from "./use-local-favorites";

export function useFavorites() {
  const trpc = useTRPC();
  const queryClient = useQueryClient();
  const { session, isAuthenticated } = useSession();
  const localFavorites = useLocalFavorites();

  // Создаем опции запроса с помощью queryOptions
  const favoritesQueryOptions = trpc.account.getFavorites.queryOptions(
    undefined,
    {
      staleTime: 5 * 60 * 1000, // 5 минут
      gcTime: 10 * 60 * 1000, // 10 минут
      refetchOnWindowFocus: false,
      enabled: isAuthenticated, // Запрос выполняется только если пользователь авторизован
    },
  );

  // Используем опции с хуком useQuery
  const { data: favorites, isPending, error } = useQuery(favoritesQueryOptions);

  // Создаем опции мутации для добавления в избранное
  const addToFavoritesMutationOptions =
    trpc.account.addToFavorites.mutationOptions({
      onSuccess: (data) => {
        // Инвалидируем кэш избранного
        queryClient.invalidateQueries({
          queryKey: trpc.account.getFavorites.queryKey(),
        });

        // Инвалидируем кэш статистики аккаунта
        queryClient.invalidateQueries({
          queryKey: trpc.account.getStats.queryKey(),
        });

        toast.success("Товар добавлен в избранное", {
          description: data.message,
        });
      },
      onError: (error: TRPCClientErrorLike<AppRouter>) => {
        toast.error("Ошибка", {
          description: error.message || "Не удалось добавить в избранное",
        });
      },
    });

  // Создаем опции мутации для удаления из избранного
  const removeFromFavoritesMutationOptions =
    trpc.account.removeFromFavorites.mutationOptions({
      onSuccess: (data) => {
        // Инвалидируем кэш избранного
        queryClient.invalidateQueries({
          queryKey: trpc.account.getFavorites.queryKey(),
        });

        // Инвалидируем кэш статистики аккаунта
        queryClient.invalidateQueries({
          queryKey: trpc.account.getStats.queryKey(),
        });

        toast.success("Товар удален из избранного", {
          description: data.message,
        });
      },
      onError: (error: TRPCClientErrorLike<AppRouter>) => {
        toast.error("Ошибка", {
          description: error.message || "Не удалось удалить из избранного",
        });
      },
    });

  // Используем опции с хуком useMutation
  const { mutate: addToFavorites, isPending: isAddingToFavorites } =
    useMutation(addToFavoritesMutationOptions);
  const { mutate: removeFromFavorites, isPending: isRemovingFromFavorites } =
    useMutation(removeFromFavoritesMutationOptions);

  // Проверка, находится ли товар в избранном
  const isFavorite = useCallback(
    (productId: string) => {
      if (!isAuthenticated) {
        return localFavorites.isFavorite(productId);
      }
      return (
        favorites?.some((favorite: any) => favorite.productId === productId) ||
        false
      );
    },
    [favorites, isAuthenticated, localFavorites],
  );

  // Переключение состояния избранного
  const toggleFavorite = useCallback(
    (productId: string) => {
      if (!isAuthenticated) {
        localFavorites.toggleFavorite(productId);
        return;
      }

      // Проверяем наличие сессии перед вызовом API методов
      if (!session) {
        toast.error("Ошибка", {
          description: "Необходимо войти в аккаунт",
        });
        return;
      }

      if (isFavorite(productId)) {
        removeFromFavorites({ productId });
      } else {
        addToFavorites({ productId });
      }
    },
    [
      isFavorite,
      addToFavorites,
      removeFromFavorites,
      isAuthenticated,
      session,
      localFavorites,
    ],
  );

  // Очистка всего избранного
  const clearFavorites = useCallback(() => {
    if (!isAuthenticated) {
      localFavorites.clearFavorites();
      return;
    }

    // Проверяем наличие сессии перед вызовом API методов
    if (!session) {
      toast.error("Ошибка", {
        description: "Необходимо войти в аккаунт",
      });
      return;
    }

    if (favorites && favorites.length > 0) {
      // Удаляем все товары из избранного
      favorites.forEach((favorite: any) => {
        removeFromFavorites({ productId: favorite.productId });
      });
    }
  }, [favorites, removeFromFavorites, isAuthenticated, session, localFavorites]);

  // Если пользователь не авторизован, возвращаем локальное избранное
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
    };
  }

  // Для авторизованных пользователей возвращаем API данные
  return {
    favorites: favorites || [],
    favoritesCount: favorites?.length || 0,
    isLoading: isPending,
    isFavorite,
    toggleFavorite,
    addToFavorites: (productId: string) => {
      if (!session) {
        toast.error("Ошибка", {
          description: "Необходимо войти в аккаунт",
        });
        return;
      }
      addToFavorites({ productId });
    },
    removeFromFavorites: (productId: string) => {
      if (!session) {
        toast.error("Ошибка", {
          description: "Необходимо войти в аккаунт",
        });
        return;
      }
      removeFromFavorites({ productId });
    },
    clearFavorites,
    isAddingToFavorites,
    isRemovingFromFavorites,
    error,
    isLocal: false,
  };
}

// Безопасная версия хука для использования вне TRPCProvider
export function useFavoritesSafe() {
  try {
    return useFavorites();
  } catch (error) {
    // Возвращаем fallback значения если tRPC недоступен
    return {
      favorites: [],
      favoritesCount: 0,
      isLoading: false,
      isFavorite: () => false,
      toggleFavorite: () => { },
      addToFavorites: () => { },
      removeFromFavorites: () => { },
      clearFavorites: () => { },
      isAddingToFavorites: false,
      isRemovingFromFavorites: false,
      error: null,
      isLocal: true,
    };
  }
}
