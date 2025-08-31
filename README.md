# WebApp C (Monorepo)

## Structure
- backend_patched/  (Node.js + Express + PostgreSQL)
- frontend_patched/ (React + Vite)

## Run (Dev)
### Backend
cd backend_patched
npm install
npm run dev  # หรือ npm start

### Frontend
cd frontend_patched
npm install
npm run dev

## Environment
- backend_patched/.env  (e.g. DATABASE_URL=..., JWT_SECRET=..., SMTP_*)
- frontend_patched/.env (e.g. VITE_API_BASE_URL=http://localhost:5000/api)

## Deploy / Notes
- ห้าม commit ไฟล์ .env
- ใช้ GitHub Issues/Projects จัดการงาน
