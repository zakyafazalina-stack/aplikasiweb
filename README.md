SIMS - Sistem Informasi Manajemen Sekolah

Proyek: SIMS SMA NEGERI 1

Struktur awal: monorepo sederhana berisi `backend` (API) dan `frontend` (React + Vite).

Tujuan: membangun sistem modern, responsif, aman, dan mudah dikembangkan.

Quick start:

1. Backend

```bash
cd backend
npm install
npx prisma generate
npx prisma migrate dev --name init
node prisma/seed.js # or: ts-node prisma/seed.ts
npm run dev
```

2. Frontend

```bash
cd frontend
npm install
npm run dev
```

Catatan: sesuaikan `JWT_SECRET` di `backend/.env` sebelum deploy.