# White Penguin Local Setup

This project uses a Next.js frontend and a Node.js (TypeScript) backend, connecting to a PostgreSQL database.

## Prerequisites

- Node.js (v20 or higher recommended)
- npm (v9 or higher recommended)
- PostgreSQL running locally, or access to an external PostgreSQL instance (like Neon, which is used in the default `.env`)

## Backend Setup

1. **Navigate to the `backend` directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install --legacy-peer-deps
   ```

3. **Configure Environment Variables**
   Create a `.env` file in the `backend` directory. You can use the provided environment variables:
   ```env
   # Server Configuration
   PORT=3000
   NODE_ENV=development

   # Database Configuration
   DB_TYPE=postgresql
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=whitepenguin_backend
   DB_USER=whitepenguin-backend
   DB_PASSWORD=admin
   DB_SYNC=true
   DB_LOGGING=false
   DB_SSL=false

   # JWT Configuration
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   JWT_REFRESH_SECRET=your-super-secret-refresh-key-change-this-in-production
   JWT_ACCESS_EXPIRES_IN=15m
   JWT_REFRESH_EXPIRES_IN=7d

   # API Configuration
   API_PREFIX=/api/v1
   CORS_ORIGIN=http://localhost:3000
   FRONTEND_URL=http://localhost:3000

   # Logging
   LOG_LEVEL=debug
   ```
   *(Ensure you've set up a database in PostgreSQL named `whitepenguin_backend` with the credentials above, or use the Neon URL provided in your initial configuration if you prefer a remote DB).*

4. **Start the backend server**
   You can run it in development mode (which restarts on file changes):
   ```bash
   npm run dev:modular
   ```
   Or to build and run production:
   ```bash
   npm run build
   npm run start:modular
   ```

## Frontend Setup

1. **Navigate to the `frontend` directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install --legacy-peer-deps
   ```

3. **Configure Environment Variables**
   Create a `.env.local` file in the `frontend` directory. Make sure it points to your backend.
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:3000/api/v1
   NEXT_PUBLIC_APP_DOMAIN=localhost
   ```

4. **Start the frontend application**
   ```bash
   npm run dev
   ```

## Useful Commands

- `npm run build` (in both `frontend` and `backend` directories) to verify that your code compiles properly.
- If you're using `ts-node` or `ts-node-dev` on the backend, verify that your local PostgreSQL instance is running before attempting a connection.