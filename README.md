# ✅ TaskFlow — Multi-User Task Manager

A production-ready full-stack CRUD web application built with the **MVC architecture**, featuring a Node.js/Express REST API, React frontend, PostgreSQL database, Docker containerisation, and a local CI/CD pipeline.

---

## 📐 Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                     Nginx Reverse Proxy (:80)               │
│                   Routes /api/* → Backend                   │
│                   Routes /*    → Frontend                   │
└──────────────────────┬──────────────────────────────────────┘
                       │
          ┌────────────┴────────────┐
          ▼                         ▼
 ┌────────────────┐        ┌────────────────┐
 │  React (View)  │        │ Express (API)  │
 │   Port 3000    │        │   Port 5000    │
 │                │        │  Controllers   │
 │  - LoginPage   │        │  - authCtrl    │
 │  - Dashboard   │        │  - taskCtrl    │
 │  - TaskCard    │        │                │
 │  - TaskModal   │        │    Models      │
 └────────────────┘        │  - User.js     │
                           │  - Task.js     │
                           └───────┬────────┘
                                   │
                          ┌────────▼────────┐
                          │  PostgreSQL :5432│
                          └─────────────────┘
```

### MVC Separation

| Layer | Location | Responsibility |
|---|---|---|
| **Model** | `backend/src/models/` | Sequelize ORM schemas, DB access, associations |
| **View** | `frontend/src/` | React components, pages, UI state |
| **Controller** | `backend/src/controllers/` | Business logic, request/response handling |
| **Routes** | `backend/src/routes/` | URL mapping to controllers |

---

## 🛠 Tech Stack

| Component | Technology |
|---|---|
| Backend | Node.js 18, Express 4 |
| Frontend | React 18, React Router 6 |
| Database | PostgreSQL 15 (Sequelize ORM) |
| Auth | JWT (JSON Web Tokens) + bcrypt |
| Logging | Winston (backend), Morgan HTTP logger |
| Containers | Docker + Docker Compose |
| Reverse Proxy | Nginx |
| CI/CD | GitHub Actions |
| K8s Simulation | Minikube / Kind |
| Linting | ESLint |
| Testing | Jest + Supertest (backend), React Testing Library (frontend) |

---

## 📁 Project Structure

```
taskmanager/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   ├── database.js        # Sequelize connection
│   │   │   └── logger.js          # Winston logger
│   │   ├── controllers/
│   │   │   ├── authController.js  # Register, login, getMe
│   │   │   └── taskController.js  # Full CRUD + stats
│   │   ├── middleware/
│   │   │   ├── auth.js            # JWT authentication
│   │   │   ├── errorHandler.js    # Global error handling
│   │   │   └── validate.js        # Input validation helper
│   │   ├── models/
│   │   │   ├── User.js            # User schema + bcrypt hooks
│   │   │   ├── Task.js            # Task schema
│   │   │   └── index.js           # Associations
│   │   ├── routes/
│   │   │   ├── authRoutes.js      # /api/auth/*
│   │   │   └── taskRoutes.js      # /api/tasks/*
│   │   ├── app.js                 # Express app setup
│   │   └── server.js              # Entry point
│   ├── tests/
│   │   └── api.test.js
│   ├── .eslintrc.json
│   ├── .env.example
│   ├── Dockerfile
│   └── package.json
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── TaskCard.js        # Task display + inline status change
│   │   │   ├── TaskModal.js       # Create/edit form modal
│   │   │   └── StatsBar.js        # Dashboard statistics
│   │   ├── context/
│   │   │   └── AuthContext.js     # Global auth state
│   │   ├── pages/
│   │   │   ├── LoginPage.js
│   │   │   ├── RegisterPage.js
│   │   │   └── DashboardPage.js   # Main task management view
│   │   ├── services/
│   │   │   └── api.js             # Axios instance + auth/task services
│   │   ├── App.js
│   │   └── index.js
│   ├── nginx.conf                 # SPA routing + API proxy
│   ├── Dockerfile
│   └── package.json
│
├── nginx/
│   ├── nginx.conf                 # Reverse proxy config
│   └── Dockerfile
│
├── k8s/
│   └── deployment.yml             # Full K8s manifests
│
├── .github/
│   └── workflows/
│       └── ci.yml                 # GitHub Actions pipeline
│
├── docker-compose.yml             # Production orchestration
├── docker-compose.dev.yml         # Development with hot-reload
└── README.md
```

---

## 🚀 Quick Start

### Prerequisites

- Docker Desktop (v24+) and Docker Compose
- Node.js 18+ (for local development only)
- Git

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd taskmanager
```

### 2. Start with Docker Compose (Recommended)

```bash
# Copy environment template
cp backend/.env.example backend/.env

# Build and start all services
docker compose up --build

# Access the app
open http://localhost          # via Nginx proxy
open http://localhost:3000     # direct frontend
open http://localhost:5000/health  # API health check
```

### 3. Development Mode (with hot-reload)

```bash
docker compose -f docker-compose.dev.yml up --build
```

### 4. Local Development (without Docker)

```bash
# Start PostgreSQL (requires Docker or local install)
docker run -d -p 5432:5432 \
  -e POSTGRES_DB=taskmanager \
  -e POSTGRES_USER=admin \
  -e POSTGRES_PASSWORD=secret \
  postgres:15-alpine

# Backend
cd backend
cp .env.example .env
# Edit .env: set DB_HOST=localhost
npm install
npm run dev

# Frontend (new terminal)
cd frontend
npm install
REACT_APP_API_URL=http://localhost:5000/api npm start
```

---

## 🧪 Running Tests

```bash
# Backend tests
cd backend
npm test

# Backend with coverage
npm run test:coverage

# Frontend tests
cd frontend
npm test
```

---

## 🔍 Linting

```bash
# Backend
cd backend && npm run lint

# Frontend
cd frontend && npm run lint
```

---

## 📡 API Reference

### Authentication

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| POST | `/api/auth/register` | Register new user | ❌ |
| POST | `/api/auth/login` | Login, returns JWT | ❌ |
| GET | `/api/auth/me` | Get current user | ✅ |

### Tasks (all require Bearer token)

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | List tasks (with filters) |
| GET | `/api/tasks/stats` | Task count by status |
| GET | `/api/tasks/:id` | Get single task |
| POST | `/api/tasks` | Create task |
| PUT | `/api/tasks/:id` | Update task |
| DELETE | `/api/tasks/:id` | Delete task |

#### Query Parameters for GET /api/tasks

| Param | Values | Description |
|---|---|---|
| `status` | `todo`, `in_progress`, `done` | Filter by status |
| `priority` | `low`, `medium`, `high` | Filter by priority |
| `search` | any string | Full-text search (title/description) |
| `page` | integer | Pagination page |
| `limit` | integer | Items per page |

---

## 🐳 Docker Services

| Service | Image | Internal Port | Exposed Port |
|---|---|---|---|
| `postgres` | postgres:15-alpine | 5432 | 5432 |
| `backend` | custom/node:18 | 5000 | 5000 |
| `frontend` | custom/nginx | 80 | 3000 |
| `nginx` | custom/nginx | 80 | **80** (main entry) |

---

## ⚙️ CI/CD Pipeline (GitHub Actions)

The pipeline in `.github/workflows/ci.yml` runs on every push/PR:

```
Push → backend-lint → backend-test  ─┐
     → frontend-lint → frontend-test  ├→ docker-build → integration-test
                     → frontend-build ┘
```

### Running Locally with `act`

```bash
# Install act: https://github.com/nektos/act
brew install act        # macOS
# or
choco install act-cli   # Windows

# Run the full pipeline locally
act push

# Run only a specific job
act -j backend-test
```

---

## ☸️ Kubernetes (Minikube)

```bash
# Start Minikube
minikube start

# Build images into Minikube's Docker daemon
eval $(minikube docker-env)
docker build -t taskmanager-backend:latest ./backend
docker build -t taskmanager-frontend:latest ./frontend
docker build -t taskmanager-nginx:latest ./nginx

# Apply manifests
kubectl apply -f k8s/deployment.yml

# Access the app
minikube service nginx --url

# Check status
kubectl get pods
kubectl get services
kubectl logs -l app=backend
```

---

## 🔐 Security Considerations

- Passwords hashed with bcrypt (12 rounds)
- JWT tokens with configurable expiry
- Input validation on all endpoints (express-validator)
- Non-root Docker containers
- Environment variables for all secrets (never committed)
- Per-user task isolation (users can only see their own tasks)

---

## 📋 Design Decisions

1. **Sequelize over raw SQL** — provides model validation, migrations, and cross-DB portability while keeping the code readable.
2. **UUID primary keys** — avoids sequential ID enumeration attacks.
3. **Non-persistent Docker design** — containers are stateless; only the PostgreSQL volume persists data (as specified).
4. **Nginx as both SPA server and reverse proxy** — the frontend Dockerfile bundles a Nginx config that handles both React routing and `/api/` proxying. An additional Nginx container simulates a real load balancer/edge proxy.
5. **Winston + Morgan** — structured logging to both console and files, with HTTP request logging piped through Winston.
6. **React Context over Redux** — sufficient state complexity for this app size, keeps the codebase lightweight.

---

## 🎯 Features

- ✅ Multi-user authentication (register/login/JWT)
- ✅ Full CRUD task management
- ✅ Task filtering by status, priority, and text search
- ✅ Task statistics dashboard
- ✅ Inline status updates
- ✅ Due dates with overdue highlighting
- ✅ Paginated API responses
- ✅ Structured backend logging (Winston)
- ✅ Docker Compose orchestration (4 services)
- ✅ Nginx reverse proxy simulation
- ✅ GitHub Actions CI/CD pipeline
- ✅ Kubernetes deployment manifests
- ✅ act-compatible local CI

---

## 👤 Author

Built as a full-stack MVC demonstration project.
