# HireMe — Full-Stack Job Portal

HireMe is a full-stack MERN job portal where **Students** can browse, search, filter, and apply to jobs, and **Recruiters** can register companies, post job openings, and manage applicants.

---

## Features

### For Students
- **Authentication & Profile Management:** Sign up, log in (JWT stored in HTTP-only cookies), and update profile details, bio, skills, and PDF resume (uploaded to Cloudinary).
- **Browse, Search & Filter Jobs:** Search jobs by keyword or category from the home page, or filter by location, role, and salary on the Jobs page.
- **Job Details & Applications:** View full job descriptions and apply with one click.
- **Applied Jobs Tracking:** Track application status (`Pending`, `Accepted`, `Rejected`) from the Profile page.

### For Recruiters (Admin)
- **Protected Admin Routes:** Role-based route protection restricting `/admin/*` pages to recruiters.
- **Company Management:** Register companies, filter by name, and update company details & logos.
- **Job Management:** Post new jobs linked to a registered company and filter posted jobs.
- **Applicant Management:** View applicants for each job, inspect resumes, and update application statuses (`Accepted` / `Rejected`).

---

## Tech Stack

- **Frontend:** React 19, Vite, Tailwind CSS v4, Redux Toolkit + Redux Persist, React Router, Axios, Framer Motion, Lucide React, Base UI, Shadcn UI
- **Backend:** Node.js, Express 5, MongoDB & Mongoose, JWT (`jsonwebtoken`), `bcrypt`, Multer, DataURI, Cloudinary, CORS, `cookie-parser`, `dotenv`

---

## Project Structure

```text
HireMe/
├── backend/
│   ├── src/
│   │   ├── controllers/      # Route handlers (user, company, job, application)
│   │   ├── db/               # MongoDB connection & Cloudinary config
│   │   ├── middlewares/      # JWT auth & Multer file upload
│   │   ├── models/           # Mongoose schemas (User, Company, Job, Application)
│   │   ├── routes/           # Express routers
│   │   ├── utils/            # DataURI helper
│   │   ├── app.js            # Express app & CORS setup
│   │   └── index.js          # Server entry point
│   └── package.json
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── admin/        # Recruiter pages (Companies, AdminJobs, PostJob, Applicants)
    │   │   ├── hooks/        # Custom data-fetching hooks
    │   │   ├── pages/        # Student/public pages (Home, Jobs, Browse, Profile, Auth)
    │   │   ├── shared/       # Navbar, Footer, Job cards, FilterCard, Tables
    │   │   └── ui/           # Reusable UI primitives
    │   ├── redux/            # Redux slices & persisted store
    │   ├── utils/            # API endpoint constants
    │   ├── App.jsx           # Application routes
    │   └── main.jsx          # React root
    └── package.json
```

---

## Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- MongoDB Atlas or local MongoDB instance
- Cloudinary account (for profile photos, company logos, and resumes)

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd HireMe
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file inside `backend/`:
```env
PORT=port_number
MONGODB_URI=your_mongodb_connection_string
SECRET_KEY=your_jwt_secret_key
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

Start the backend server:
```bash
npm run dev
```

### 3. Frontend Setup
Open a new terminal:
```bash
cd frontend
npm install
npm run dev
```

The frontend runs on `http://localhost:5173` and connects to the backend on `http://localhost:port_number`.

---

## API Endpoints

### User (`/api/v1/user`)
| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `POST` | `/register` | No | Register a new user (with optional profile image) |
| `POST` | `/login` | No | Log in and set JWT cookie |
| `GET` | `/logout` | No | Clear JWT cookie |
| `POST` | `/profile/update` | Yes | Update profile details & resume |

### Company (`/api/v1/company`)
| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `POST` | `/register` | Yes | Register a new company |
| `GET` | `/get` | Yes | Get companies created by the logged-in recruiter |
| `GET` | `/get/:id` | Yes | Get company details by ID |
| `POST` | `/update/:id` | Yes | Update company info & logo |

### Job (`/api/v1/job`)
| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `POST` | `/post` | Yes | Create a new job posting |
| `GET` | `/get` | No | Get all jobs (supports `?keyword=` query) |
| `GET` | `/get/:id` | Yes | Get job details by ID |
| `GET` | `/getAdminJobs` | Yes | Get jobs posted by the logged-in recruiter |

### Application (`/api/v1/application`)
| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `GET` | `/apply/:id` | Yes | Apply to a job by job ID |
| `GET` | `/get` | Yes | Get all jobs applied to by the logged-in user |
| `GET` | `/:id/applicants` | Yes | Get all applicants for a job |
| `POST` | `/status/:id/update` | Yes | Update an application's status |
