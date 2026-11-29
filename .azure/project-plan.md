# Project Plan

**Status**: Approved — generic JavaScript MERN starter; no visual matching
**Created**: 2026-11-29
**Mode**: NEW

---

## 1. Project Overview

**Goal**: Transform the existing Jharkhand tourism experience into a Pan-India MERN starter while preserving the original `index.html`, `style.css`, and `script.js` unchanged if supplied. Those files are not currently present in this workspace, so the existing UI has not yet been analyzed and no visual match is assumed.

**App Type**: SPA + API

**API Login**: No

**Mode**: NEW

**Deployment Plan**: No deployment plan found

---

## 2. Backend - Express

> One **stack section per service** — this section defines the Express API service for the MERN starter.

| Component | Technology |
|-----------|-----------|
| **Language** | JavaScript (ES modules) |
| **Runtime** | Node |
| **Framework** | Express |
| **Package Manager** | npm |
| **Test Runner** | jest |
| **Mocking Library** | jest.mock |
| **Test Command** | npm test |
| **Orchestration** | docker-compose |

The backend will use JavaScript ESM modules, environment-based configuration, CORS, centralized error handling, and Mongoose for MongoDB. Its initial route set is limited to `GET /api/health`; no tourism CRUD or full destination APIs are included at this stage.

---

## 3. Frontend - React + Vite

| Component | Technology |
|-----------|-----------|
| **Language** | JavaScript |
| **Framework** | React + Vite |
| **Package Manager** | npm |
| **Test Runner** | vitest |
| **Mocking Library** | vi.mock |
| **Test Command** | npm test |

The React app will use React Router for a single placeholder home route and an Axios client configured from `VITE_API_BASE_URL`. Analyze the original homepage files before choosing or matching its visual styling; do not invent image assets or reproduce full tourism pages.

---

## 4. Services Required

| Azure Service | Role in App | Environment Variable | Default Value (Local) | Classification |
|---------------|------------|---------------------|----------------------|----------------|
| MongoDB | Primary application data store | `MONGO_URI` | `mongodb://127.0.0.1:27017/jac-explore` | Essential |
| Express API | Local MERN backend service | `PORT`, `CLIENT_URL` | `5000`, `http://localhost:5173` | Essential |
| React Web App | Browser SPA and API client | `VITE_API_BASE_URL` | `http://localhost:5000/api` | Essential |

No Azure cloud resource is added as a deployment dependency in this bounded starter scope.

---

## 5. Prerequisites

### Run

| Tool | Service(s) | Installed | Version |
|------|------------|-----------|---------|
| Node.js | mern-backend, mern-frontend | ✅ | v22.17.0 |
| npm | mern-backend, mern-frontend | ✅ | 10.9.2 |
| MongoDB | mern-backend | ❓ | Verify a local MongoDB server or compatible connection URI |
| Git | * | ✅ | Detected |

### Debug

| Tool | Service(s) | Installed | Version |
|------|------------|-----------|---------|
| Chrome or Edge | mern-frontend | ❓ | Verify a Chromium browser is available |
| Docker | mern-backend | ❓ | Docker may provide local MongoDB orchestration |
| Docker Compose | mern-backend | ❓ | Verify Docker Compose availability |
| MongoDB VS Code extension | mern-backend | ❓ | Optional local MongoDB tooling |

The project uses one workspace-level `concurrently` script to start the frontend and backend together.

---

## 6. Design System & UI

**Component Library**: Lucide React icons; modular CSS

**Style Direction**: Pending analysis of the original homepage files. Keep the first implementation to a responsive home placeholder and do not claim visual fidelity until the original UI has been inspected.

**Typography**: Segoe UI, system-ui

The palette will be chosen after reviewing the original files, if they are available. No image assets will be invented.

### Pages

| Page | Route | Purpose | Layout |
|------|-------|---------|--------|
| Home | `/` | Present a professional Pan-India travel starter placeholder and verify the frontend-backend connection | `header, nav, hero, main, grid, footer` |

### Sample Content

Home — Pan-India travel overview:

| Field | Representative Value |
|-------|----------------------|
| Headline | Discover India, Naturally |
| Supporting copy | Explore destinations, cultures, landscapes, and travel experiences across India. |
| Search label | Search destinations |
| API status | Health check pending |
| Primary CTA | Explore destinations |

The preview will depict one neutral loading/API state and a clearly styled populated content state; it will not use invented tourism photography or copy a full destination catalog.

---

## 7. Project Structure

```text
ind-explore/
├── index.html                 # Uploaded original static file, preserved unchanged
├── style.css                  # Uploaded original stylesheet, preserved unchanged
├── script.js                  # Uploaded original script, preserved unchanged
├── frontend/
│   ├── public/
│   │   └── assets/
│   │       ├── images/
│   │       ├── logos/
│   │       ├── icons/
│   │       └── banners/
│   ├── .env.example
│   ├── package.json
│   ├── vite.config.js
│   ├── src/
│   │   ├── app/
│   │   │   ├── App.jsx
│   │   │   ├── router.jsx
│   │   │   └── providers.jsx
│   │   ├── components/
│   │   │   └── layout/
│   │   │       ├── Navbar.jsx
│   │   │       └── Footer.jsx
│   │   ├── pages/
│   │   │   └── public/
│   │   │       └── Home.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── styles/
│   │   │   └── global.css
│   │   ├── config/
│   │   │   └── environment.js
│   │   └── main.jsx
├── backend/
│   ├── .env.example
│   ├── package.json
│   ├── uploads/
│   │   └── .gitkeep
│   └── src/
│       ├── app.js
│       ├── server.js
│       ├── config/
│       │   ├── database.js
│       │   └── cloudinary.js
│       ├── routes/
│       │   └── healthRoutes.js
│       └── middleware/
│           └── errorMiddleware.js
├── package.json
├── .gitignore
├── README.md
└── docs/
    └── SETUP_GUIDE.md
```

No nested `JacExplore` directory will be created.

---

## 8. Route Definitions

| # | Method | Path | Description | Request Body | Response Body | Status Codes |
|---|--------|------|-------------|-------------|--------------|-------------|
| 1 | GET | `/api/health` | API and database health check | — | `{ status, database }` | 200, 503 |
| 2 | GET | `/` | React Router home placeholder | — | React application shell | 200 |

---

## 9. Next Steps

1. Confirm this corrected JavaScript MERN plan
2. Run **azure-project-scaffold** to execute the approved plan
3. Preserve the original root `index.html`, `style.css`, and `script.js` unchanged if present
4. Start the MERN scaffold with root `npm run dev`
5. Verify `/api/health` and the React Router home placeholder
