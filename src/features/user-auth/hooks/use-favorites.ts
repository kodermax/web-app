import {
  addToFavoritesInput,
  getFavoritesInput,
  removeFromFavoritesInput,
} from "@qco/web-validators";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { useTRPC } from "@/trpc/react";
import { useSession } from "./use-session";

export function useFavorites(limit = 10, offset = 0) {
  const trpc = useTRPC();
  const queryClient = useQueryClient();
  const { isAuthenticated } = useSession();

  // Получение избранных товаров
  const favoritesQueryOptions = trpc.profile.getFavorites.queryOptions(
    { limit, offset },
    {
      staleTime: 5 * 60 * 1000, // 5 минут
      gcTime: 10 * 60 * 1000, // 10 минут
      enabled: isAuthenticated, // Запрос выполняется только если пользователь авторизован
    },
  );

  const {
    data: favorites,
    isPending: favoritesLoading,
    error: favoritesError,
  } = useQuery(favoritesQueryOptions);

  // Добавление в избранное
  const addToFavoritesMutationOptions =
    trpc.profile.addToFavorites.mutationOptions({
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: trpc.profile.getFavorites.queryKey(),
        });
        toast.success("Добавлено в избранное", {
          description: "Товар добавлен в избранное",
        });
      },
      onError: (error: any) => {
        toast.error("Ошибка", {
          description: error.message || "Не удалось добавить в избранное",
        });
      },
    });

  const { mutate: addToFavorites, isPending: isAdding } = useMutation(
    addToFavoritesMutationOptions,
  );

  // Удаление из избранного
  const removeFromFavoritesMutationOptions =
    trpc.profile.removeFromFavorites.mutationOptions({
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: trpc.profile.getFavorites.queryKey(),
        });
        toast.success("Удалено из избранного", {
          description: "Товар удален из избранного",
        });
      },
      onError: (error: any) => {
        toast.error("Ошибка", {
          description: error.message || "Не удалось удалить из избранного",
        });
      },
    });

  const { mutate: removeFromFavorites, isPending: isRemoving } = useMutation(
    removeFromFavoritesMutationOptions,
  );

  return {
    favorites,
    favoritesLoading,
    favoritesError,
    addToFavorites,
    removeFromFavorites,
    isAdding,
    isRemoving,
  };
}
