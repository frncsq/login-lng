# Complete Full-Stack Login System

This project contains a fully working React + Express + PostgreSQL login system.

## Setup Instructions

### 1. Database Setup (PostgreSQL)
Ensure you have PostgreSQL installed and running. Create a database named `loginlng` and use pgAdmin or any SQL client to run:

```sql
CREATE DATABASE loginlng;

CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  username VARCHAR(100),
  email VARCHAR(150) UNIQUE,
  password VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 2. Backend Config
Check `server/.env` and update your PostgreSQL credentials:
- `DB_USER`
- `DB_PASSWORD`
- `DB_HOST` (usually localhost)
- `DB_PORT` (usually 5432)

### 3. Run the Backend
```bash
cd server
npm start
```

### 4. Run the Frontend
```bash
cd client
npm run dev
```

The frontend will run on `http://localhost:3000`.
