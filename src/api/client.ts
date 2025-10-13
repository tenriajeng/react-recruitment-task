import axios from 'axios';
import type { AxiosResponseHeaders } from 'axios';
import { HTTP_STATUS_FORBIDDEN, MS_IN_SECOND } from '@/constants';

const GITHUB_API_BASE = import.meta.env.VITE_GITHUB_API_BASE ?? 'https://api.github.com';

export const api = axios.create({
    baseURL: GITHUB_API_BASE,
});

export function getRateLimitErrorMessage(status: number, headers?: AxiosResponseHeaders) {
    const remaining = headers?.['x-ratelimit-remaining'];
    const reset = headers?.['x-ratelimit-reset'];
    if (status === HTTP_STATUS_FORBIDDEN && String(remaining) === '0') {
        const resetDate = Number.isFinite(reset) ? new Date(Number(reset) * MS_IN_SECOND) : null;
        return resetDate
            ? `Rate limit exceeded. Try again after ${resetDate.toLocaleTimeString()}.`
            : 'Rate limit exceeded.';
    }
    return null;
}
