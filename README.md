# Global University Management System (UMS) 🎓

A complete, production-ready, full-stack Enterprise University Management System with Next.js 14, Express REST API, Prisma ORM, JWT & Role-Based Access Control (RBAC), and dark/light mode.

---

## 🌟 Key System Features

- **Public University Website**:
  - Hero section, Vision & Mission, Statistics counter, Featured Courses showcase, Latest Notices ticker, Student Testimonials, Campus Media Gallery, Contact & Enquiry forms.
  - Course catalog with level & department filters, fee breakdown, and syllabus PDF downloads.
  - Public Examination Result Lookup by Symbol Number (`CS-2024-001`) with printable marksheets and QR verification link.
  - Online Admission Application portal.
- **Student Portal**:
  - Profile overview, CGPA trajectory, attendance percentage, active assignments.
  - Digital ID Card with dynamic QR code generator.
  - Interactive class timetable & weekly routine.
  - Downloadable Past Year Question Papers (PYQ) & Study Notes.
  - Semester Fee status & payment history receipts.
- **Teacher Panel**:
  - Daily class attendance marker.
  - Exam marks & grade publisher.
  - Course assignment & study material uploader.
- **Admin Control Center**:
  - Overall campus metrics (enrolment trends, revenue summary, pending admissions).
  - Manage Students, Faculty, Courses, and Departments.
  - System-wide Notice broadcasting.
  - Security Audit Logs & database export backups.
- **Extra Modules**:
  - Embedded AI Campus Assistant Chatbot widget.
  - Blockchain/QR Certificate Verification engine (`/verify`).
  - Discussion Forum Q&A hub.

---

## 🛠️ Technology Stack

- **Frontend**: Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS, Lucide React, Framer Motion, Recharts, Zod.
- **Backend**: Node.js, Express, TypeScript, Prisma ORM, JWT, bcryptjs, Helmet, Express-Rate-Limit, Morgan.
- **Database**: SQLite (Zero-config instant local execution) / PostgreSQL compatible via Prisma.

---

## ⚡ Quick Start Guide

### 1. Install & Setup Backend
```bash
cd backend
npm install
npm run db:setup   # Generates Prisma client, creates DB, and seeds realistic data
npm run dev        # Starts REST API on http://localhost:5000
```

### 2. Install & Setup Frontend
```bash
cd ../frontend
npm install
npm run dev        # Starts Next.js Portal on http://localhost:3000
```

---

## 🔑 Pre-seeded Demo Credentials

| Role | Email | Password | Quick Dashboard Route |
| :--- | :--- | :--- | :--- |
| **Student** | `student@university.edu` | `Student@123` | `/student/dashboard` |
| **Teacher** | `teacher@university.edu` | `Teacher@123` | `/teacher/dashboard` |
| **Admin** | `admin@university.edu` | `Admin@123` | `/admin/dashboard` |

*Default Test Symbol Number for Result Lookup:* `CS-2024-001`
