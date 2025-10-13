import { useQuery } from '@tanstack/react-query';
import { useMemo } from 'react';
import { searchUsers } from '@/api/github';
import { SEARCH_GC_TIME, NOT_TRIGGERED } from '@/constants';

export function useUserSearch(query: string, perPage: number, searchTriggeredAt: number) {
    const q = useQuery({
        queryKey: ['users', query, perPage],
        queryFn: ({ signal }) => searchUsers(query, signal, perPage),
        enabled: !!query && searchTriggeredAt > NOT_TRIGGERED,
        gcTime: SEARCH_GC_TIME,
    });

    const data = useMemo(() => q.data ?? [], [q.data]);
    return { data, isLoading: q.isLoading, isError: q.isError, error: q.error };
}
