import { useMemo } from 'react';
import type { GitHubRepo } from '@/api/github';
import { Star, GitFork, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { REPO_LIST_UI_PAGE_SIZE } from '@/constants';

export type RepoListProps = {
    repos: GitHubRepo[];
    loading: boolean;
    perPage?: number;
    onLoadMore?: () => void;
    hasMore?: boolean;
    fetchingMore?: boolean;
};

export function RepoList({ repos, loading, perPage = REPO_LIST_UI_PAGE_SIZE, onLoadMore, hasMore = false, fetchingMore = false }: RepoListProps) {
    const skeleton = useMemo(
        () => (
            <div className="space-y-4">
                {Array.from({ length: perPage }).map((_, idx) => (
                    <div key={idx} className="rounded-lg border bg-card text-card-foreground shadow-sm">
                        <div className="p-6">
                            <div className="space-y-3">
                                <div className="h-5 w-[60%] rounded bg-muted animate-pulse" />
                                <div className="h-4 w-full rounded bg-muted animate-pulse" />
                                <div className="h-4 w-[80%] rounded bg-muted animate-pulse" />
                                <div className="flex items-center space-x-4 mt-4">
                                    <div className="h-4 w-16 rounded bg-muted animate-pulse" />
                                    <div className="h-4 w-12 rounded bg-muted animate-pulse" />
                                    <div className="h-4 w-20 rounded bg-muted animate-pulse" />
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        ),
        [perPage]
    );

    const list = useMemo(
        () => (
            <div className="space-y-4" aria-label="Repository list">
                {repos.map((repo) => (
                    <div
                        key={repo.id}
                        className="rounded-lg border bg-card text-card-foreground shadow-sm hover:shadow-md transition-shadow"
                    >
                        <div className="p-6">
                            <div className="flex items-start justify-between">
                                <div className="flex-1 space-y-2">
                                    <div className="flex items-center space-x-2">
                                        <h3 className="text-lg font-semibold leading-none tracking-tight">
                                            {repo.name}
                                        </h3>
                                        <a
                                            href={repo.html_url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none"
                                            aria-label={`View ${repo.name} on GitHub`}
                                        >
                                            <ExternalLink className="h-4 w-4" />
                                        </a>
                                    </div>
                                    {repo.description && (
                                        <p className="text-sm text-muted-foreground leading-relaxed">
                                            {repo.description}
                                        </p>
                                    )}
                                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                                        {repo.language && (
                                            <div className="flex items-center space-x-1">
                                                <div className="h-3 w-3 rounded-full bg-primary" />
                                                <span>{repo.language}</span>
                                            </div>
                                        )}
                                        <div className="flex items-center space-x-1">
                                            <Star className="h-3 w-3" />
                                            <span>{repo.stargazers_count}</span>
                                        </div>
                                        {repo.fork && (
                                            <div className="flex items-center space-x-1">
                                                <GitFork className="h-3 w-3" />
                                                <span>Fork</span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        ),
        [repos]
    );

    if (loading) return skeleton;
    if (!repos.length) {
        return (
            <div className="rounded-lg border bg-card text-card-foreground shadow-sm">
                <div className="p-6 text-center">
                    <p className="text-sm text-muted-foreground">No repositories found</p>
                </div>
            </div>
        );
    }

    return (
        <div className="mt-6">
            <div className="mb-4">
                <h2 className="text-xl font-semibold leading-none tracking-tight">Repositories ({repos.length})</h2>
            </div>
            {list}
            {hasMore && (
                <div className="mt-6 text-center">
                    <Button variant="outline" onClick={onLoadMore} disabled={fetchingMore}>
                        {fetchingMore ? 'Loading more...' : 'Load More'}
                    </Button>
                </div>
            )}
        </div>
    );
}

export default RepoList;
