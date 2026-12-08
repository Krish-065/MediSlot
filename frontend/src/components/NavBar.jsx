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
    <nav className="bg-white border-b border-slate-200 px-6 py-3 flex items-center justify-between">
      <Link to={token ? "/my-appointments" : "/"} className="flex items-center gap-2">
        <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-blue-600 text-white font-bold text-lg">
          M
        </span>
        <span className="text-xl font-bold text-slate-800 tracking-tight">MediSlot</span>
      </Link>

      <div className="flex items-center gap-6 text-sm font-medium text-slate-600">
        {!token ? (
          <Link to="/" className="hover:text-blue-600 transition-colors">
            Login
          </Link>
        ) : (
          <>
            <Link to="/book" className="hover:text-blue-600 transition-colors">
              Book Appointment
            </Link>
            <Link to="/my-appointments" className="hover:text-blue-600 transition-colors">
              My Appointments
            </Link>
            {role === "doctor" && (
              <Link to="/doctor" className="hover:text-blue-600 transition-colors">
                Doctor Panel
              </Link>
            )}
            <span className="text-slate-400">|</span>
            <span className="text-slate-700">{user?.name}</span>
            <button
              onClick={handleLogout}
              className="px-3 py-1.5 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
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

