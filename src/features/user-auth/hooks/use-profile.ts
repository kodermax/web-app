import { useTRPC } from "@/trpc/react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import type { UpdateProfileInput, AccountProfile } from "@qco/web-validators";

export function useProfile() {
  const trpc = useTRPC();
  const queryClient = useQueryClient();

  // Получение профиля
  const profileQueryOptions = trpc.account.getProfile.queryOptions(undefined, {
    staleTime: 5 * 60 * 1000, // 5 минут
    gcTime: 10 * 60 * 1000, // 10 минут
  });

  const {
    data: profile,
    isPending: profileLoading,
    error: profileError,
  } = useQuery(profileQueryOptions);

  // Обновление профиля
  const updateProfileMutationOptions = trpc.account.updateProfile.mutationOptions({
    onSuccess: (updatedProfile: AccountProfile) => {
      // Инвалидируем кэш профиля
      queryClient.invalidateQueries({
        queryKey: trpc.account.getProfile.queryKey(),
      });

      // Обновляем данные в кэше
      queryClient.setQueryData(
        trpc.account.getProfile.queryKey(),
        updatedProfile,
      );

      toast.success("Профиль обновлен", {
        description: "Ваши данные успешно сохранены",
      });
    },
    onError: (error: any) => {
      console.error("Failed to update profile:", error);
      toast.error("Ошибка", {
        description: error.message || "Не удалось обновить профиль",
      });
    },
  });

  const { mutate: updateProfile, isPending: isUpdating } = useMutation(
    updateProfileMutationOptions,
  );

  return {
    profile,
    profileLoading,
    profileError,
    updateProfile,
    isUpdating,
  };
} 