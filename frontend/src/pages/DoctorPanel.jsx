import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const DOCTOR_HERO =
  "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=1600&q=80";

const DoctorPanel = () => {
  const { role, user } = useAuth();

  if (role !== "doctor") {
    return <Navigate to="/my-appointments" replace />;
  }

  return (
    <div className="min-h-[calc(100vh-68px)] bg-gradient-to-br from-slate-50 via-teal-50/40 to-blue-50/40">
      <div
        className="bg-slate-900 text-white"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(15, 23, 42, 0.9), rgba(13, 148, 136, 0.72)), url(${DOCTOR_HERO})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="max-w-5xl mx-auto px-6 py-10">
          <span className="inline-block px-3 py-1 rounded-full bg-teal-500/20 border border-teal-300/30 text-teal-200 text-xs font-bold uppercase tracking-wider mb-2">
            Doctor Workspace
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight">Doctor Panel</h1>
          <p className="text-slate-200 text-sm sm:text-base mt-1">
            Welcome, {user?.name || "Doctor"}. Manage your clinic queue and appointment statuses.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-8">
        <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm">
          <h2 className="text-xl font-bold text-slate-900 mb-2">
            Appointment Status Updates
          </h2>
          <p className="text-base text-slate-600">
            Appointment status transitions (booked → checked-in → in-consultation → completed) and availability controls will appear here.
          </p>
        </div>
      </div>
    </div>
  );
};

export default DoctorPanel;
