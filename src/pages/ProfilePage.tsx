import { useParams, useNavigate, Link } from 'react-router-dom';
import { useUserByUsername, useUserRepos } from '@/hooks';
import { UserProfileCard } from '@/components/UserProfileCard';
import RepoList from '@/components/RepoList';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ExternalLink } from 'lucide-react';

export function ProfilePage() {
    const { username } = useParams<{ username: string }>();
    const navigate = useNavigate();

    const {
        data: user,
        isLoading: userLoading,
        isError: userIsError,
        error: userError,
    } = useUserByUsername(username);

    const {
        data: reposData = [],
        isLoading: reposLoading,
        isError: reposIsError,
        error: reposError,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
    } = useUserRepos(user?.login);

    // If the username from route params is not ready yet, show a lightweight skeleton
    if (!username) {
        return (
            <div className="space-y-6">
                <div className="flex items-center space-x-4">
                    <Button variant="ghost" onClick={() => navigate('/') }>
                        <ArrowLeft className="h-4 w-4" />
                        Back to Search
                    </Button>
                </div>
                <div className="animate-pulse">
                    <div className="rounded-lg border bg-card p-6">
                        <div className="flex items-center space-x-4">
                            <div className="h-16 w-16 rounded-full bg-muted"></div>
                            <div className="flex-1 space-y-2">
                                <div className="h-6 bg-muted rounded w-32"></div>
                                <div className="h-4 bg-muted rounded w-24"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    if (userLoading) {
        return (
            <div className="space-y-6">
                <div className="flex items-center space-x-4">
                    <Button variant="ghost" onClick={() => navigate('/') }>
                        <ArrowLeft className="h-4 w-4" />
                        Back to Search
                    </Button>
                </div>
                <div className="animate-pulse">
                    <div className="rounded-lg border bg-card p-6">
                        <div className="flex items-center space-x-4">
                            <div className="h-16 w-16 rounded-full bg-muted"></div>
                            <div className="flex-1 space-y-2">
                                <div className="h-6 bg-muted rounded w-32"></div>
                                <div className="h-4 bg-muted rounded w-24"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    // If username is present but user data isn't ready yet, show skeleton
    if (!user) {
        return (
            <div className="space-y-6">
                <div className="flex items-center space-x-4">
                    <Button variant="ghost" onClick={() => navigate('/') }>
                        <ArrowLeft className="h-4 w-4" />
                        Back to Search
                    </Button>
                </div>
                <div className="animate-pulse">
                    <div className="rounded-lg border bg-card p-6">
                        <div className="flex items-center space-x-4">
                            <div className="h-16 w-16 rounded-full bg-muted"></div>
                            <div className="flex-1 space-y-2">
                                <div className="h-6 bg-muted rounded w-32"></div>
                                <div className="h-4 bg-muted rounded w-24"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    if (userIsError) {
        return (
            <div className="space-y-6">
                <div className="flex items-center space-x-4">
                    <Button variant="ghost" onClick={() => navigate('/') }>
                        <ArrowLeft className="h-4 w-4" />
                        Back to Search
                    </Button>
                </div>
                <div className="text-center py-12">
                    <h2 className="text-2xl font-semibold mb-2">User Not Found</h2>
                    <p className="text-muted-foreground mb-4">
                        {userError?.message || `User "${username}" could not be found.`}
                    </p>
                    <Link to="/">
                        <Button>Back to Search</Button>
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <Button variant="ghost" onClick={() => navigate('/')}>
                    <ArrowLeft className="h-4 w-4" />
                    Back to Search
                </Button>
                <Button variant="outline" onClick={() => window.open(user.html_url, '_blank')}>
                    <ExternalLink className="h-4 w-4" />
                    View on GitHub
                </Button>
            </div>

            <div className="space-y-4">
                <h1 className="text-3xl font-bold">Profile Details</h1>
                <UserProfileCard
                    onClick={() => navigate(`/${encodeURIComponent(user.login)}`)}
                    user={user}
                    className="max-w-md"
                />
            </div>

            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-semibold">Repositories</h2>
                    {reposData.length > 0 && (
                        <span className="text-sm text-muted-foreground">{reposData.length} repositories</span>
                    )}
                </div>

                {reposIsError ? (
                    <div className="text-center py-8">
                        <p className="text-muted-foreground">{reposError?.message || 'Failed to load repositories.'}</p>
                    </div>
                ) : (
                    <RepoList
                        repos={reposData}
                        loading={reposLoading}
                        onLoadMore={() => fetchNextPage()}
                        hasMore={!!hasNextPage}
                        fetchingMore={isFetchingNextPage}
                    />
                )}
            </div>
        </div>
    );
}

export default ProfilePage;
