# CampusSphere: College Discovery Platform MVP

CampusSphere is a modern, high-fidelity college search and discovery portal built using a **monorepo-style split** with a standalone Express + TypeScript API backend and a Next.js (App Router) + TypeScript + Tailwind CSS frontend. 

The application implements a robust **Service-Oriented Architecture** (SOA) with a clean separation of concerns, managing data through the **Prisma ORM** connected to a PostgreSQL database.

---

## 🏗️ Architecture & Separations of Concerns

The project splits the client and server concerns into two primary root folders:

### 1. Backend (`/backend`)
Follows the **Controller-Service** pattern to separate network handling, business logic, and database operations.
* **`prisma/schema.prisma`**: Database models (`User`, `College`, `SavedCollege`) configured with PostgreSQL.
* **`src/services/`**: Pure database queries and business calculations (e.g. hashing passwords with `bcryptjs`, signing `jsonwebtoken` claims).
* **`src/controllers/`**: Maps request payloads and response codes (e.g. validating input lengths, handling HTTP status codes).
* **`src/middlewares/`**: Secures private endpoints through JWT signature verification.
* **`src/routes/`**: Strictly maps URL path segments to controller handlers.

### 2. Frontend (`/frontend`)
Uses Next.js App Router for modern, server/client layout routing and responsive designs.
* **`src/app/`**: Nested page structure (Landing Page, Auth layouts, College details catalog page).
* **`src/components/`**: Reusable UI elements (custom `Navbar` listening to reactive local storage events, hoverable `CollegeCard` with glassmorphic cards, custom absolute positioned `SearchBar`).
* **`src/lib/api.ts`**: Global Axios instance with request and response interceptors to handle auth header injection.

---

## 🌟 Key Features

1. **Advanced College Directory & Search**:
   - Keyword search matching name, location, and courses.
   - Dynamic sidebar filters for location options, annual tuition fee limits, and ratings.
   - Server-side pagination.
2. **Dynamic Detail Pages & Spec Tabs**:
   - URL-bound page mapping (`/colleges/[id]`).
   - Tab selectors: **Overview** (basic descriptions), **Courses** (list of academic programs), and **Placement Stats** (compact packages counter and top hiring recruiters badges).
3. **Secure Auth & Bookmark Integration**:
   - Account registration (secure password hashing) and login (signs token valid for 24h).
   - "Bookmark College" trigger that dynamically updates save status in your database and syncs instantly in the UI.

---

## 🚀 Getting Started

### 📋 Prerequisites
* **Node.js** (v18.0.0 or higher recommended)
* **npm** or similar package manager
* A running **PostgreSQL** database instance (e.g., via Neon, Supabase, or Local PG)

---

### 💻 Backend Setup & Run

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `backend/` folder and insert your credentials:
   ```env
   PORT=5000
   JWT_SECRET=your_jwt_signing_secret_key
   DATABASE_URL="postgresql://<username>:<password>@<host>:<port>/<dbname>?sslmode=require"
   ```
4. Push database tables and run seeding script:
   ```bash
   # Generate database clients
   npm run db:generate

   # Apply schemas
   npx prisma migrate dev --name init

   # Seed initial mock colleges (IIT Bombay, IIT Madras, BITS Pilani, etc.)
   npm run db:seed
   ```
5. Start backend development server:
   ```bash
   npm run dev
   ```
   *The API will be available at: http://localhost:5000. You can test status via http://localhost:5000/health.*

---

### 🎨 Frontend Setup & Run

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env.local` file in the `frontend/` folder:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:5000/api
   ```
4. Start the frontend development server:
   ```bash
   npm run dev
   ```
   *Open http://localhost:3000 in your browser to view the application.*

---

## 🛠️ Technology Stack Used

* **Frontend:** Next.js (v16), React, TypeScript, Tailwind CSS, Lucide React (Icons), Axios (API client).
* **Backend:** Node.js, Express, TypeScript, Bcryptjs (Password Hashing), Jsonwebtoken (Authentication).
* **Database:** PostgreSQL.
* **ORM:** Prisma Client.
