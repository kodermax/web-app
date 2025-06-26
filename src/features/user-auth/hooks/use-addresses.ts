import { useTRPC } from "@/trpc/react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import type { CreateAddressInput } from "@qco/web-validators";

export function useAddresses() {
  const trpc = useTRPC();
  const queryClient = useQueryClient();

  // Получение адресов
  const addressesQueryOptions = trpc.account.getAddresses.queryOptions(undefined, {
    staleTime: 5 * 60 * 1000, // 5 минут
    gcTime: 10 * 60 * 1000, // 10 минут
  });

  const {
    data: addresses,
    isPending: addressesLoading,
    error: addressesError,
  } = useQuery(addressesQueryOptions);

  // Создание адреса
  const createAddressMutationOptions = trpc.account.createAddress.mutationOptions({
    onSuccess: (newAddress) => {
      // Инвалидируем кэш адресов
      queryClient.invalidateQueries({
        queryKey: trpc.account.getAddresses.queryKey(),
      });

      toast.success("Адрес добавлен", {
        description: "Новый адрес успешно сохранен",
      });
    },
    onError: (error: any) => {
      console.error("Failed to create address:", error);
      toast.error("Ошибка", {
        description: error.message || "Не удалось добавить адрес",
      });
    },
  });

  const { mutate: createAddress, isPending: isCreating } = useMutation(
    createAddressMutationOptions,
  );

  // Удаление адреса
  const deleteAddressMutationOptions = trpc.account.deleteAddress.mutationOptions({
    onSuccess: (result) => {
      // Инвалидируем кэш адресов
      queryClient.invalidateQueries({
        queryKey: trpc.account.getAddresses.queryKey(),
      });

      toast.success("Адрес удален", {
        description: result.message,
      });
    },
    onError: (error: any) => {
      console.error("Failed to delete address:", error);
      toast.error("Ошибка", {
        description: error.message || "Не удалось удалить адрес",
      });
    },
  });

  const { mutate: deleteAddress, isPending: isDeleting } = useMutation(
    deleteAddressMutationOptions,
  );

  return {
    addresses,
    addressesLoading,
    addressesError,
    createAddress,
    isCreating,
    deleteAddress,
    isDeleting,
  };
} 