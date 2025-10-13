import { isAxiosError } from 'axios';
import type { AxiosResponseHeaders } from 'axios';

export type ErrorInfo = {
    status: number;
    statusText: string;
    headers: AxiosResponseHeaders;
};

export function normalizeAxiosError(error: unknown): ErrorInfo {
    if (isAxiosError(error)) {
        const status = error.response?.status ?? 0;
        const statusText = error.response?.statusText ?? error.message ?? 'Unknown error';
        const headers = (error.response?.headers ?? {}) as AxiosResponseHeaders;
        return { status, statusText, headers };
    }
    const e = error as Error;
    return { status: 0, statusText: e?.message ?? 'Unknown error', headers: {} as AxiosResponseHeaders };
}
