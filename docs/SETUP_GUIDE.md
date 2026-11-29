# Setup guide

1. Install Node.js 20+ and MongoDB (or obtain a MongoDB URI).
2. From the project root run `npm install`.
3. Copy `backend/.env.example` to `backend/.env` and configure `MONGO_URI`.
4. Optionally copy `frontend/.env.example` to `frontend/.env` to override the API base URL.
5. Run `npm run dev` from the root.
6. Open `http://localhost:5173` and check `http://localhost:5000/api/health`.

The API starts even if MongoDB is unreachable. The health endpoint returns `503` until the database connection is established.
