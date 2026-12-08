import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import AppointmentCard from "../components/AppointmentCard";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const MyAppointmentsPage = () => {
  const { token, logout } = useAuth();
  const navigate = useNavigate();

  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");

  useEffect(() => {
    const fetchAppointments = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await axios.get(`${API_URL}/api/v1/appointments/my`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setAppointments(res.data.appointments || []);
      } catch (err) {
        if (err.response?.status === 401) {
          logout();
          navigate("/");
          return;
        }
        setError("Unable to load your appointments. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchAppointments();
  }, [token, logout, navigate]);

  const handleCancel = async (appointmentNo) => {
    const target = appointments.find((a) => a.appointmentNo === appointmentNo);
    if (!target) return;

    try {
      const res = await axios.patch(
        `${API_URL}/api/v1/appointments/${target._id}/cancel`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      const updated = res.data.appointment;
      setAppointments((prev) =>
        prev.map((item) => (item._id === updated._id ? updated : item))
      );
    } catch (err) {
      if (err.response?.status === 401) {
        logout();
        navigate("/");
        return;
      }
      setError(err.response?.data?.message || "Failed to cancel appointment.");
    }
  };

  const filteredAppointments = appointments.filter(
    (a) =>
      (statusFilter === "All" || a.status === statusFilter) &&
      (typeFilter === "All" || a.visitType === typeFilter)
  );

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <h1 className="text-2xl font-bold text-slate-800">My Appointments</h1>

        <div className="flex flex-wrap gap-3">
          <select
            aria-label="Filter by status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white"
          >
            <option value="All">All Statuses</option>
            <option value="booked">booked</option>
            <option value="checked-in">checked-in</option>
            <option value="in-consultation">in-consultation</option>
            <option value="completed">completed</option>
            <option value="cancelled">cancelled</option>
          </select>

          <select
            aria-label="Filter by visit type"
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white"
          >
            <option value="All">All Visit Types</option>
            <option value="in-person">in-person</option>
            <option value="video">video</option>
          </select>
        </div>
      </div>

      {loading && (
        <div className="py-12 text-center text-slate-500 text-sm">
          Loading your appointments…
        </div>
      )}

      {!loading && error && (
        <div className="p-4 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">
          {error}
        </div>
      )}

      {!loading && !error && filteredAppointments.length === 0 && (
        <div className="py-12 text-center text-slate-500 text-sm bg-white border border-slate-200 rounded-xl">
          No appointments found.
        </div>
      )}

      {!loading && !error && filteredAppointments.length > 0 && (
        <div className="space-y-4">
          {filteredAppointments.map((appt) => (
            <AppointmentCard
              key={appt._id}
              appointmentNo={appt.appointmentNo}
              doctorName={appt.doctorId?.name || "Doctor"}
              date={appt.date}
              timeSlot={appt.timeSlot}
              visitType={appt.visitType}
              status={appt.status}
              fee={appt.fee}
              onCancel={handleCancel}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default MyAppointmentsPage;
