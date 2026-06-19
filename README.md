<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white" alt="React" />
  <img src="https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white" alt="Express" />
  <img src="https://img.shields.io/badge/MySQL-Sequelize-4479A1?logo=mysql&logoColor=white" alt="MySQL" />
  <img src="https://img.shields.io/badge/TailwindCSS-4-06B6D4?logo=tailwindcss&logoColor=white" alt="TailwindCSS" />
  <img src="https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/License-ISC-blue" alt="License" />
</p>

# 📚 LMS — Learning Management System

A full-stack Learning Management System built with **React** and **Express** that enables educators to create and manage courses while students can enroll, learn, track progress, and earn certificates.

---

## ✨ Features

### 👨‍🎓 Student Portal
- **Browse & Search** — Explore published courses filtered by category
- **Course Enrollment** — Enroll in free courses or purchase paid ones
- **Video Lectures** — Stream lectures with preview support for unenrolled users
- **Progress Tracking** — Mark lectures as complete with real-time progress percentage
- **Certificates** — Auto-generated completion certificates with unique verification codes
- **Reviews & Ratings** — Rate and review courses you've completed
- **Profile Management** — Update name, bio, and profile picture

### 👩‍🏫 Educator Dashboard
- **Course Builder** — Create courses with title, description, category, level, pricing, and thumbnail
- **Lecture Management** — Add, edit, and remove video lectures per course
- **Publishing Control** — Draft and publish courses when ready
- **Analytics Dashboard** — View enrolled students, course stats, and revenue with interactive charts
- **Course Management** — Full CRUD operations on your courses

### 🔐 Authentication
- **Email/Password** — Secure signup and login with bcrypt hashing
- **Google OAuth** — One-click Google sign-in and account linking
- **JWT Cookies** — HttpOnly, Secure cookie-based session management
- **Role-Based Access** — Separate student and educator experiences

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 19, Vite 6, TailwindCSS v4, Redux Toolkit, React Router v7 |
| **UI Libraries** | Framer Motion, Lucide React, React Icons, React Toastify, Recharts |
| **Backend** | Express 5, Node.js (ES Modules) |
| **Database** | MySQL with Sequelize 6 ORM |
| **Auth** | JWT, bcryptjs, Google Auth Library |
| **File Storage** | Cloudinary (with local fallback), Multer |
| **Security** | Helmet, express-rate-limit, CORS, cookie-parser |
| **PDF/Certs** | jsPDF, html2canvas |

---

## 📁 Project Structure

```
LMS/
├── backend/
│   ├── configs/          # Database & JWT token configuration
│   ├── controllers/      # Route handlers (auth, course, user, review, etc.)
│   ├── middlewares/       # isAuth, authorize (RBAC), multer (file uploads)
│   ├── models/           # Sequelize models (User, Course, Lecture, Review, etc.)
│   ├── routes/           # Express route definitions
│   ├── utils/            # Cloudinary upload helper
│   ├── app.js            # Express app setup (middleware, routes, error handler)
│   ├── index.js          # Server entry point
│   └── .env.example      # Environment variable template
│
├── frontend/
│   ├── src/
│   │   ├── components/   # Reusable UI (Nav, Footer, Cards, VideoPlayer, etc.)
│   │   ├── pages/        # Page views (Home, Login, ViewCourse, ViewLecture, etc.)
│   │   │   └── admin/    # Educator pages (Dashboard, CreateCourse, EditLecture, etc.)
│   │   ├── redux/        # Redux Toolkit slices & store
│   │   ├── customHooks/  # Data-fetching hooks
│   │   └── utils/        # Helper functions
│   ├── index.html
│   ├── vite.config.js
│   └── .env.example      # Frontend env template
│
└── README.md
```

---

## 📊 Database Schema

```mermaid
erDiagram
    User ||--o{ Course : creates
    User }o--o{ Course : enrolls
    User ||--o{ Review : writes
    User ||--o{ LectureProgress : tracks
    User ||--o{ Certificate : earns
    Course ||--o{ Lecture : contains
    Course ||--o{ Review : receives
    Course ||--o{ LectureProgress : tracked_in
    Course ||--o{ Certificate : awards
    Course ||--o{ Order : purchased_via
    Lecture ||--o{ LectureProgress : tracked
    Order }o--|| User : placed_by
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18
- **MySQL** ≥ 8.0
- **npm** ≥ 9

### 1. Clone the repository

```bash
git clone https://github.com/snehaabajaj/learning-management-system.git
cd learning-management-system
```

### 2. Set up the Backend

```bash
cd backend
npm install
```

Create your `.env` file from the template:

```bash
cp .env.example .env
```

Edit `.env` and fill in your values:

```env
JWT_SECRET=your_strong_secret_here
DB_NAME=lms
DB_USER=root
DB_PASS=your_mysql_password
DB_HOST=127.0.0.1
DB_PORT=3306
GOOGLE_CLIENT_ID=your_google_oauth_client_id
STRIPE_SECRET_KEY=your_stripe_key
```

Create the MySQL database:

```sql
CREATE DATABASE lms;
```

> **Note:** Sequelize will auto-create all tables on first run via `sequelize.sync()`.

Start the backend:

```bash
npm run dev
```

The server will start on `http://localhost:8000`.

