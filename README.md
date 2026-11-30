# 0147_APIFILE — Comic & Author REST API (Authentication, JWT & File Upload)

RESTful API service built with **Node.js**, **Express.js**, **PostgreSQL**, **Sequelize ORM**, **bcrypt**, **JSON Web Token (JWT)**, and **Multer** for the Web Service Security (*Pengembangan Web Service*) Praktikum 9 assignment.

---

## Project Description

This service manages authors (**Penulis**), comic genres (**Genre**), and comics (**Komik**) with relational mappings (`Penulis` 1-to-N `Komik`, `Komik` N-to-M `Genre` via `komik_genre`). It implements:

- Secure password hashing using **bcrypt** during registration and password updates.
- Stateless authentication using **JWT** (`Bearer <token>`) to protect all resource endpoints.
- Image cover upload using **Multer** (`.jpg`, `.jpeg`, `.png`, max `2 MB`) served statically from `/uploads`.
- Full CRUD and `getById` operations with input validation and structured JSON error responses.

---

## Technology Stack

- **Runtime:** Node.js
- **Framework:** Express.js v5
- **Database:** PostgreSQL 18
- **ORM & CLI:** Sequelize & Sequelize CLI (`pg`, `pg-hstore`)
- **Authentication & Security:** `bcrypt`, `jsonwebtoken`, `dotenv`
- **File Upload:** `multer`
- **Dev Tooling & Testing:** `nodemon`, Postman

---

## Folder Structure

```text
0147_APIFILE/
├── config/
│   ├── config.js
│   └── db.js
├── controllers/
│   ├── genreController.js
│   ├── komikController.js
│   └── penulisController.js
├── middleware/
│   ├── authMiddleware.js
│   └── uploadMiddleware.js
├── migrations/
├── models/
│   ├── genre.js
│   ├── index.js
│   ├── komik.js
│   └── penulis.js
├── routes/
│   └── api.js
├── uploads/
├── .env              (not committed)
├── .gitignore
├── .sequelizerc
├── index.js
├── package.json
└── README.md
```

---

## Installation Instructions

1. **Clone the repository:**
   ```bash
   git clone https://github.com/ilyaspasha1/0147_APIFILE.git
   cd 0147_APIFILE
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create `.env` in the project root** (see the database configuration section below).

4. **Start the development server:**
   ```bash
   npm start
   ```
   The server runs by default at `http://localhost:3000`.

---

## Database Configuration

1. Make sure PostgreSQL is running and create the database:
   ```sql
   CREATE DATABASE apifile_db;
   ```

2. Configure your `.env` file with your local credentials:
   ```env
   DB_USER=postgres
   DB_PASS=your_postgres_password
   DB_DATABASE=apifile_db
   DB_HOST=127.0.0.1
   DB_PORT=5432
   DB_DIALECT=postgres

   JWT_SECRET=your_super_secret_key
   JWT_EXPIRES=1d
   PORT=3000
   ```

3. When the server starts (`npm start`), [`config/db.js`](config/db.js) authenticates the PostgreSQL connection and runs `sequelize.sync({ alter: true })` to create/update the `penulis`, `genre`, `komik`, and `komik_genre` tables automatically.

---

## API Endpoint Documentation

All protected routes require an HTTP header:
```text
Authorization: Bearer <your_jwt_token>
```

| Module | Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :---: | :--- |
| Auth | `POST` | `/api/register` | Public | Register a new Penulis (bcrypt hashed password) |
| Auth | `POST` | `/api/login` | Public | Authenticate Penulis and return JWT token |
| Penulis | `GET` | `/api/penulis` | Bearer | Get all Penulis (password excluded) |
| Penulis | `GET` | `/api/penulis/:id` | Bearer | Get Penulis by ID with their Komik |
| Penulis | `PUT` | `/api/penulis/:id` | Bearer | Update Penulis by ID |
| Penulis | `DELETE` | `/api/penulis/:id` | Bearer | Delete Penulis by ID (blocked if linked to Komik) |
| Genre | `GET` | `/api/genre` | Bearer | Get all Genres |
| Genre | `GET` | `/api/genre/:id` | Bearer | Get Genre by ID with linked Komik |
| Genre | `POST` | `/api/genre` | Bearer | Create a new Genre |
| Genre | `PUT` | `/api/genre/:id` | Bearer | Update Genre by ID |
| Genre | `DELETE` | `/api/genre/:id` | Bearer | Delete Genre by ID (blocked if linked to Komik) |
| Komik | `GET` | `/api/komik` | Bearer | Get all Komik with Penulis & Genre |
| Komik | `GET` | `/api/komik/:id` | Bearer | Get Komik by ID with Penulis & Genre |
| Komik | `POST` | `/api/komik` | Bearer | Create Komik with optional cover upload (`gambar`) |
| Komik | `PUT` | `/api/komik/:id` | Bearer | Update Komik by ID (supports replacing `gambar`) |
| Komik | `DELETE` | `/api/komik/:id` | Bearer | Delete Komik by ID and remove uploaded file |

---

## Request & Response Examples

### 1. Register (`POST /api/register`)

**Request (`application/json`):**
```json
{
  "nama": "Masashi Kishimoto",
  "email": "kishimoto@example.com",
  "password": "password123"
}
```

