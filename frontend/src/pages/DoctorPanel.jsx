import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const DoctorPanel = () => {
  const { role } = useAuth();

  if (role !== "doctor") {
    return <Navigate to="/my-appointments" replace />;
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm">
        <span className="inline-block px-3 py-1 rounded-full bg-teal-50 text-teal-700 text-xs font-bold mb-3">
          Doctor Workspace
        </span>
        <h1 className="text-3xl font-extrabold text-slate-900 mb-2">Doctor Panel</h1>
        <p className="text-base text-slate-600">
          Appointment status updates and clinic queue management will appear here.
        </p>
      </div>
    </div>
  );
};

export default DoctorPanel;
