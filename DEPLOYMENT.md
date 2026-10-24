# Deployment Guide: Global University Management System (UMS)

This document provides step-by-step instructions for deploying UMS to production environments using Vercel (Frontend), Railway / Render (Backend API), and Supabase / Docker (PostgreSQL).

---

## 1. Frontend Deployment (Vercel)

1. Push your repository to GitHub.
2. Log into [Vercel Dashboard](https://vercel.com) and click **Add New Project**.
3. Import the project and select `frontend` as the Root Directory.
4. Set Framework Preset to **Next.js**.
5. Add Environment Variable:
   - `NEXT_PUBLIC_API_URL`: `https://your-backend-api.up.railway.app/api`
6. Click **Deploy**.

---

## 2. Backend API Deployment (Railway / Render)

1. Log into [Railway](https://railway.app) or [Render](https://render.com).
2. Create a new Web Service pointing to `backend/`.
3. Build Command: `npm run build && npm run prisma:generate`
4. Start Command: `npm start`
5. Configure Environment Variables:
   - `PORT`: `5000`
   - `DATABASE_URL`: `postgresql://user:password@host:5432/dbname?sslmode=require`
   - `JWT_SECRET`: `super_secret_production_key_2026`
   - `CORS_ORIGIN`: `https://your-frontend.vercel.app`

---

## 3. Database Migration & Seeding (Supabase / Postgres)

Execute the Prisma setup command on the production database:
```bash
npx prisma db push
npx prisma db seed
```