**Response (`201 Created`):**
```json
{
  "message": "Registrasi berhasil.",
  "data": {
    "id": 1,
    "nama": "Masashi Kishimoto",
    "email": "kishimoto@example.com"
  }
}
```

### 2. Login (`POST /api/login`)

**Request (`application/json`):**
```json
{
  "email": "kishimoto@example.com",
  "password": "password123"
}
```

**Response (`200 OK`):**
```json
{
  "message": "Login berhasil.",
  "token": "<jwt_token>"
}
```

---

### 3. Genre CRUD & Get By ID

- **Create Genre (`POST /api/genre`):**
  ```json
  {
    "nama": "Action",
    "deskripsi": "Komik bertema aksi dan pertarungan."
  }
  ```
- **Get All Genres (`GET /api/genre`)** → `200 OK` array of genres.
- **Get Genre by ID (`GET /api/genre/1`)** → `200 OK` genre object with related `komik`.
- **Update Genre (`PUT /api/genre/1`):**
  ```json
  {
    "nama": "Action",
    "deskripsi": "Pertarungan dan petualangan seru."
  }
  ```
- **Delete Genre (`DELETE /api/genre/1`)** → `200 OK` (`400 Bad Request` if still used by a Komik).

---

### 4. Penulis CRUD & Get By ID

- **Get All Penulis (`GET /api/penulis`)** → `200 OK` (never returns `password`).
- **Get Penulis by ID (`GET /api/penulis/1`)** → `200 OK` author details with their `komik`.
- **Update Penulis (`PUT /api/penulis/1`):**
  ```json
  {
    "nama": "Masashi Kishimoto",
    "email": "kishimoto@example.com"
  }
  ```
- **Delete Penulis (`DELETE /api/penulis/1`)** → `200 OK` (`400 Bad Request` if still linked to a Komik).

---

### 5. Komik CRUD, Get By ID & File Upload (`POST /api/komik`, `PUT /api/komik/:id`)

Use **Body → `form-data`** in Postman with header `Authorization: Bearer <token>`:

| Key | Type | Example Value |
| :--- | :--- | :--- |
| `judul` | Text | `Naruto` |
| `sinopsis` | Text | `Cerita tentang ninja yang bercita-cita menjadi Hokage.` |
| `tahun_terbit` | Text | `1999` |
| `penulis_id` | Text | `1` |
| `genre_ids` | Text | `[1, 2]` (or `1,2`) |
| `gambar` | File | Select a `.jpg`, `.jpeg`, or `.png` image (max 2 MB) |

**Response (`201 Created`):**
```json
{
  "message": "Komik berhasil ditambahkan.",
  "data": {
    "id": 1,
    "judul": "Naruto",
    "sinopsis": "Cerita tentang ninja yang bercita-cita menjadi Hokage.",
    "tahun_terbit": 1999,
    "gambar": "1796023739123-naruto.png",
    "penulis_id": 1,
    "penulis": {
      "id": 1,
      "nama": "Masashi Kishimoto",
      "email": "kishimoto@example.com"
    },
    "genre": [
      {
        "id": 1,
        "nama": "Action",
        "deskripsi": "Komik bertema aksi dan pertarungan."
      }
    ]
  }
}
```

Uploaded images can be viewed directly at `http://localhost:3000/uploads/<filename>`.

- **Get All Komik:** `GET /api/komik`
- **Get Komik by ID:** `GET /api/komik/1`
- **Update Komik:** `PUT /api/komik/1` (`form-data` or JSON)
- **Delete Komik:** `DELETE /api/komik/1`

---

## Postman Testing Screenshots

> Place your captured Postman screenshots in a `screenshots/` folder (or upload them in GitHub) and link them below before final LMS submission:

1. **Register (`POST /api/register`)**
   <!-- ![Register Result](screenshots/01-register.png) -->
2. **Login (`POST /api/login`)**
   <!-- ![Login Result](screenshots/02-login.png) -->
3. **Create Genre (`POST /api/genre`)**
   <!-- ![Create Genre](screenshots/03-create-genre.png) -->
4. **Get All Genres & Get Genre by ID (`GET /api/genre`, `GET /api/genre/:id`)**
   <!-- ![Get Genre](screenshots/04-get-genre.png) -->
5. **Update & Delete Genre (`PUT /api/genre/:id`, `DELETE /api/genre/:id`)**
   <!-- ![Update Delete Genre](screenshots/05-update-delete-genre.png) -->
6. **Create Komik with File Upload (`POST /api/komik`)**
   <!-- ![Create Komik](screenshots/06-create-komik-upload.png) -->
7. **Get All Komik & Get Komik by ID (`GET /api/komik`, `GET /api/komik/:id`)**
   <!-- ![Get Komik](screenshots/07-get-komik.png) -->
8. **Update & Delete Komik (`PUT /api/komik/:id`, `DELETE /api/komik/:id`)**
   <!-- ![Update Delete Komik](screenshots/08-update-delete-komik.png) -->
9. **Penulis CRUD & Get by ID (`GET /api/penulis`, `GET /api/penulis/:id`, `PUT`, `DELETE`)**
   <!-- ![Penulis CRUD](screenshots/09-penulis-crud.png) -->