### 3. Set up the Frontend

```bash
cd frontend
npm install
```

Create your `.env` file:

```bash
cp .env.example .env
```

Start the dev server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173`.

---

## 🔑 Environment Variables

### Backend (`backend/.env`)

| Variable | Description | Required |
|----------|-------------|----------|
| `JWT_SECRET` | Secret key for JWT signing | ✅ |
| `DB_NAME` | MySQL database name | ✅ |
| `DB_USER` | MySQL username | ✅ |
| `DB_PASS` | MySQL password | ✅ |
| `DB_HOST` | MySQL host | ✅ |
| `DB_PORT` | MySQL port (default: 3306) | ✅ |
| `GOOGLE_CLIENT_ID` | Google OAuth Client ID | ✅ |
| `STRIPE_SECRET_KEY` | Stripe API secret key | Optional |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhook secret | Optional |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name | Optional |
| `CLOUDINARY_API_KEY` | Cloudinary API key | Optional |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret | Optional |
| `PORT` | Server port (default: 8000) | Optional |
| `NODE_ENV` | `development` or `production` | Optional |
| `CLIENT_URL` | Frontend URL for CORS | Optional |

### Frontend (`frontend/.env`)

| Variable | Description | Required |
|----------|-------------|----------|
| `VITE_GOOGLE_CLIENT_ID` | Google OAuth Client ID | ✅ |
| `VITE_API_URL` | Backend API base URL | Optional |

---

## 📡 API Endpoints

### Auth — `/api/auth`
| Method | Route | Auth | Description |
|--------|-------|------|-------------|
| POST | `/signup` | ❌ | Register a new user |
| POST | `/login` | ❌ | Login with email/password |
| GET | `/logout` | ❌ | Clear auth cookie |
| POST | `/google` | ❌ | Google OAuth sign-in |
| POST | `/google/link` | ✅ | Link Google account |

### Users — `/api/user`
| Method | Route | Auth | Description |
|--------|-------|------|-------------|
| GET | `/currentuser` | ✅ | Get logged-in user |
| GET | `/enrolled-courses` | ✅ | Get user's enrolled courses |
| GET | `/getuser/:userId` | ✅ | Get user by ID |
| POST | `/updateprofile` | ✅ | Update profile (multipart) |

### Courses — `/api/course`
| Method | Route | Auth | Role | Description |
|--------|-------|------|------|-------------|
| GET | `/getpublishedcourses` | ❌ | — | List all published courses |
| POST | `/create` | ✅ | Educator | Create a new course |
| GET | `/getcreatorcourses` | ✅ | Educator | Get educator's courses |
| POST | `/editcourse/:courseId` | ✅ | Educator | Update course details |
| GET | `/getcourse/:courseId` | ✅ | — | Get course by ID |
| DELETE | `/removecourse/:courseId` | ✅ | Educator | Delete a course |
| POST | `/createlecture/:courseId` | ✅ | Educator | Add lecture to course |
| GET | `/getcourselecture/:courseId` | ✅ | — | Get course lectures |
| POST | `/editlecture/:lectureId` | ✅ | Educator | Update lecture |
| DELETE | `/removelecture/:lectureId` | ✅ | Educator | Remove lecture |

### Enrollment — `/api/enroll`
| Method | Route | Auth | Description |
|--------|-------|------|-------------|
| POST | `/enroll` | ✅ | Enroll in a free course |

### Progress — `/api/progress`
| Method | Route | Auth | Description |
|--------|-------|------|-------------|
| GET | `/:courseId` | ✅ | Get course progress |
| POST | `/lecture/:lectureId` | ✅ | Mark lecture complete |

### Reviews — `/api/review`
| Method | Route | Auth | Description |
|--------|-------|------|-------------|
| POST | `/add` | ✅ | Add a course review |
| GET | `/:courseId` | ❌ | Get reviews for a course |
| GET | `/` | ❌ | Get all reviews |

### Certificates — `/api/certificates`
| Method | Route | Auth | Description |
|--------|-------|------|-------------|
| POST | `/issue/:courseId` | ✅ | Issue completion certificate |
| GET | `/:courseId` | ✅ | Get certificate for a course |

### Payments — `/api/payment`
| Method | Route | Auth | Description |
|--------|-------|------|-------------|
| POST | `/purchase` | ✅ | Purchase/enroll in a course |

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the ISC License.

---

<p align="center">
  Built with ❤️ by <a href="https://github.com/snehaabajaj">Sneha Bajaj</a>
</p>
