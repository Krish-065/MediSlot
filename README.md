# MediSlot — Clinic Appointment Booking System

MediSlot is a full-stack MERN clinic appointment booking system built with **MongoDB**, **Express.js**, **React (Vite)**, and **Node.js**.

---

## Project Structure

```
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

## Setup & Launch

### 1. Backend
```bash
cd backend
cp .env.example .env   # Configure MONGO_URI, JWT_SECRET, PORT
npm run seed           # Seeds 4 doctors (1 unavailable) + doctor@medislot.com
npm start
```

### 2. Frontend
```bash
cd frontend
cp .env.example .env   # VITE_API_URL=http://localhost:5000
npm run dev
```

---

## API Endpoints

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

### Richardson Maturity Model
This API reaches **Level 2** of the Richardson Maturity Model because it models domain resources using distinct URIs (`/api/v1/doctors`, `/api/v1/appointments`) and uses standard HTTP verbs (`GET`, `POST`, `PATCH`) paired with semantic HTTP status codes (`200`, `201`, `400`, `401`, `403`, `404`, `409`, `500`). It does not implement Level 3 HATEOAS hypermedia links in responses.

---

## Task 2: Lazy Loading & Bundle Performance

`DoctorPanel` is lazy-loaded using `React.lazy` + `Suspense` with fallback `"Loading doctor tools…"`.

| Build Mode | Main JS Bundle (`index-*.js`) | Separate `DoctorPanel` Chunk |
| :--- | :--- | :--- |
| Without `React.lazy` | `273.07 kB` (est. combined) | None |
| With `React.lazy` (`npm run build`) | `272.51 kB` (`89.64 kB` gzip) | `DoctorPanel-CPLioIVB.js` (`0.56 kB` / `0.36 kB` gzip) |

---

## Task 5: Caching & Scaling Analysis

### (b) `GET /api/v1/doctors` Cache Response Times (Postman)

| Run | Cache Status (`X-Cache`) | Response Time (ms) |
| :--- | :--- | :--- |
| 1 | `MISS` | _Record in Postman_ |
| 2 | `MISS` | _Record in Postman_ |
| 3 | `MISS` | _Record in Postman_ |
| **Average (MISS)** | — | — |
| 1 | `HIT` | _Record in Postman_ |
| 2 | `HIT` | _Record in Postman_ |
| 3 | `HIT` | _Record in Postman_ |
| **Average (HIT)** | — | — |

### (d) Scaling Analysis (3 Backend Instances Behind a Load Balancer)
With 3 stateless instances behind a load balancer, in-memory `node-cache` becomes inconsistent across instances (invalidating on one instance leaves stale data on the other two), so it should be replaced with a shared **Redis** cache. An in-process `EventEmitter` only notifies listeners in the same Node process and loses events on crash, so it should be replaced with a durable message broker like **RabbitMQ** or **BullMQ/Redis**. Finally, the `findOne` + `create` slot-clash check has a race condition across concurrent instances, which should be solved with a **MongoDB partial unique index** on `{ doctorId: 1, date: 1, timeSlot: 1 }` where `status: { $ne: 'cancelled' }`.
