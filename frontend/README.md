# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

# Graphic Way Frontend

React 19 single-page application built with Vite. It provides the public course catalog, learner pages, authentication, and admin screens.

## Requirements

- Node.js 22 or newer
- npm
- The Laravel API running locally or a deployed API URL

## Setup

Create `frontend/.env` with the API base URL:

```env
VITE_API_URL=http://127.0.0.1:8000/api
```

Install dependencies and run the development server:

```sh
npm install
npm run dev
```

Vite prints the local URL (normally `http://localhost:5173`). The `.env` file is local-only and ignored by Git. Set `VITE_API_URL` in the deployment platform for production builds.

## Checks

```sh
npm run lint
npm run build
```

## Project scripts

- `npm run dev` — start Vite with hot reload
- `npm run lint` — run ESLint
- `npm run build` — generate production files in `dist/`
- `npm run preview` — serve the production build locally
