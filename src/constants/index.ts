// Centralized constants to avoid magic numbers and improve readability

// Time units
export const MS_IN_SECOND = 1000;
export const MS_IN_MINUTE = 60 * MS_IN_SECOND;

// Pagination defaults
export const INITIAL_PAGE = 1;
export const SECOND_PAGE = 2; // Fallback next page if previous param is invalid

// API page sizes
export const USER_SEARCH_PAGE_SIZE = 5; // default per_page for /search/users
export const REPO_FETCH_PAGE_SIZE = 100; // default per_page for /users/:username/repos

// UI / Hook-level page sizes
export const REPO_LIST_PAGE_SIZE = 30; // default perPage used by useUserRepos hook
export const USER_LIST_PAGE_SIZE = 5; // default perPage used by UserList component
export const REPO_LIST_UI_PAGE_SIZE = 10; // default perPage used by RepoList component

// React Query cache timings
export const QUERY_STALE_TIME_DEFAULT = 5 * MS_IN_MINUTE; // 5 minutes
export const QUERY_GC_TIME_DEFAULT = 10 * MS_IN_MINUTE; // 10 minutes
export const REPOS_STALE_TIME = 1 * MS_IN_MINUTE; // 1 minute for repo lists
export const REPOS_GC_TIME = 10 * MS_IN_MINUTE; // 10 minutes for repo lists
export const SEARCH_GC_TIME = 5 * MS_IN_MINUTE; // 5 minutes for search results

// Retry policy
export const MAX_QUERY_RETRY_FAILURES = 3; // Allow retries while failureCount < 3

// HTTP Status codes
export const HTTP_STATUS_BAD_REQUEST_MIN = 400;
export const HTTP_STATUS_BAD_REQUEST_MAX = 499;
export const HTTP_STATUS_REQUEST_TIMEOUT = 408;
export const HTTP_STATUS_TOO_MANY_REQUESTS = 429;
export const HTTP_STATUS_FORBIDDEN = 403;

// Sentinel values
export const NO_ACTIVE_INDEX = -1;
export const NOT_TRIGGERED = 0;
export const FIRST_INDEX = 0;