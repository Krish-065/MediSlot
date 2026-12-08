import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import AppointmentCard from "../components/AppointmentCard";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const APPOINTMENTS_HERO =
  "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1600&q=80";

const MyAppointmentsPage = () => {
  const { token, logout, user } = useAuth();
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
    <div className="min-h-[calc(100vh-68px)] bg-gradient-to-br from-slate-50 via-teal-50/40 to-blue-50/40">
      {/* Banner */}
      <div
        className="bg-slate-900 text-white"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(15, 23, 42, 0.9), rgba(13, 148, 136, 0.75)), url(${APPOINTMENTS_HERO})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="max-w-5xl mx-auto px-6 py-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-teal-500/20 border border-teal-300/30 text-teal-200 text-xs font-bold uppercase tracking-wider mb-2">
              Patient Portal
            </span>
            <h1 className="text-3xl font-extrabold tracking-tight">
              My Appointments
            </h1>
            <p className="text-slate-200 text-sm sm:text-base mt-1">
              Welcome back, {user?.name || "Patient"}. Track and manage your clinic & video visits.
            </p>
          </div>
          <Link
            to="/book"
            className="px-5 py-3 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-sm shadow-md transition-colors self-start sm:self-center"
          >
            + Book New Appointment
          </Link>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-6 py-8">
        {/* Filter Bar */}
        <div className="bg-white/90 backdrop-blur border border-slate-200 rounded-2xl p-4 mb-6 shadow-xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="text-sm font-semibold text-slate-600">
            Showing <span className="text-teal-700 font-bold">{filteredAppointments.length}</span> of{" "}
            <span className="text-slate-900 font-bold">{appointments.length}</span> appointments
          </div>

          <div className="flex flex-wrap gap-3">
            <select
              aria-label="Filter by status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2.5 border border-slate-300 rounded-xl text-sm font-semibold text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-teal-500"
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
              className="px-4 py-2.5 border border-slate-300 rounded-xl text-sm font-semibold text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-teal-500"
            >
              <option value="All">All Visit Types</option>
              <option value="in-person">in-person</option>
              <option value="video">video</option>
            </select>
          </div>
        </div>

        {loading && (
          <div className="py-16 text-center text-slate-500 text-base font-medium">
            Loading your appointments…
          </div>
        )}

        {!loading && error && (
          <div className="p-5 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-base font-medium">
            {error}
          </div>
        )}

        {!loading && !error && filteredAppointments.length === 0 && (
          <div className="py-16 px-6 text-center bg-white border border-slate-200 rounded-2xl shadow-xs">
            <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-teal-50 text-teal-600 flex items-center justify-center text-2xl font-bold">
              +
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-1">
              No appointments found.
            </h3>
            <p className="text-sm text-slate-500 mb-5">
              Ready to schedule a clinic or video consultation with our specialists?
            </p>
            <Link
              to="/book"
              className="inline-block px-6 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm transition-colors"
            >
              Book Your First Visit
            </Link>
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
    </div>
  );
};

export default MyAppointmentsPage;
