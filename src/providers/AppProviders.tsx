import type { ReactNode } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { QUERY_STALE_TIME_DEFAULT, QUERY_GC_TIME_DEFAULT, MAX_QUERY_RETRY_FAILURES, HTTP_STATUS_BAD_REQUEST_MIN, HTTP_STATUS_BAD_REQUEST_MAX, HTTP_STATUS_REQUEST_TIMEOUT, HTTP_STATUS_TOO_MANY_REQUESTS } from '@/constants';

interface AppProvidersProps {
    children: ReactNode;
}

const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            staleTime: QUERY_STALE_TIME_DEFAULT,
            gcTime: QUERY_GC_TIME_DEFAULT,
            retry: (failureCount, error) => {
                if (error instanceof Error && 'status' in error) {
                    const status = (error as { status: number }).status;
                    if (status >= HTTP_STATUS_BAD_REQUEST_MIN && status < HTTP_STATUS_BAD_REQUEST_MAX && status !== HTTP_STATUS_REQUEST_TIMEOUT && status !== HTTP_STATUS_TOO_MANY_REQUESTS) {
                        return false;
                    }
                }
                return failureCount < MAX_QUERY_RETRY_FAILURES;
            },
            refetchOnWindowFocus: false,
        },
        mutations: {
            retry: false,
        },
    },
});

/**
 * Centralized providers wrapper for the entire application
 * Manages routing, state management, and other global providers
 */
export function AppProviders({ children }: AppProvidersProps) {
    return (
        <QueryClientProvider client={queryClient}>
            <BrowserRouter>
                {children}
            </BrowserRouter>
        </QueryClientProvider>
    );
}

export default AppProviders;