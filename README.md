# Conntour

A monorepo project with backend and frontend applications.

## Structure

- `backend/` - Bun-based backend server and API
- `frontend/` - Vite + React frontend
- `shared/` - Shared types and code

## Getting Started

### Prerequisites
- [Bun](https://bun.sh/)
- [Node.js](https://nodejs.org/) (for frontend)


### Install dependencies

From the root, run:

```sh
npm install
```

This will install dependencies for all workspaces (`frontend`, `backend`, `shared`).

### Running and Building via Workspace Commands

You can use the following npm scripts from the root directory:

- **Development (all):**
	```sh
	npm run dev
	```
	Runs shared types in watch mode, backend, and frontend in parallel.

- **Development (frontend only):**
	```sh
	npm run dev:frontend
	```

- **Development (backend only):**
	```sh
	npm run dev:backend
	```

- **Build all:**
	```sh
	npm run build
	```

- **Build frontend only:**
	```sh
	npm run build:frontend
	```

- **Build backend only:**
	```sh
	npm run build:backend
	```

- **Build shared only:**
	```sh
	npm run build:shared
	```

You can still run commands in each package directly if needed.