export interface BaseProps {
    className?: string;
    children?: React.ReactNode;
}

export interface LoadingState {
    isLoading: boolean;
    error?: Error | null;
}

export interface PaginationState {
    page: number;
    perPage: number;
    total?: number;
    hasMore?: boolean;
}

export interface SearchState {
    query: string;
    results: unknown[];
    isLoading: boolean;
    error?: Error | null;
    activeIndex: number;
}

export interface ApiResponse<T> {
    data: T;
    status: number;
    message?: string;
}

export interface AppError extends Error {
    status?: number;
    code?: string;
    details?: Record<string, unknown>;
}

export interface RouteParams {
    username?: string;
}

export interface QueryConfig {
    staleTime?: number;
    gcTime?: number;
    retry?: boolean | number | ((failureCount: number, error: Error) => boolean);
    enabled?: boolean;
}

export default {};