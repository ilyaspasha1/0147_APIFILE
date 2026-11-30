# 0147_APIFILE — Comic & Author REST API

REST API built with Node.js, Express, PostgreSQL, Sequelize, bcrypt password hashing, JWT authentication, and Multer image uploads (Praktikum 9 — Web Service Security).

---

## Tech Stack

- **Backend:** Node.js, Express.js
- **Database & ORM:** PostgreSQL 18, Sequelize, Sequelize CLI (`pg`, `pg-hstore`)
- **Security & Auth:** `bcrypt`, `jsonwebtoken`, `dotenv`
- **File Upload:** `multer` (`.jpg`, `.jpeg`, `.png`, max 2 MB)
- **Dev & Testing:** `nodemon`, Postman

---

## Quick Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Create database in PostgreSQL:**
   ```sql
   CREATE DATABASE apifile_db;
   ```

3. **Create `.env` in project root:**
   ```env
   DB_USER=postgres
   DB_PASS=your_password
   DB_DATABASE=apifile_db
   DB_HOST=127.0.0.1
   DB_PORT=5432
   DB_DIALECT=postgres
   JWT_SECRET=your_jwt_secret
   JWT_EXPIRES=1d
   PORT=3000
   ```

4. **Start server:**
   ```bash
   npm start
   ```
   Runs at `http://127.0.0.1:3000` and syncs `penulis`, `genre`, `komik`, and `komik_genre` automatically.

---

## API Endpoints

Protected routes require header: `Authorization: Bearer <token>`

| Group | Method | Endpoint | Auth | Notes |
| :--- | :--- | :--- | :---: | :--- |
| Auth | `POST` | `/api/register` | Public | Register `Penulis` (bcrypt hash) |
| Auth | `POST` | `/api/login` | Public | Login & return JWT token |
| Penulis | `GET` | `/api/penulis` | Bearer | List all `Penulis` |
| Penulis | `GET` | `/api/penulis/:id` | Bearer | Get `Penulis` by ID |
| Penulis | `PUT` | `/api/penulis/:id` | Bearer | Update `Penulis` |
| Penulis | `DELETE` | `/api/penulis/:id` | Bearer | Delete `Penulis` |
| Genre | `GET` | `/api/genre` | Bearer | List all `Genre` |
| Genre | `GET` | `/api/genre/:id` | Bearer | Get `Genre` by ID |
| Genre | `POST` | `/api/genre` | Bearer | Create `Genre` |
| Genre | `PUT` | `/api/genre/:id` | Bearer | Update `Genre` |
| Genre | `DELETE` | `/api/genre/:id` | Bearer | Delete `Genre` |
| Komik | `GET` | `/api/komik` | Bearer | List all `Komik` |
| Komik | `GET` | `/api/komik/:id` | Bearer | Get `Komik` by ID |
| Komik | `POST` | `/api/komik` | Bearer | Create `Komik` + upload `gambar` |
| Komik | `PUT` | `/api/komik/:id` | Bearer | Update `Komik` + optional `gambar` |
| Komik | `DELETE` | `/api/komik/:id` | Bearer | Delete `Komik` & image file |

---

## Request Examples

- **Register (`POST /api/register`):**
  ```json
  { "nama": "Masashi Kishimoto", "email": "kishimoto@gmail.com", "password": "12345" }
  ```
- **Login (`POST /api/login`):**
  ```json
  { "email": "kishimoto@gmail.com", "password": "12345" }
  ```
- **Genre (`POST /api/genre` / `PUT /api/genre/:id`):**
  ```json
  { "nama": "Action", "deskripsi": "Komik bertema aksi dan pertarungan." }
  ```
- **Komik with File Upload (`POST /api/komik` — `form-data`):**
  - `judul`, `sinopsis`, `tahun_terbit`, `penulis_id`, `genre_ids` (e.g. `[3]`) as **Text**
  - `gambar` as **File** (`.jpg`, `.jpeg`, `.png`, max 2 MB) → served at `/uploads/<filename>`

---

## Postman Testing Results

### 1. Register (`POST /api/register`)
![Register](screenshots/01-register.jpg)

### 2. Login (`POST /api/login`)
![Login](screenshots/02-login.jpg)

### 3. Create Genre (`POST /api/genre`)
![Create Genre](screenshots/03-post-genre.jpg)

### 4. Get Genre by ID (`GET /api/genre/3`)
![Get Genre by ID](screenshots/04-get-genre-by-id.jpg)

### 5. Update Genre (`PUT /api/genre/3`)
![Update Genre](screenshots/05-put-genre.jpg)

### 6. Create Komik with File Upload (`POST /api/komik`)
![Create Komik](screenshots/06-post-komik-upload.jpg)

### 7. Get Komik by ID (`GET /api/komik/2`)
![Get Komik by ID](screenshots/07-get-komik-by-id.jpg)

### 8. Update Komik (`PUT /api/komik/2`)
![Update Komik](screenshots/08-put-komik.jpg)

### 9. Delete Komik (`DELETE /api/komik/2`)
![Delete Komik](screenshots/09-delete-komik.png)

### 10. Delete Genre (`DELETE /api/genre/3`)
![Delete Genre](screenshots/10-delete-genre.png)
