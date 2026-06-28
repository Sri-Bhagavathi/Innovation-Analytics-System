# Innovation Analytics System (MERN Stack)

A full-stack web app for managing student-submitted innovation ideas, with separate **Admin** and **Student** portals.

- **M**ongoDB + Mongoose
- **E**xpress.js (REST API, MVC-style: models / controllers / routes)
- **R**eact (Vite) + Bootstrap 5 + Chart.js
- **N**ode.js

## What it does

- **Admin portal**: sign up / log in, analytics dashboard (stat cards + bar & pie charts of ideas by domain), full CRUD on Departments and Students, and review (approve/reject) submitted ideas. Rejecting an idea requires a reason.
- **Student portal**: sign up / log in (choosing a department), view profile, submit new ideas, and track the status of ideas they've submitted (Pending / Approved / Rejected, with the rejection reason if applicable).

## Project structure

```
innovation-analytics-system/
├── backend/                 Express API
│   ├── config/db.js          MongoDB connection
│   ├── models/                Mongoose schemas (Admin, Department, Student, Idea)
│   ├── controllers/           Route handler logic
│   ├── routes/                 Express routers
│   ├── middleware/             JWT auth, role guard, error handler
│   ├── seed.js                 Creates a default admin + sample departments
│   └── server.js                App entry point
├── frontend/                 React (Vite) app
│   └── src/
│       ├── api/axios.js        Axios instance w/ JWT interceptor
│       ├── context/AuthContext.jsx
│       ├── components/         Sidebar, Topbar, StatCard, modals, etc.
│       └── pages/               Login/signup pages, dashboards, CRUD pages
└── package.json               Root scripts to run both apps together
```

## Setup

**Requirements:** Node.js 18+, and a MongoDB instance (local or Atlas).

1. **Install dependencies**
   ```bash
   npm run install-all
   ```

2. **Configure the backend**

   Copy the example env file and fill in your values:
   ```bash
   cd backend
   cp .env.example .env
   ```
   ```
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/innovation_analytics
   JWT_SECRET=replace_this_with_a_long_random_secret
   JWT_EXPIRES_IN=7d
   ```

3. **(Optional) Seed a default admin + sample departments**
   ```bash
   npm run seed
   ```
   This creates:
   - Admin login → `admin@innovation.com` / `Admin@123`
   - Departments: CSE, ECE, IT

   You can also just use the **Create one** link on the admin/student login pages to sign up instead.

4. **Run both servers from the project root**
   ```bash
   npm run dev
   ```
   - Backend API → `http://localhost:5000`
   - Frontend → `http://localhost:5173` (Vite dev server proxies `/api` calls to the backend)

   Or run them separately: `npm run server` and `npm run client`.

## Default routes

- `/admin/login`, `/admin/signup` → Admin auth
- `/admin/dashboard` → Stat cards + charts (Total Students, Departments, Ideas, Pending/Approved/Rejected, domain bar & pie charts)
- `/admin/departments` → Department CRUD
- `/admin/students` → Student CRUD (passwords hashed with bcrypt)
- `/admin/ideas` → Review ideas, approve or reject (rejection requires a reason)
- `/student/login`, `/student/signup` → Student auth (signup picks a department from the list)
- `/student/dashboard` → Student profile
- `/student/submit-idea` → Submit New Idea form
- `/student/my-ideas` → Status of all ideas the student has submitted

## API reference

**Auth**
```
POST /api/auth/admin/signup
POST /api/auth/admin/login
POST /api/auth/student/signup
POST /api/auth/student/login
```

**Departments**
```
GET    /api/departments
GET    /api/departments/:id
POST   /api/departments        (admin)
PUT    /api/departments/:id    (admin)
DELETE /api/departments/:id    (admin)
```

**Students**
```
GET    /api/students           (admin)
GET    /api/students/me        (student – own profile)
GET    /api/students/:id       (admin)
POST   /api/students           (admin)
PUT    /api/students/:id       (admin)
DELETE /api/students/:id       (admin)
```

**Ideas**
```
POST   /api/ideas                    (student – submit)
GET    /api/ideas                    (admin – all, supports ?status=&domain=&department=)
GET    /api/ideas/mine               (student – own ideas)
GET    /api/ideas/student/:studentId (admin or the owning student)
GET    /api/ideas/:id
PUT    /api/ideas/:id/approve        (admin)
PUT    /api/ideas/:id/reject         (admin – body: { rejectionReason })
```

**Dashboard**
```
GET /api/dashboard/stats   (admin) → totals + idea-by-domain distribution
```

## Notes

- Auth uses JWT (`Authorization: Bearer <token>`), stored in `localStorage` on the client.
- Passwords are hashed with `bcryptjs` before being saved.
- Centralized error-handling middleware returns consistent `{ success, message }` JSON for all failures.
- The domains used across signup/dashboard/idea forms are: AI, IoT, Web Development, Embedded Systems, Data Science, Cybersecurity — edit the `enum` in `backend/models/Idea.js` and the `domains` array in `frontend/src/pages/SubmitIdea.jsx` to change them.
