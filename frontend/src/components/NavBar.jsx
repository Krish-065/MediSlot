import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const NavBar = () => {
  const { token, role, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200 px-6 lg:px-10 py-3.5 flex items-center justify-between shadow-xs">
      <Link to={token ? "/my-appointments" : "/"} className="flex items-center gap-2.5">
        <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-teal-600 to-blue-700 text-white font-extrabold text-xl shadow-sm">
          +
        </span>
        <div className="leading-tight">
          <span className="text-xl font-extrabold text-slate-900 tracking-tight block">
            MediSlot
          </span>
          <span className="text-[11px] font-medium text-teal-700 uppercase tracking-wider block">
            Clinic & Care
          </span>
        </div>
      </Link>

      <div className="flex items-center gap-6 text-[15px] font-semibold text-slate-600">
        {!token ? (
          <a href="#auth-section" className="px-4 py-2 rounded-lg bg-teal-600 hover:bg-teal-700 text-white transition-colors shadow-xs">
            Get Started
          </a>
        ) : (
          <>
            <Link to="/book" className="hover:text-teal-700 transition-colors">
              Book Appointment
            </Link>
            <Link to="/my-appointments" className="hover:text-teal-700 transition-colors">
              My Appointments
            </Link>
            {role === "doctor" && (
              <Link to="/doctor" className="hover:text-teal-700 transition-colors">
                Doctor Panel
              </Link>
            )}
            <span className="hidden sm:inline text-slate-300">|</span>
            <span className="hidden sm:inline text-slate-800 font-semibold">
              {user?.name}
            </span>
            <button
              onClick={handleLogout}
              className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold cursor-pointer transition-colors"
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

export default NavBar;
