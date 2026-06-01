# TaskFlow Backend API

A professional Todo Backend API built using:

- Node.js
- Express.js
- PostgreSQL
- JWT Authentication
- Swagger API Docs
- Express Validator

---

# Features

- User Registration
- User Login
- JWT Authentication
- Protected Routes
- Create Task
- Get User Tasks
- Update Task
- Delete Task
- Task Filtering
- Task Search
- Validation Middleware
- Swagger Documentation

---

# Tech Stack

- Node.js
- Express.js
- PostgreSQL
- JWT
- bcryptjs
- express-validator
- swagger-ui-express

---

# API Endpoints

## Auth Routes

POST /api/auth/register

POST /api/auth/login

---

## Task Routes

POST /api/tasks/create-task

GET /api/tasks/my-tasks

PUT /api/tasks/update-task/:id

DELETE /api/tasks/delete-task/:id

GET /api/tasks/search

---

# Run Project

## Install Dependencies

```bash
npm install
```

## Start Server

```bash
node app.js
```

---

# Environment Variables

Create `.env`

```env
PORT=3000

DB_USER=postgres
DB_HOST=localhost
DB_NAME=taskflowdb
DB_PASSWORD=yourpassword
DB_PORT=5432

JWT_SECRET=mysecretkey
```