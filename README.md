# 🎓 Learning Management System (LMS)

A full-stack **Learning Management System** built using the MERN stack that allows students to explore courses, purchase courses, watch lectures, track learning progress, and enables instructors to manage courses and content through an admin dashboard.

The platform provides a complete e-learning experience with authentication, course management, media handling, payments, and progress tracking.

---

## 🚀 Live Demo

> Coming Soon

---

## 📌 Features

### 👨‍🎓 Student Features

- User registration and secure login authentication
- Browse available courses
- Search and filter courses
- View detailed course information
- Purchase courses using Razorpay payment gateway
- Access purchased courses
- Watch course lectures
- Track lecture completion progress
- Manage user profile
- Upload profile image

---

### 👨‍🏫 Instructor/Admin Features

- Secure instructor authentication
- Create new courses
- Update existing courses
- Delete courses
- Upload course thumbnails
- Add and manage lectures
- Upload lecture videos
- Manage course content
- View course statistics

---

### 🔐 Authentication & Security

- JWT based authentication
- Secure HTTP-only cookies
- Password encryption using bcrypt
- Protected routes
- Role-based authorization (Student / Instructor)

---

## 🛠️ Tech Stack

### Frontend

| Technology | Purpose |
|---|---|
| React.js | User interface |
| Vite | Frontend build tool |
| Redux Toolkit | State management |
| RTK Query | API data fetching |
| React Router | Routing |
| Tailwind CSS | Styling |
| Shadcn UI | UI components |

---

### Backend

| Technology | Purpose |
|---|---|
| Node.js | Runtime environment |
| Express.js | Backend framework |
| MongoDB | Database |
| Mongoose | ODM |
| JWT | Authentication |
| bcrypt.js | Password hashing |
| Multer | File upload handling |
| Cloudinary | Media storage |
| Razorpay | Payment integration |

---

## 🏗️ Project Architecture

```
Learning-Management-System

│
├── client                 # React Frontend
│
│   ├── src
│   │   ├── app            # Redux store
│   │   ├── components     # Reusable components
│   │   ├── features       # RTK Query APIs
│   │   ├── pages          # Application pages
│   │   └── layout         # Layout components
│
│
├── server                 # Node.js Backend
│
│   ├── controllers        # Business logic
│   ├── models             # MongoDB schemas
│   ├── routes             # API routes
│   ├── middlewares        # Authentication middleware
│   ├── utils              # Helper functions
│   └── database           # Database connection
│
└── README.md
```

---

# ⚙️ Installation & Setup

## Prerequisites

Make sure you have installed:

- Node.js
- MongoDB Atlas Account
- Git

---

# Backend Setup

Navigate to server folder:

```bash
cd server
```

Install dependencies:

```bash
npm install
```

Create `.env` file:

```
PORT=8080

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

RAZORPAY_KEY_ID=your_key
RAZORPAY_KEY_SECRET=your_secret
```

Start backend server:

```bash
npm run dev
```

Backend will run on:

```
http://localhost:8080
```

---

# Frontend Setup

Navigate to client folder:

```bash
cd client
```

Install dependencies:

```bash
npm install
```

Create `.env` file:

```
VITE_API_URL=http://localhost:8080/api/v1
```

Start frontend:

```bash
npm run dev
```

Frontend will run on:

```
http://localhost:5173
```

---

# 🔌 API Endpoints

## Authentication

| Method | Endpoint | Description |
|-|-|-|
| POST | /api/v1/user/register | Register user |
| POST | /api/v1/user/login | Login user |
| GET | /api/v1/user/profile | Get profile |
| PUT | /api/v1/user/profile/update | Update profile |
| POST | /api/v1/user/logout | Logout |

---

## Courses

| Method | Endpoint | Description |
|-|-|-|
| POST | /api/v1/course | Create course |
| GET | /api/v1/course | Get courses |
| GET | /api/v1/course/:id | Get course details |
| PUT | /api/v1/course/:id | Update course |
| DELETE | /api/v1/course/:id | Delete course |

---

## Purchase

| Method | Endpoint | Description |
|-|-|-|
| POST | /api/v1/purchase | Purchase course |
| GET | /api/v1/purchase | Get purchased courses |

---

## Progress Tracking

| Method | Endpoint | Description |
|-|-|-|
| POST | /api/v1/progress | Update lecture progress |
| GET | /api/v1/progress/:courseId | Get course progress |

---

# 💳 Payment Integration

Integrated Razorpay for secure course purchases.

Payment flow:

```
Student
   |
   ↓
Select Course
   |
   ↓
Create Razorpay Order
   |
   ↓
Complete Payment
   |
   ↓
Verify Payment
   |
   ↓
Enroll Student
```

---

# ☁️ Media Management

Cloudinary is used for:

- Course thumbnails
- Lecture videos
- Profile images

Benefits:

- Optimized media delivery
- Cloud storage
- CDN-based serving

---

# 🧪 Development Tools

- VS Code
- Postman
- MongoDB Atlas
- Git & GitHub
- Chrome DevTools

---

# 🔮 Future Improvements

- [ ] Real-time chat between students and instructors
- [ ] Course rating and review system
- [ ] Certificate generation after completion
- [ ] AI based course recommendation
- [ ] Live classes integration
- [ ] Admin analytics dashboard
- [ ] Email notifications
- [ ] Docker deployment

---

# 👨‍💻 Author

**Anas Gauhar**

Full Stack Developer

Skills:

- React.js
- Node.js
- Express.js
- MongoDB
- Java
- Spring Boot
- .NET

---

# 📄 License

This project is licensed under the MIT License.
