import type { GitHubUser, GitHubRepo } from '@/types/github';
import { api, getRateLimitErrorMessage } from '@/api/client';
import { normalizeAxiosError } from '@/lib/error';
import { REPO_FETCH_PAGE_SIZE, USER_SEARCH_PAGE_SIZE, INITIAL_PAGE } from '@/constants';
export type { GitHubUser, GitHubRepo } from '@/types/github';

export async function searchUsers(query: string, signal?: AbortSignal, perPage = USER_SEARCH_PAGE_SIZE): Promise<GitHubUser[]> {
    const q = query.trim();
    if (!q) return [];
    try {
        const res = await api.get<{ items: GitHubUser[] }>('/search/users', {
            params: { q, per_page: perPage },
            signal,
        });
        return (res.data.items ?? []) as GitHubUser[];
    } catch (error) {
        const { status, statusText, headers } = normalizeAxiosError(error);
        const rateMsg = getRateLimitErrorMessage(status, headers);
        throw new Error(rateMsg ?? `Failed to search users: ${status} ${statusText}`);
    }
}

export async function listUserReposPage(
    username: string,
    page = INITIAL_PAGE,
    perPage = REPO_FETCH_PAGE_SIZE,
    signal?: AbortSignal
): Promise<GitHubRepo[]> {
    try {
        const res = await api.get<GitHubRepo[]>(`/users/${encodeURIComponent(username)}/repos`, {
            params: { page, per_page: perPage, sort: 'updated' },
            signal,
        });
        return res.data as GitHubRepo[];
    } catch (error) {
        const { status, statusText, headers } = normalizeAxiosError(error);
        const rateMsg = getRateLimitErrorMessage(status, headers);
        throw new Error(rateMsg ?? `Failed to load repositories: ${status} ${statusText}`);
    }
}

export async function getUser(username: string, signal?: AbortSignal): Promise<GitHubUser> {
    try {
        const res = await api.get<GitHubUser>(`/users/${encodeURIComponent(username)}`, { signal });
        return res.data as GitHubUser;
    } catch (error) {
        const { status, statusText, headers } = normalizeAxiosError(error);
        const rateMsg = getRateLimitErrorMessage(status, headers);
        throw new Error(rateMsg ?? `Failed to load user: ${status} ${statusText}`);
    }
}
