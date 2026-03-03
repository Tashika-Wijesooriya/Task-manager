# 📘 Task Manager Projects

This repo contains **two full‑stack task management applications** with **Node/Express backend** and **React/Vite frontend**.

* **Task Manager 1** – basic CRUD and React frontend
* **Task Manager 2** – enhanced with pagination, search, modals, and API error handling

---

## 🚀 Features

**Task Manager 1**

* Create, read, update, delete tasks
* Basic React UI
* Input validation on backend

**Task Manager 2**

* All features of Task Manager 1
* Pagination & search on frontend
* Confirmation modals for deletions
* Centralized API error handling
* Responsive UI

---

## 🗂️ Project Structure

```text
task-manager-1/
  backend/        – Node + Express + MongoDB
    ├─ src/
    │   ├─ controllers/
    │   ├─ models/
    │   ├─ routes/
    │   └─ validators/
  frontend/       – React + Vite
    ├─ src/
    │   ├─ api/
    │   ├─ components/
    │   └─ hooks/
    └─ index.html

task-manager-2/
  backend/        – Node + Express + MongoDB
    ├─ src/
    │   ├─ config/
    │   ├─ controllers/
    │   ├─ middleware/
    │   ├─ models/
    │   ├─ routes/
    │   └─ validators/
  frontend/       – React + Vite
    ├─ src/
    │   ├─ api/
    │   ├─ components/
    │   └─ hooks/
    └─ index.html
```

---

## ⚙️ Prerequisites

* Node.js v16+
* npm or yarn
* MongoDB running locally or a connection URI

---

## 🔧 Setup

### Task Manager 1

**Backend**

```bash
cd task-manager-1/backend
npm install
```

Create `.env` with:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

Run backend:

```bash
npm run dev
```

**Frontend**

```bash
cd task-manager-1/frontend
npm install
npm run dev
```

Open `http://localhost:5173` in browser.

---

### Task Manager 2

**Backend**

```bash
cd task-manager-2/backend
npm install
```

Create `.env` with:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

Run backend:

```bash
npm run dev
```

**Frontend**

```bash
cd task-manager-2/frontend
npm install
npm run dev
```

Open `http://localhost:5173` in browser.

---

## 🧪 API Endpoints (Task Manager 2)

| Method | Endpoint       | Description       |
| ------ | -------------- | ----------------- |
| GET    | /api/tasks     | List all tasks    |
| POST   | /api/tasks     | Create a new task |
| GET    | /api/tasks/:id | View single task  |
| PUT    | /api/tasks/:id | Update a task     |
| DELETE | /api/tasks/:id | Delete a task     |

*Task Manager 1 endpoints are similar but without advanced validation or error middleware.*

---

## ✅ Development Tips

* Backend controllers: `backend/src/controllers`
* Models: `backend/src/models`
* Frontend components: `frontend/src/components`
* API services: `frontend/src/api/taskService.js`

---

## 🐞 Troubleshooting

* Database connection errors → check `.env` and `db.js`
* CORS issues → ensure backend port matches frontend API calls
* Vite cache issues → `npm run clean` or delete `node_modules/.vite`

---

## 📦 Deployment

1. Build frontend:

```bash
npm run build
```

2. Serve via static host or integrate with Node backend
3. Set production environment variables and DB URI




