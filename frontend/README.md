# Full-Stack Management Application Frontend

React/NextJS frontend for user and employee management system.

## Features

- NextJS 14+ with modern React
- Bootstrap 5 UI
- JWT Authentication
- User & Employee Management (CRUD)
- Employee Photo Upload (JPG/JPEG, max 300KB)
- Protected Routes
- Responsive Design

## Installation

1. Install dependencies:

```bash
npm install
```

2. Copy `.env.local.example` to `.env.local`:

```bash
copy .env.local.example .env.local
```

3. Configure API URL in `.env.local`:

```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

## Running the Development Server

```bash
npm run dev
```

Application will be available at http://localhost:3000

## Building for Production

```bash
npm run build
npm start
```

## Project Structure

```
app/
├── components/        # React components
│   ├── Navbar.js
│   └── ProtectedRoute.js
├── hooks/            # Custom React hooks
│   └── useAuth.js
├── utils/            # Utility functions
│   └── api.js        # Axios API client
├── login/            # Login page
├── dashboard/        # Dashboard page
├── users/            # Users management page
├── employees/        # Employees management page
└── layout.js         # Root layout
```

## Features

### Authentication

- Login with email and password
- JWT token management
- Auto-logout on token expiration
- Protected routes

### User Management (Admin Only)

- View all users
- Create new users
- Edit user details
- Delete users
- Assign roles (admin/user)

### Employee Management

- View all employees (card layout)
- Create new employees with photo upload
- Edit employee details
- Delete employees
- Photo preview

## Default Credentials

- Email: `admin@example.com`
- Password: `admin123`

## Notes

- All pages except login require authentication
- Only admins can access user management
- Both admins and users can access employee management
- Photos must be JPG/JPEG format and not exceed 300KB
