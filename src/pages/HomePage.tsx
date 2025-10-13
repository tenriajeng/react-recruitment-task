import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUserSearch } from '@/hooks';
import { type GitHubUser } from '@/api/github';
import SearchBar from '@/components/SearchBar';
import UserList from '@/components/UserList';
import { Card, CardContent } from '@/components/ui/card';
import { NOT_TRIGGERED, NO_ACTIVE_INDEX, FIRST_INDEX, USER_LIST_PAGE_SIZE } from '@/constants';

export function HomePage() {
    const navigate = useNavigate();
    const [query, setQuery] = useState('');
    const [searchQuery, setSearchQuery] = useState('');
    const [activeIndex, setActiveIndex] = useState<number>(NO_ACTIVE_INDEX);
    const [searchTriggeredAt, setSearchTriggeredAt] = useState<number>(NOT_TRIGGERED);

    const {
        data: usersData = [],
        isLoading: usersLoading,
        isError: usersIsError,
        error: usersError,
    } = useUserSearch(searchQuery, USER_LIST_PAGE_SIZE, searchTriggeredAt);

    useEffect(() => {
        setActiveIndex(usersData.length ? FIRST_INDEX : NO_ACTIVE_INDEX);
    }, [usersData, searchQuery]);

    const onSearch = () => {
        const q = query.trim();
        setSearchQuery(q);
        setSearchTriggeredAt(Date.now());
    };

    const onSelectUser = (u: GitHubUser) => {
        navigate(`/${encodeURIComponent(u.login)}`);
    };

    const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') onSearch();
    };

    const users = usersData;

    return (
        <div className="space-y-6">
            <div className="space-y-2">
                <h1 className="text-4xl font-bold tracking-tight">GitHub Repositories Explorer</h1>
                <p className="text-lg text-muted-foreground">Search for users and view their repositories.</p>
            </div>

            <SearchBar
                query={query}
                setQuery={setQuery}
                onKeyDown={onKeyDown}
                onSearch={onSearch}
                loading={usersLoading}
                isError={usersIsError}
                error={usersError}
            />

            {!usersLoading && users.length === 0 && (
                <Card className="text-center">
                    <CardContent className="py-8">
                        {searchTriggeredAt === NOT_TRIGGERED ? (
                            <>
                                <h2 className="text-xl font-semibold">Start by searching users</h2>
                                <p className="text-sm text-muted-foreground mt-1">
                                    Type a username above and press Search.
                                </p>
                            </>
                        ) : (
                            <>
                                <h2 className="text-xl font-semibold">No users found</h2>
                                <p className="text-sm text-muted-foreground mt-1">
                                    Try a different query or check the spelling for "{searchQuery}".
                                </p>
                            </>
                        )}
                    </CardContent>
                </Card>
            )}

            <UserList
                users={users}
                loading={usersLoading}
                activeIndex={activeIndex}
                setActiveIndex={setActiveIndex}
                onSelect={onSelectUser}
                perPage={USER_LIST_PAGE_SIZE}
            />
        </div>
    );
}

export default HomePage;
