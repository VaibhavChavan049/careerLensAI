# CareerLens AI — Complete Setup Guide

## 🗂️ Project Structure
```
careerlens/
├── frontend/          (Next.js 14)
└── backend/           (Node.js + Express)
```

---

## ✅ STEP 1 — Prerequisites Install Karo

Make sure yeh installed hain:
- **Node.js 18+**: https://nodejs.org
- **Git**: https://git-scm.com

Terminal mein check karo:
```bash
node --version    # v18+ hona chahiye
npm --version     # 9+ hona chahiye
```

---

## ✅ STEP 2 — Supabase Setup (FREE)

1. **https://supabase.com** pe jao → Sign Up / Log In
2. **"New Project"** click karo
3. Project name: `careerlens`, password set karo (yaad rakhna!), region: closest to you
4. Project create hone ka wait karo (~2 min)

### Supabase se yeh values copy karo:
- **Project Settings → API** → copy karo:
  - `Project URL` → yeh `SUPABASE_URL` hai
  - `anon public` key → yeh `NEXT_PUBLIC_SUPABASE_ANON_KEY` hai
  - `service_role` key → yeh `SUPABASE_SERVICE_ROLE_KEY` hai (SECRET rakho!)

- **Project Settings → Database → Connection string** → URI format mein copy karo
  - `[YOUR-PASSWORD]` ko apne database password se replace karo
  - Yeh `DATABASE_URL` hai

### Supabase Auth Enable Karo:
- **Authentication → Providers → Email** → Enable karo ✓

---

## ✅ STEP 3 — Google Gemini API Key (FREE)

1. **https://aistudio.google.com** jao
2. **"Get API Key"** click karo → "Create API Key"
3. Copy karo — yeh `GEMINI_API_KEY` hai

> **Free tier**: 15 req/min, 1 million tokens/day — kaafi hai!

---

## ✅ STEP 4 — Environment Files Set Karo

### Frontend `.env.local` banao:
```bash
cd careerlens/frontend
cp .env.local.example .env.local
```

`.env.local` file open karo aur fill karo:
```
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
NEXT_PUBLIC_API_URL=http://localhost:5000
```

### Backend `.env` banao:
```bash
cd careerlens/backend
cp .env.example .env
```

`.env` file open karo aur fill karo:
```
PORT=5000
SUPABASE_URL=https://xxxxx.supabase.co
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
GEMINI_API_KEY=AIzaSy...
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@db.xxxxx.supabase.co:5432/postgres
FRONTEND_URL=http://localhost:3000
```

---

## ✅ STEP 5 — Dependencies Install Karo

```bash
# Frontend
cd careerlens/frontend
npm install

# Backend
cd ../backend
npm install
```

---

## ✅ STEP 6 — Database Setup (Prisma)

```bash
cd careerlens/backend

# Prisma client generate karo
npx prisma generate

# Database mein tables push karo
npx prisma db push
```

> Agar successful hua toh yeh print hoga:
> `Your database is now in sync with your Prisma schema. 🚀`

---

## ✅ STEP 7 — Project Run Karo

**2 alag terminals open karo:**

**Terminal 1 — Backend:**
```bash
cd careerlens/backend
npm run dev
```
> Output: `🚀 CareerLens API running on http://localhost:5000`

**Terminal 2 — Frontend:**
```bash
cd careerlens/frontend
npm run dev
```
> Output: `▲ Next.js ready on http://localhost:3000`

**Browser mein jao: http://localhost:3000** 🎉

---

## ✅ STEP 8 — Test Karo

1. **http://localhost:3000** open karo
2. **"Get Started Free"** click karo → Sign Up
3. Email verify karo (Supabase email bhejega)
4. Dashboard pe jao
5. **Resume Analyzer** → PDF upload karo + job description paste karo → Analyze!
6. **Mock Interview** → Role + JD paste karo → Start Interview
7. **Cold Email** → Company name + JD paste karo → Generate!

---

## 🚀 Deploy to Vercel (FREE)

### Frontend Deploy:
```bash
npm install -g vercel
cd careerlens/frontend
vercel --prod
```
Vercel dashboard mein environment variables add karo (same as .env.local)

### Backend Deploy:
Option 1: **Railway** (https://railway.app) — Free tier available
Option 2: **Render** (https://render.com) — Free tier available

```bash
# Railway
npm install -g railway
cd careerlens/backend
railway init
railway up
```

Backend deploy hone ke baad, frontend ke `NEXT_PUBLIC_API_URL` ko backend URL se update karo.

---

## 🔧 Common Errors & Fixes

### Error: `Cannot find module 'pdf-parse'`
```bash
cd backend && npm install pdf-parse
```

### Error: `Invalid API key` (Gemini)
- `.env` mein `GEMINI_API_KEY` check karo
- https://aistudio.google.com se fresh key lo

### Error: `relation "analyses" does not exist`
```bash
cd backend && npx prisma db push
```

### Error: `CORS error` in browser
- Backend `.env` mein `FRONTEND_URL=http://localhost:3000` set hai?
- Backend running hai? `http://localhost:5000/health` check karo

### Error: `Invalid token` / 401
- Supabase mein Email auth enabled hai?
- `SUPABASE_SERVICE_ROLE_KEY` correct hai?

---

## 📱 Features Summary

| Feature | Route | Description |
|---------|-------|-------------|
| Home | `/` | Landing page |
| Sign Up | `/signup` | Create account |
| Login | `/login` | Sign in |
| Dashboard | `/dashboard` | Overview |
| Resume Analyzer | `/dashboard/resume` | PDF upload + ATS score |
| Mock Interview | `/dashboard/interview` | AI interview practice |
| Cold Email | `/dashboard/cold-email` | Email generator |

---

## 💡 Tech Stack

- **Frontend**: Next.js 14, React, Tailwind CSS
- **Backend**: Node.js, Express
- **Database**: Supabase (PostgreSQL) + Prisma ORM
- **AI**: Google Gemini 1.5 Flash
- **Auth**: Supabase Auth (JWT)
- **PDF**: pdf-parse

---

Made with ❤️ — CareerLens AI
