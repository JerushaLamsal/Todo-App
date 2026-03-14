# TaskForge - Full-Stack To-Do Management App

TaskForge is a portfolio-level multi-function to-do management web application built with React, Node.js/Express, and MongoDB.

## Features

- User authentication (register, login, logout)
- Create, edit, delete tasks
- Mark tasks completed or pending
- Priority levels: Low, Medium, High
- Due dates and reminder scheduling
- Task organization via projects
- Search, filtering, and sorting
- Drag-and-drop task ordering
- Dashboard with productivity statistics
- Due-task notifications
- Dark and light mode toggle
- Responsive dashboard UI
- Database persistence with MongoDB

## Tech Stack

- Frontend: React, React Router, Context API, Axios, Vite
- Backend: Node.js, Express, JWT Auth, Mongoose, Node-Cron
- Database: MongoDB

## Project Structure

```text
Todo/
  frontend/
    src/
      components/
      pages/
      services/
      context/
      styles/
  backend/
    src/
      models/
      controllers/
      routes/
      middleware/
      validators/
      services/
      config/
      seed/
```

## Setup Guide

## 1. Clone and Install

From project root:

```bash
cd backend
npm install

cd ../frontend
npm install
```

## 2. Configure Environment

Backend:

```bash
cd backend
copy .env.example .env
```

Frontend:

```bash
cd frontend
copy .env.example .env
```

Update backend .env values (especially JWT_SECRET and MONGODB_URI).

## 3. Run MongoDB

Make sure MongoDB is running locally:

```bash
mongodb://127.0.0.1:27017/todo_portfolio
```

## 4. Seed Example Data (Optional)

```bash
cd backend
npm run seed
```

Seed credentials:

- Email: demo@todo.dev
- Password: password123

## 5. Start Backend

```bash
cd backend
npm run dev
```

Runs at http://localhost:5000

## 6. Start Frontend

```bash
cd frontend
npm run dev
```

Runs at http://localhost:5173

## Example API Routes

Auth:

- POST /api/auth/register
- POST /api/auth/login
- GET /api/auth/me

Tasks:

- GET /api/tasks
- POST /api/tasks
- PUT /api/tasks/:id
- PATCH /api/tasks/:id/status
- PUT /api/tasks/reorder
- DELETE /api/tasks/:id

Projects:

- GET /api/projects
- POST /api/projects
- PUT /api/projects/:id
- DELETE /api/projects/:id

Dashboard:

- GET /api/dashboard/stats
- GET /api/dashboard/notifications
- PATCH /api/dashboard/notifications/:id/read

## Architecture Notes

- React Context API handles auth, theme, and task state.
- Express is organized with routes/controllers/models for scalability.
- JWT secures API routes with middleware-based protection.
- MongoDB persists users, tasks, projects, and notifications.
- Cron scheduler checks reminders every 2 minutes and writes notifications.

## Portfolio Highlights

- Clean, modular architecture
- Responsive modern dashboard interface
- Production-ready API patterns with validation and error handling
- Feature-complete to-do workflow with advanced UX capabilities
