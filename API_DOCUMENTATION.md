# University Management System (UMS) - REST API Documentation

Base URL: `http://localhost:5000/api`

---

## 1. Authentication Endpoints (`/api/auth`)

### POST `/api/auth/login`
Authenticate Student, Teacher, or Admin user.
- **Request Body**:
  ```json
  {
    "email": "student@university.edu",
    "password": "Student@123",
    "role": "STUDENT"
  }
  ```
- **Response**: Returns JWT bearer token and linked user profile metadata.

### GET `/api/auth/me`
Header: `Authorization: Bearer <token>`
Returns currently authenticated user data.

---

## 2. Public Endpoints (`/api/public`)

### GET `/api/public/stats`
Returns total enrolled students, faculty count, accredited courses, notices, and campus events.

### GET `/api/public/courses`
Query Params: `level`, `departmentId`
Returns list of undergraduate and graduate degree courses with fees and credit details.

### GET `/api/public/results/lookup?symbolNumber=CS-2024-001`
Public examination marksheet lookup. Returns semester breakdown, GPA, total marks, and QR authenticity link.

### POST `/api/public/admissions`
Submit online student admission application with academic score and document URL.

---

## 3. Student Portal Endpoints (`/api/student`)
*Requires Bearer Token with `STUDENT` Role*

- `GET /api/student/dashboard`: Returns CGPA, attendance metrics, active assignments, and notices.
- `GET /api/student/results`: Returns full semester marksheet history.
- `GET /api/student/digital-id`: Returns dynamic QR digital identity card payload.

---

## 4. Teacher Panel Endpoints (`/api/teacher`)
*Requires Bearer Token with `TEACHER` Role*

- `POST /api/teacher/results`: Submit student exam marks, letter grade, and GPA point.
- `POST /api/teacher/attendance`: Mark daily student attendance status.
- `POST /api/teacher/assignments`: Create and publish new course assignment.

---

## 5. AI Campus Assistant Endpoint (`/api/ai`)

### POST `/api/ai/chat`
- **Request Body**: `{ "query": "What are the tuition fees for B.Tech CSE?" }`
- **Response**: Smart AI assistant answer regarding courses, fees, exams, and campus guidelines.
