import { useInfiniteQuery } from '@tanstack/react-query';
import { useMemo } from 'react';
import { listUserReposPage, type GitHubRepo } from '@/api/github';
import { REPO_LIST_PAGE_SIZE, INITIAL_PAGE, SECOND_PAGE, REPOS_STALE_TIME, REPOS_GC_TIME } from '@/constants';

export function useUserRepos(username: string | undefined, perPage = REPO_LIST_PAGE_SIZE) {
    const query = useInfiniteQuery<GitHubRepo[]>({
        queryKey: ['repos', username, perPage],
        queryFn: ({ pageParam = INITIAL_PAGE, signal }) => listUserReposPage(username!, Number(pageParam), perPage, signal),
        enabled: !!username,
        initialPageParam: INITIAL_PAGE,
        getNextPageParam: (lastPage, _allPages, lastPageParam) =>
            lastPage.length < perPage ? undefined : (typeof lastPageParam === 'number' ? lastPageParam + 1 : SECOND_PAGE),
        staleTime: REPOS_STALE_TIME,
        gcTime: REPOS_GC_TIME,
    });

    const flatData = useMemo(() => (query.data?.pages ?? []).flat(), [query.data]);

    return {
        data: flatData,
        isLoading: query.isLoading,
        isError: query.isError,
        error: query.error,
        fetchNextPage: query.fetchNextPage,
        hasNextPage: query.hasNextPage,
        isFetchingNextPage: query.isFetchingNextPage,
        isFetching: query.isFetching,
    };
}