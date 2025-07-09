import { useTRPC } from '@/trpc/react';
import { useQuery } from '@tanstack/react-query';

export function useProfileStats() {
    const trpc = useTRPC();

    const profileStatsQueryOptions = trpc.profile.getProfileStats.queryOptions(undefined, {
        staleTime: 5 * 60 * 1000, // 5 минут
        refetchOnWindowFocus: false,
    });

    return useQuery(profileStatsQueryOptions);
} 
