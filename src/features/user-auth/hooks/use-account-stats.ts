import { useTRPC } from "@/trpc/react";
import { useQuery } from "@tanstack/react-query";

export function useAccountStats() {
  const trpc = useTRPC();

  // Получение статистики аккаунта
  const statsQueryOptions = trpc.account.getStats.queryOptions(undefined, {
    staleTime: 10 * 60 * 1000, // 10 минут
    gcTime: 20 * 60 * 1000, // 20 минут
  });

  const {
    data: stats,
    isPending: statsLoading,
    error: statsError,
  } = useQuery(statsQueryOptions);

  return {
    stats,
    statsLoading,
    statsError,
  };
} 