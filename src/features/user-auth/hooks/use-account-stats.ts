import { useTRPC } from "@/trpc/react";
import { useQuery } from "@tanstack/react-query";

export function useAccountStats() {
  const trpc = useTRPC();

  // Получение статистики аккаунта с оптимизированными настройками кэширования
  const statsQueryOptions = trpc.account.getStats.queryOptions(undefined, {
    staleTime: 5 * 60 * 1000, // 5 минут
    gcTime: 10 * 60 * 1000, // 10 минут
    refetchOnWindowFocus: false,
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

// Безопасная версия хука для использования вне TRPCProvider
export function useAccountStatsSafe() {
  try {
    return useAccountStats();
  } catch (error) {
    // Возвращаем fallback значения если tRPC недоступен
    return {
      stats: null,
      statsLoading: false,
      statsError: null,
    };
  }
} 
