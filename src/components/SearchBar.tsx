import type { KeyboardEvent } from 'react';
import { Search, X, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

export type SearchBarProps = {
    query: string;
    setQuery: (v: string) => void;
    onKeyDown: (e: KeyboardEvent<HTMLInputElement>) => void;
    onSearch: () => void;
    loading: boolean;
    isError: boolean;
    error: unknown;
};

export function SearchBar({ query, setQuery, onKeyDown, onSearch, loading, isError, error }: SearchBarProps) {
    return (
        <div className="flex flex-col space-y-2">
            <label
                htmlFor="search"
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            >
                Search GitHub users
            </label>
            <div className="flex w-full items-center space-x-2">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <input
                        id="search"
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        onKeyDown={onKeyDown}
                        placeholder="Type a username"
                        className="flex h-10 w-full rounded-md border border-input bg-background px-10 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        aria-label="Search GitHub users"
                        aria-describedby="search-status"
                    />
                    {query && (
                        <Button
                            variant="ghost"
                            size="icon"
                            type="button"
                            onClick={() => setQuery('')}
                            className="absolute right-1 top-1/2 -translate-y-1/2 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none"
                            aria-label="Clear search"
                        >
                            <X className="h-4 w-4" />
                        </Button>
                    )}
                </div>
                <Button
                    type="button"
                    onClick={onSearch}
                    className="inline-flex min-w-10 items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2"
                    disabled={!query || loading}
                    aria-label="Search users"
                >
                    {loading ? <Loader2 className="h-4 w-4 animate-spin " /> : 'Search'}
                </Button>
            </div>
            <div id="search-status" className="min-h-[1.25rem]" role="status" aria-live="polite" aria-atomic="true">
                {isError && (
                    <p className="text-sm text-destructive" role="alert">
                        {error instanceof Error ? error.message : 'An error occurred while searching'}
                    </p>
                )}
                {loading && <p className="text-sm text-muted-foreground">Searching for users...</p>}
            </div>
        </div>
    );
}

export default SearchBar;
