# Employee Management System (MERN)

Full-stack Admin Dashboard using MongoDB, Express, React (Vite), and Node.js.

## Tech Stack

- Backend: Node.js, Express.js, MongoDB, Mongoose, JWT, bcrypt, Multer
- Frontend: React + Vite, Tailwind CSS, React Router, Axios, React Icons

## Project Structure

```text
backend/
  controllers/
  models/
  routes/
  middleware/
  uploads/
  server.js

Frondend/
  src/
    pages/
    components/
    layouts/
    services/
    context/
    utils/
    App.jsx
```

## Environment Setup

### Backend

1. Copy `backend/.env.example` to `backend/.env`
2. Update values:

```env
PORT=4000
MONGODB_URL=mongodb+srv://<username>:<password>@cluster.mongodb.net/employee_management
JWT_SECRET=your_jwt_secret_here
CLIENT_URL=http://localhost:5173
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=Admin@123
```

### Frontend

1. Copy `Frondend/.env.example` to `Frondend/.env`
2. Optional values:

```env
VITE_API_URL=
VITE_FILE_BASE_URL=http://127.0.0.1:4000
```

## Install Dependencies

```bash
cd backend && npm install
cd ../Frondend && npm install
```

## Run App

### 1. Seed Admin User

```bash
cd backend
npm run seed
```

### 2. Start Backend

```bash
cd backend
npm run dev
```

### 3. Start Frontend

```bash
cd Frondend
npm run dev
```

App URLs:
- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:4000`

## API Routes

### Auth
- `POST /api/auth/login`
- `GET /api/auth/me`

### Dashboard
- `GET /api/dashboard/stats`

### Employees
- `GET /api/employees?page=1&limit=10&search=EMP001`
- `GET /api/employees/:id`
- `POST /api/employees` (multipart/form-data)
- `PUT /api/employees/:id` (multipart/form-data)
- `DELETE /api/employees/:id`

### Departments
- `GET /api/departments`
- `POST /api/departments`
- `DELETE /api/departments/:id`

### Leaves
- `GET /api/leaves`
- `GET /api/leaves/my`
- `POST /api/leaves/apply`
- `POST /api/leaves/apply-for-employee`
- `PATCH /api/leaves/:id/status`

### Salaries
- `GET /api/salaries/my`
- `GET /api/salaries/:employeeId`
- `POST /api/salaries`

## Core Models

- User: name, email, employeeId, password, role, gender, maritalStatus, designation, department, salary, image, dob, timestamps
- Department: name, timestamps
- Leave: employee, employeeId, fromDate, toDate, reason, status, timestamps
- Salary: employee, employeeId, month, year, amount, timestamps
