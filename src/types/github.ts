export type GitHubUser = {
    login: string;
    id: number;
    avatar_url: string;
    html_url: string;
};

export type GitHubRepo = {
    id: number;
    name: string;
    html_url: string;
    description: string | null;
    stargazers_count: number;
    language: string | null;
    fork: boolean;
};
