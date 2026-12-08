# MediSlot — Clinic Appointment Booking & Healthcare Hospitality

> **Compassionate Care, Effortless Scheduling.**  
> MediSlot is a modern full-stack **MERN** clinic appointment booking platform designed to eliminate waiting-room friction. Patients can browse specialists, compare transparent in-person and video consultation fees in real time, and manage bookings from a calm, responsive portal—while doctors manage clinic availability and visit workflows securely.

---

## Why MediSlot?

- **Zero-Wait Scheduling:** Book in-person clinic visits or discounted video consultations (20% off) in seconds with instant slot-clash protection.
- **Transparent Pricing:** Live payable fee calculation before booking, enforced server-side for complete billing integrity.
- **High-Performance Architecture:** Lazy-loaded doctor tools on the frontend, in-memory `node-cache` on the backend, and non-blocking event-driven SMS reminders.
- **Enterprise-Grade Security:** Role-based JWT authentication (`patient` / `doctor`), bcrypt password hashing, and structured error handling.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 19, Vite 6, React Router v7, Tailwind CSS v4, Axios |
| **Backend** | Node.js, Express 5, JSON Web Tokens (`jsonwebtoken`), `bcrypt` |
| **Database** | MongoDB Atlas, Mongoose 8 (Schema validation & compound indexes) |
| **Performance & Async** | `node-cache` (60s TTL), Node.js `EventEmitter` |

---

## Project Structure

```text
MediSlot/
├── backend/
│   ├── config/mongodb.js
│   ├── controllers/
│   │   ├── appointmentController.js
│   │   ├── authController.js
│   │   └── doctorController.js
│   ├── events/appointmentEvents.js
│   ├── listeners/reminderListener.js
│   ├── middleware/
│   │   ├── authGuard.js
│   │   ├── authorize.js
│   │   ├── errorHandler.js
│   │   ├── requestLogger.js
│   │   └── validateAppointment.js
│   ├── models/
│   │   ├── Appointment.js
│   │   ├── Doctor.js
│   │   └── User.js
│   ├── routes/
│   │   ├── appointmentRoutes.js
│   │   ├── authRoutes.js
│   │   └── doctorRoutes.js
│   ├── seed.js
│   └── server.js
└── frontend/
    └── src/
        ├── components/
        │   ├── AppointmentCard.jsx
        │   ├── NavBar.jsx
        │   └── ProtectedRoute.jsx
        ├── context/AuthContext.jsx
        ├── pages/
        │   ├── BookAppointmentPage.jsx
        │   ├── DoctorPanel.jsx
        │   ├── LoginPage.jsx
        │   └── MyAppointmentsPage.jsx
        ├── App.jsx
        └── main.jsx
```

---

## Quick Start

### 1. Backend Setup
```bash
cd backend
# Create .env with PORT=5000, MONGO_URI=<your_mongodb_uri>, JWT_SECRET=<your_secret>
npm install
node seed.js    # Seeds 4 doctors (1 unavailable) + doctor@medislot.com / Doctor@123
npm start
```

### 2. Frontend Setup
```bash
cd frontend
# Create .env with VITE_API_URL=http://localhost:5000
npm install
npm run dev
```

---

## REST API & Richardson Maturity Model

| Method | Endpoint | Access | Purpose |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/v1/auth/register` | Public | Register a patient (`role` always `patient`) |
| `POST` | `/api/v1/auth/login` | Public | Verify password, issue JWT (`1h` expiry) |
| `GET` | `/api/v1/doctors` | Public | List doctors with fees (`node-cache` 60s TTL) |
| `PATCH` | `/api/v1/doctors/:id` | Doctor | Toggle `isAvailable` and invalidate cache |
| `POST` | `/api/v1/appointments` | Patient | Book an appointment (server-side fee & clash check) |
| `GET` | `/api/v1/appointments/my` | Patient | List logged-in patient's appointments |
| `PATCH` | `/api/v1/appointments/:id/cancel` | Owner | Cancel own `booked` appointment |
| `PATCH` | `/api/v1/appointments/:id/status` | Doctor | Move status forward (`booked → checked-in → in-consultation → completed`) |

**Richardson Maturity Model:** This API reaches **Level 2** because it models domain resources using distinct URIs (`/api/v1/doctors`, `/api/v1/appointments`) and uses standard HTTP verbs (`GET`, `POST`, `PATCH`) paired with semantic HTTP status codes (`200`, `201`, `400`, `401`, `403`, `404`, `409`, `500`). It does not implement Level 3 HATEOAS hypermedia links in responses.

---

## Performance & Architecture Evidence

### Lazy Loading (`React.lazy` + `Suspense`)
`DoctorPanel` is code-split and loaded on demand only when `/doctor` is visited:

| Build Mode | Main JS Bundle (`index-*.js`) | Separate `DoctorPanel` Chunk |
| :--- | :--- | :--- |
| Without `React.lazy` | `278.64 kB` (combined) | None |
| With `React.lazy` (`npm run build`) | `277.94 kB` (`91.31 kB` gzip) | `DoctorPanel-CEn7S9Tj.js` (`0.70 kB` / `0.43 kB` gzip) |

### In-Memory Caching (`GET /api/v1/doctors`)
| Run | Cache Status (`X-Cache`) | Response Time (ms) |
| :--- | :--- | :--- |
| 1 | `MISS` | _Record in Thunder Client_ |
| 2 | `HIT` | _Record in Thunder Client_ |
| 3 | `HIT` | _Record in Thunder Client_ |

### Scaling Analysis (3 Stateless Instances Behind a Load Balancer)
With 3 stateless instances behind a load balancer, in-memory `node-cache` becomes inconsistent across instances (invalidating on one instance leaves stale data on the other two), so it should be replaced with a shared **Redis** cache. An in-process `EventEmitter` only notifies listeners in the same Node process and loses events on crash, so it should be replaced with a durable message broker like **RabbitMQ** or **BullMQ/Redis**. Finally, the `findOne` + `create` slot-clash check has a race condition across concurrent instances, which should be solved with a **MongoDB partial unique index** on `{ doctorId: 1, date: 1, timeSlot: 1 }` where `status: { $ne: 'cancelled' }`.
