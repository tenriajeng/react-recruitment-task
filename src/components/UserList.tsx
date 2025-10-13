import { useMemo } from 'react';
import type { GitHubUser } from '@/api/github';
import { UserProfileCard } from '@/components/UserProfileCard';
import { USER_LIST_PAGE_SIZE } from '@/constants';

export type UserListProps = {
    users: GitHubUser[];
    loading: boolean;
    activeIndex: number;
    setActiveIndex: (i: number) => void;
    onSelect: (u: GitHubUser) => void;
    perPage?: number;
};

export function UserList({ users, loading, onSelect, perPage = USER_LIST_PAGE_SIZE }: UserListProps) {
    const skeleton = useMemo(
        () => (
            <div className="rounded-lg bg-card text-card-foreground">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {Array.from({ length: perPage }).map((_, i) => (
                        <div key={i} className="animate-pulse">
                            <div className="rounded-lg border bg-card p-4 h-full">
                                <div className="flex items-center space-x-3">
                                    <div className="relative">
                                        <div className="h-12 w-12 rounded-full bg-muted"></div>
                                        <div className="absolute -bottom-1 -right-1 h-4 w-4 rounded-full bg-muted border-2 border-background"></div>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="h-4 w-24 bg-muted rounded"></div>
                                        <div className="h-3 w-16 bg-muted rounded mt-1"></div>
                                    </div>
                                    <div className="h-4 w-4 rounded bg-muted"></div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        ),
        [perPage]
    );

    const list = useMemo(
        () => (
            <div className="rounded-lg bg-card text-card-foreground" aria-label="Search results">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {users.map((u) => (
                        <div key={u.id} tabIndex={0} aria-label={`Select user ${u.login}`}>
                            <UserProfileCard user={u} onClick={onSelect} className={'h-full shadow-lg '} />
                        </div>
                    ))}
                </div>
            </div>
        ),
        [users, onSelect]
    );

    if (loading) return skeleton;
    if (!users.length) return null;

    return (
        <div>
            {list}
            <p className="mt-2 text-xs text-muted-foreground">
                Showing up to {perPage} results. Use Arrow keys to navigate, Enter to select highlighted user.
            </p>
        </div>
    );
}

export default UserList;
