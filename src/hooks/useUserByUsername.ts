import { useQuery } from '@tanstack/react-query';
import { getUser } from '@/api/github';
import { SEARCH_GC_TIME } from '@/constants';

export function useUserByUsername(username: string | undefined) {
    return useQuery({
        queryKey: ['user_profile', username],
        queryFn: ({ signal }) => getUser(username!, signal),
        enabled: !!username,
        gcTime: SEARCH_GC_TIME,
    });
}