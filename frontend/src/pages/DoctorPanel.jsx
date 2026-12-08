import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const DoctorPanel = () => {
  const { role } = useAuth();

  if (role !== "doctor") {
    return <Navigate to="/my-appointments" replace />;
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-800 mb-2">Doctor Panel</h1>
        <p className="text-sm text-slate-600">
          Appointment status updates and clinic queue management will appear here.
        </p>
      </div>
    </div>
  );
};

export default DoctorPanel;
