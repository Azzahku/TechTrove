# React E-commerce — Paket Komplit (Starter)

Repositori ini adalah paket komplit (starter) e-commerce sederhana:
- Frontend: React (Create React App) — dalam folder `frontend`
- Backend: Node.js + Express + SQLite (file-based) — dalam folder `backend`
- Docker: Dockerfiles untuk frontend & backend, plus docker-compose
- Fitur (starter):
  - Autentikasi JWT (register/login)
  - CRUD produk (admin)
  - Keranjang & checkout mock (frontend)
  - API endpoints untuk produk, auth, orders
  - Penyimpanan file SQLite (backend/db.sqlite)
  - Seed data awal
  - Contoh integrasi pembayaran (mock) — webhook simulation

## Cara pakai (lokal, tanpa Docker)
1. Pastikan Node.js & npm terpasang.
2. Backend:
   ```
   cd backend
   npm install
   npm run seed   # membuat database awal
   npm start
   ```
   Backend akan berjalan di `http://localhost:4000`.

3. Frontend:
   ```
   cd frontend
   npm install
   npm start
   ```
   Frontend akan berjalan di `http://localhost:3000`.

## Cara pakai (Docker)
1. Pastikan Docker dan docker-compose terpasang.
2. Jalankan:
   ```
   docker-compose up --build
   ```
3. Akses frontend di `http://localhost:3000` dan backend di `http://localhost:4000`.

## Catatan
- Ini adalah starter untuk tujuan pengembangan/prototyping. Untuk produksi:
  - Ganti SQLite dengan PostgreSQL atau MySQL
  - Tambahkan validasi input, rate limiting, sanitasi file upload
  - Integrasi pembayaran nyata (Stripe / Midtrans / Xendit)
  - Simpan file statis (gambar produk) di storage (S3 / Backblaze)
  - Tambahkan unit/integration tests dan CI/CD
