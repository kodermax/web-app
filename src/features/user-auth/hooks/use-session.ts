import { useTRPC } from "@/trpc/react";
import { useQuery } from "@tanstack/react-query";

export function useSession() {
  const trpc = useTRPC();

  const sessionQueryOptions = trpc.auth.getSession.queryOptions(undefined, {
    staleTime: 5 * 60 * 1000, // 5 минут
    gcTime: 10 * 60 * 1000, // 10 минут
  });

  const {
    data: session,
    isPending: sessionLoading,
    error: sessionError,
  } = useQuery(sessionQueryOptions);

  return {
    session,
    sessionLoading,
    sessionError,
    isAuthenticated: !!session?.user,
  };
} 