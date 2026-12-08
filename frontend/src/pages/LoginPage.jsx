import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../context/AuthContext";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1800&q=80";

const CLINIC_FEATURES = [
  {
    title: "Instant Slot Booking",
    desc: "Reserve in-person or video consultations with verified specialists in seconds—no long reception queues.",
    badge: "Zero Wait",
  },
  {
    title: "Patient-First Hospitality",
    desc: "Warm clinic environment, transparent consultation fees, and automated SMS reminders before your visit.",
    badge: "24/7 Care",
  },
  {
    title: "Video & In-Clinic Visits",
    desc: "Choose between visiting our modern clinic or connecting from home with a 20% video consultation discount.",
    badge: "Flexible",
  },
];

const LoginPage = () => {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const { login, token, role } = useAuth();
  const navigate = useNavigate();

  if (token) {
    return <Navigate to={role === "doctor" ? "/doctor" : "/my-appointments"} replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setSubmitting(true);

    try {
      if (isRegister) {
        await axios.post(`${API_URL}/api/v1/auth/register`, {
          name,
          email,
          password,
          phone,
        });
        setMessage("Registration successful! Please sign in below.");
        setIsRegister(false);
      } else {
        const res = await axios.post(`${API_URL}/api/v1/auth/login`, {
          email,
          password,
        });
        const { user, token } = res.data;
        login(user, token);
        navigate(user.role === "doctor" ? "/doctor" : "/my-appointments");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Authentication failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hospital Hero Landing Section */}
      <section
        className="relative bg-slate-900 text-white overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(15, 23, 42, 0.92), rgba(13, 148, 136, 0.72)), url(${HERO_IMAGE})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="max-w-6xl mx-auto px-6 py-20 lg:py-24 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-block px-3.5 py-1.5 rounded-full bg-teal-500/20 border border-teal-300/30 text-teal-200 text-xs font-bold uppercase tracking-widest">
              Welcome to MediSlot Clinic
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              Compassionate Care,{" "}
              <span className="text-teal-300">Effortless Scheduling</span>
            </h1>
            <p className="text-lg text-slate-200 leading-relaxed max-w-2xl">
              Experience modern healthcare hospitality. Book your clinic or video
              appointment with top specialists, view transparent fees upfront, and
              manage every visit from one calm, reliable portal.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href="#auth-section"
                className="px-7 py-3.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-base shadow-lg transition-all"
              >
                Get Started
              </a>
              <a
                href="#hospitality"
                className="px-7 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-base border border-white/25 transition-all"
              >
                Explore Our Care
              </a>
            </div>
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/15 max-w-lg">
              <div>
                <p className="text-2xl font-extrabold text-teal-300">15+ min</p>
                <p className="text-xs text-slate-300">Dedicated Consults</p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-teal-300">20% Off</p>
                <p className="text-xs text-slate-300">Video Visits</p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-teal-300">100%</p>
                <p className="text-xs text-slate-300">Transparent Fees</p>
              </div>
            </div>
          </div>

          {/* Auth Card */}
          <div
            id="auth-section"
            className="lg:col-span-5 bg-white text-slate-900 rounded-2xl p-8 shadow-2xl border border-slate-100"
          >
            <h2 className="text-2xl font-extrabold text-slate-900 mb-1">
              {isRegister ? "Create Patient Account" : "Sign in to MediSlot"}
            </h2>
            <p className="text-sm text-slate-500 mb-6">
              {isRegister
                ? "Register to book clinic or video appointments."
                : "Access your appointments and book consultations."}
            </p>

            {error && (
              <div className="mb-4 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-medium">
                {error}
              </div>
            )}
            {message && (
              <div className="mb-4 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-medium">
                {message}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {isRegister && (
                <>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-2.5 border border-slate-300 rounded-xl text-base focus:outline-none focus:ring-2 focus:ring-teal-500"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                      Phone (10 digits)
                    </label>
                    <input
                      type="tel"
                      required
                      pattern="\d{10}"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-4 py-2.5 border border-slate-300 rounded-xl text-base focus:outline-none focus:ring-2 focus:ring-teal-500"
                      placeholder="9876543210"
                    />
                  </div>
                </>
              )}

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-xl text-base focus:outline-none focus:ring-2 focus:ring-teal-500"
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  Password
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-xl text-base focus:outline-none focus:ring-2 focus:ring-teal-500"
                  placeholder="••••••••"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-base cursor-pointer disabled:opacity-60 shadow-sm transition-colors"
              >
                {submitting
                  ? "Please wait..."
                  : isRegister
                  ? "Create Account"
                  : "Sign In"}
              </button>
            </form>

            <div className="mt-5 text-center text-sm text-slate-600">
              {isRegister ? "Already have an account?" : "New to MediSlot?"}{" "}
              <button
                type="button"
                onClick={() => {
                  setIsRegister(!isRegister);
                  setError("");
                  setMessage("");
                }}
                className="text-teal-700 font-bold hover:underline cursor-pointer"
              >
                {isRegister ? "Sign in" : "Create an account"}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Hospitality & Project Details Section */}
      <section id="hospitality" className="max-w-6xl mx-auto px-6 py-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl font-extrabold text-slate-900 mb-3">
            Designed for Calm, Modern Healthcare
          </h2>
          <p className="text-base text-slate-600">
            MediSlot connects patients and doctors with real-time slot
            availability, instant booking confirmations, and clear visit
            tracking.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {CLINIC_FEATURES.map((feat) => (
            <div
              key={feat.title}
              className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs hover:shadow-md transition-shadow"
            >
              <span className="inline-block px-3 py-1 rounded-full bg-teal-50 text-teal-700 text-xs font-bold mb-4">
                {feat.badge}
              </span>
              <h3 className="text-xl font-bold text-slate-900 mb-2">
                {feat.title}
              </h3>
              <p className="text-base text-slate-600 leading-relaxed">
                {feat.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default LoginPage;
