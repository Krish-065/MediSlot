# MediSlot — Clinic Appointment Booking System

> **Compassionate Care, Effortless Scheduling.**  
> MediSlot is a full-stack **MERN** healthcare appointment platform designed to simplify clinic and video consultation scheduling for both patients and doctors.

![MediSlot Landing Page](docs/medislot-preview.jpg)

---

## Tech Stack

- **Frontend:** React 19, Vite 6, React Router v7, Tailwind CSS v4, Axios
- **Backend:** Node.js, Express 5, JSON Web Tokens (`jsonwebtoken`), `bcrypt`
- **Database:** MongoDB Atlas, Mongoose 8
- **Performance & Async:** `node-cache`, Node.js `EventEmitter`

---

## Uses & Applications

- **Clinic & Hospital Reception:** Replaces manual appointment registers with real-time slot booking and clash prevention.
- **Telemedicine & Hybrid Care:** Supports both in-person clinic visits and discounted video consultations (20% off).
- **Patient Self-Service:** Patients can register, view upcoming and past appointments, filter by status or visit type, and cancel bookings.
- **Doctor Queue Management:** Doctors have a dedicated workspace to manage availability and progress appointments through clinical stages.

---

## Key Concepts Used

- **Role-Based JWT Authentication:** Stateless authentication with `bcrypt` password hashing and protected routes for `patient` and `doctor` roles.
- **Derived State & Component Architecture:** Presentational components (`AppointmentCard`) paired with live render-time fee calculation.
- **Code Splitting & Lazy Loading:** `React.lazy` and `Suspense` load the Doctor Panel on demand to keep the initial bundle fast.
- **In-Memory Caching:** `node-cache` with automatic cache invalidation when doctor availability changes.
- **Event-Driven Background Processing:** Custom `EventEmitter` triggers asynchronous SMS reminder logs without blocking API responses.
- **Schema Validation & Indexing:** Mongoose schemas with compound indexes and structured database error mapping.
