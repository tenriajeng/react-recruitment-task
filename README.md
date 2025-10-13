# GitHub Repositories Explorer

Find GitHub users and browse their repositories. Built with React + TypeScript.

## Live Demo

- https://react-recruitment-task-ivory.vercel.app/

## Features

- Search up to 5 users by username
- Click a user to view all their repositories (load more as needed)
- Enter key triggers search
- Clear loading and error states
- Mobile‑friendly layout

## Tech Stack

React 19, TypeScript, Vite, React Router, React Query, Axios, Tailwind CSS, Lucide React.

## Getting Started

### Requirements

- Node.js
- npm

### Environment Variables

Configure the GitHub API base URL via environment variables.

Create a `.env` file in the project root (or `.env.development` / `.env.production` as needed) and set:

```env
VITE_GITHUB_API_BASE=https://api.github.com
```

Notes:
- If not set, the app falls back to `https://api.github.com`.
- Mode-specific files are supported by Vite: `.env.development`, `.env.production`.
- `.env` files are ignored by Git; consider adding a `.env.example` for team usage.

### Install & Run

```bash
# clone
git clone https://github.com/tenriajeng/react-recruitment-task.git
cd react-recruitment-task

# install
npm install

# dev
npm run dev
```

Open the URL shown in the terminal.

### Build

```bash
npm run build
npm run preview
```

## API References

Endpoints used in this project:

- Search users: GET `/search/users` — https://docs.github.com/en/rest/search/search?apiVersion=2022-11-28
- Get user profile: GET `/users/{username}`
- List repositories for a user: GET `/users/{username}/repos` — https://docs.github.com/en/rest/repos/repos

## Environment Variables

Configure the GitHub API base URL via environment variables.

Create a `.env` file in the project root (or `.env.development` / `.env.production` as needed) and set:

```env
VITE_GITHUB_API_BASE=https://api.github.com
```

Notes:
- If not set, the app falls back to `https://api.github.com`.
- Mode-specific files are supported by Vite: `.env.development`, `.env.production`.
- `.env` files are ignored by Git; consider adding a `.env.example` for team usage.
