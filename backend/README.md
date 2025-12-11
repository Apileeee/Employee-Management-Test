# Full-Stack Application Backend

Node.js Express API for user and employee management with authentication.

## Features

- JWT Authentication (Login/Logout)
- User Management (CRUD)
- Employee Management with Photo Upload (CRUD)
- MySQL Database
- Input Validation
- File Upload with Size Limit (300KB)

## Installation

1. Install dependencies:

```bash
npm install
```

2. Copy `.env.example` to `.env` and configure:

```bash
copy .env.example .env
```

3. Update `.env` with your database credentials:

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=fullstack_app
DB_PORT=3306
PORT=5000
JWT_SECRET=your_secret_key_here
```

4. Initialize the database:

```bash
node init-db.js
```

## Running the Server

Development mode:

```bash
npm run dev
```

Production mode:

```bash
npm start
```

Server will start on http://localhost:5000

## API Endpoints

### Authentication

- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user

### Users (Protected)

- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create new user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Employees (Protected)

- `GET /api/employees` - Get all employees
- `GET /api/employees/:id` - Get employee by ID
- `POST /api/employees` - Create new employee (with photo upload)
- `PUT /api/employees/:id` - Update employee (with optional photo)
- `DELETE /api/employees/:id` - Delete employee

## Default Admin Credentials

- Email: `admin@example.com`
- Password: `admin123`

## Notes

- All endpoints except login/logout require JWT token
- Send token in header: `Authorization: Bearer <token>`
- Photo upload is limited to JPG/JPEG format, max 300KB
