import { useQuery } from '@tanstack/react-query';
import { searchUsers } from '@/api/github';
import { SEARCH_GC_TIME } from '@/constants';

export function useUser(query: string | undefined) {
    return useQuery({
        queryKey: ['user', query],
        queryFn: ({ signal }) => searchUsers(query!, signal),
        enabled: !!query,
        gcTime: SEARCH_GC_TIME,
    });
}