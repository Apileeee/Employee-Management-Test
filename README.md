# 🚀 Full-Stack Management Application

Aplikasi manajemen karyawan dan user dengan autentikasi JWT. Dibuat menggunakan ReactJS (NextJS) untuk frontend dan NodeJS (Express) untuk backend API.

## Ringkasan

Sistem manajemen lengkap dengan fitur-fitur berikut:

### Modul Utama

#### Login / Autentikasi

- JWT-based login/logout
- Protected routes memerlukan autentikasi
- Role-based access control (admin/user)
- Gradient background dan modern design

#### Manajemen User (Admin Only)

- View, create, edit, delete users
- Role assignment (admin/user)
- Email validation dan unique constraints
- Table view dengan sorting & filtering
- Responsive design untuk mobile & desktop

#### Manajemen Pegawai

- View, create, edit, delete employees
- Photo upload (JPG/JPEG format, max 300KB)
- Complete employee profile management
- Card view dengan foto preview
- Modal form dengan validasi

#### Frontend

- NextJS 14+ dengan React 18
- Bootstrap 5 responsive UI
- Custom CSS dengan gradient & animations
- Client-side authentication state management
- Protected routes dengan automatic redirects
- Form validation & error handling
- Photo preview sebelum upload
- Loading states & notifications

#### Backend

- Express.js REST API
- MySQL database dengan connection pooling
- Input validation menggunakan express-validator
- File upload handling dengan multer
- CORS support untuk cross-origin requests
- JWT authentication middleware
- Password hashing dengan bcryptjs
- Error handling & logging

## Project Structure

```
Test_Lyrid/
├── backend/                 # Node.js/Express API
│   ├── config/
│   │   └── database.js     # MySQL connection pool
│   ├── controllers/        # Route handlers
│   │   ├── authController.js
│   │   ├── userController.js
│   │   └── employeeController.js
│   ├── middleware/         # Custom middleware
│   │   ├── auth.js        # JWT verification
│   │   └── upload.js      # File upload handling
│   ├── routes/            # API endpoints
│   │   ├── auth.js
│   │   ├── users.js
│   │   └── employees.js
│   ├── uploads/           # Uploaded files directory
│   ├── init-db.js         # Database initialization script
│   ├── server.js          # Main server file
│   ├── package.json
│   ├── .env.example
│   └── README.md
│
└── frontend/               # NextJS React application
    ├── app/
    │   ├── components/    # Reusable components
    │   │   ├── Navbar.js
    │   │   └── ProtectedRoute.js
    │   ├── hooks/         # Custom React hooks
    │   │   └── useAuth.js
    │   ├── utils/         # Utility functions
    │   │   └── api.js    # Axios API client
    │   ├── login/         # Login page
    │   ├── dashboard/     # Dashboard page
    │   ├── users/         # Users management
    │   ├── employees/     # Employees management
    │   └── layout.js
    ├── public/
    ├── package.json
    ├── next.config.js
    ├── .env.local.example
    └── README.md
```

## Getting Started

### Prerequisites

- Node.js 16+ and npm
- MySQL 5.7+

### Backend Setup

1. Navigate to backend directory:

```bash
cd backend
```

2. Install dependencies:

```bash
npm install
```

3. Configure environment variables:

```bash
copy .env.example .env
```

4. Edit `.env` with your MySQL credentials:

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=fullstack_app
DB_PORT=3306
PORT=5000
JWT_SECRET=your_secret_key_here
```

5. Initialize database:

```bash
node init-db.js
```

6. Start backend server:

```bash
npm run dev
```

Server runs on http://localhost:5000

### Frontend Setup

1. Navigate to frontend directory:

```bash
cd frontend
```

2. Install dependencies:

```bash
npm install
```

3. Configure environment:

```bash
copy .env.local.example .env.local
```

4. Start development server:

```bash
npm run dev
```

Application runs on http://localhost:3000

## API Endpoints

### Authentication

- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout

### Users (Protected - Admin Only)

- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Employees (Protected)

- `GET /api/employees` - Get all employees
- `GET /api/employees/:id` - Get employee by ID
- `POST /api/employees` - Create employee (with photo)
- `PUT /api/employees/:id` - Update employee
- `DELETE /api/employees/:id` - Delete employee

## Default Credentials

```
Email: admin@example.com
Password: admin123
```

## Database Schema

### Users Table

```sql
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('admin', 'user') DEFAULT 'user',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

### Employees Table

```sql
CREATE TABLE employees (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  phone VARCHAR(20) NOT NULL,
  position VARCHAR(255) NOT NULL,
  photo VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

## Key Technologies

### Frontend

- **NextJS 14** - React framework with server-side rendering
- **React 18** - JavaScript UI library
- **Axios** - HTTP client
- **Bootstrap 5** - CSS framework

### Backend

- **Express.js** - Web server framework
- **MySQL2** - MySQL driver with promise support
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing
- **multer** - File upload handling
- **express-validator** - Input validation
- **CORS** - Cross-origin resource sharing

## Security Features

- JWT-based authentication
- Password hashing with bcryptjs
- Input validation on server-side
- File type and size validation
- Protected API endpoints
- CORS configuration
- SQL injection prevention through parameterized queries

## File Upload Requirements

- **Format**: JPG/JPEG only
- **Max Size**: 300KB
- **Validation**: Client-side and server-side

## Development Notes

- All protected endpoints require a valid JWT token
- Token should be sent in Authorization header: `Bearer <token>`
- Frontend automatically handles token refresh and logout on 401/403
- Uploaded files are stored in `/backend/uploads` directory
- Database is auto-initialized with admin user on first run

## Deployment

### Backend Deployment

1. Set environment variables on server
2. Ensure MySQL is running and accessible
3. Run `node init-db.js` once
4. Start with `npm start`

### Frontend Deployment

1. Build: `npm run build`
2. Deploy built files to hosting service
3. Configure `NEXT_PUBLIC_API_URL` to point to backend

## Troubleshooting

### Database Connection Error

- Check MySQL is running
- Verify credentials in `.env`
- Ensure database name in `.env` matches created database

### Upload Fails

- Check file is JPG/JPEG
- Verify file size is under 300KB
- Ensure `/uploads` directory exists and is writable

### Frontend Can't Connect to API

- Verify backend is running on correct port
- Check `NEXT_PUBLIC_API_URL` in `.env.local`
- Ensure CORS is enabled in backend

## License

MIT

## Author

Full-Stack Development Team

---

**Note**: This is a test project for demonstration purposes. For production use, implement additional security measures and error handling.
