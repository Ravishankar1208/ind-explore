# JacExplore

JavaScript MERN starter for a Pan-India tourism platform. The original homepage files were not available in this workspace, so this starter uses a generic responsive design and does not claim to reproduce the existing site.

## Requirements

- Node.js 20 or newer and npm
- MongoDB, local or hosted, for a connected database health status

## Setup

1. Install all workspace dependencies from the project root:

   ```sh
   npm install
   ```

2. Copy `backend/.env.example` to `backend/.env`. Set `MONGO_URI` if MongoDB is available.
3. Copy `frontend/.env.example` to `frontend/.env` only when overriding the default API URL.
4. Start both applications:

   ```sh
   npm run dev
   ```

The React app runs at <http://localhost:5173>; the API runs at <http://localhost:5000>.

## Useful commands

```sh
npm run dev:frontend
npm run dev:backend
npm run build
npm start
```

Check `GET http://localhost:5000/api/health` for API and MongoDB connection status. The API can start when MongoDB is unavailable; in that case the health route returns `503` and reports the database as disconnected.

## Structure

- `frontend/`: React, Vite, router, API client, and modular CSS
- `backend/`: Express app, health route, MongoDB connection, and error middleware
- `database/`: reserved for schema notes and seed data
- `docs/`: setup, API, feature-scope, and database documentation

Authentication, tourism CRUD, image upload, and user/business/admin modules are intentionally not implemented in this starter.
