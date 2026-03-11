import { useEffect, useState } from "react";
import { FaArrowRight, FaEnvelope, FaLock, FaShieldAlt } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { useToast } from "../components/ToastProvider";
import { useAuth } from "../context/AuthContext";

const getHomeRouteByRole = (role) => {
  if (role === "admin") return "/admin-dashboard";
  return "/employee-dashboard";
};
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Login = () => {
  const { login, isAuthenticated, user } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);

    try {
      const normalizedEmail = email.trim().toLowerCase();

      if (!normalizedEmail || password.trim().length === 0) {
        throw new Error("Email and password are required");
      }

      if (!EMAIL_PATTERN.test(normalizedEmail)) {
        throw new Error("Please enter a valid email address");
      }

      const response = await login({ email: normalizedEmail, password });
      if (!response?.token || !response?.user?.role) {
        throw new Error("Unexpected login response");
      }

      showToast("Login successful", "success");
      navigate(getHomeRouteByRole(response?.user?.role));
    } catch (error) {
      const message = error.response?.data?.message || error.message || "Login failed";
      showToast(message, "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated && user?.role) {
      navigate(getHomeRouteByRole(user.role));
    }
  }, [isAuthenticated, user, navigate]);

  return (
    <div className="relative grid min-h-screen overflow-hidden lg:grid-cols-[1.25fr_1fr]">
      <div className="absolute -left-20 top-16 h-72 w-72 rounded-full bg-teal-200/40 blur-3xl" />
      <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-emerald-200/40 blur-3xl" />

      <section className="relative hidden border-r border-white/15 bg-gradient-to-br from-teal-800 via-teal-700 to-emerald-700 p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-teal-100">
            <FaShieldAlt /> Secure Admin Panel
          </div>

          <h1 className="mt-8 max-w-xl text-5xl font-black leading-tight">
            Employee Management Dashboard
          </h1>
          <p className="mt-4 max-w-lg text-base text-teal-100">
            Control workforce operations with a streamlined admin interface for employees, departments,
            leave approvals, and salary records.
          </p>
        </div>

        <div className="rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur">
          <p className="text-sm text-teal-100">Trusted by HR and operations teams for daily workflows.</p>
        </div>
      </section>

      <section className="relative flex items-center justify-center px-5 py-8 sm:px-8">
        <div className="w-full max-w-md rounded-3xl border border-white/60 bg-white/90 p-8 shadow-2xl shadow-slate-900/10 backdrop-blur">
          <h2 className="text-3xl font-black text-slate-800">Welcome</h2>
          <p className="mt-2 text-sm text-slate-500">Login to continue.</p>

          <form className="mt-7 space-y-4" onSubmit={handleSubmit}>
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-slate-700">Email</span>
              <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-3 focus-within:border-teal-400 focus-within:bg-white">
                <FaEnvelope className="text-slate-400" />
                <input
                  className="w-full border-none bg-transparent text-slate-700 outline-none placeholder:text-slate-400"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="admin@example.com"
                  required
                />
              </div>
            </label>

            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-slate-700">Password</span>
              <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-3 focus-within:border-teal-400 focus-within:bg-white">
                <FaLock className="text-slate-400" />
                <input
                  className="w-full border-none bg-transparent text-slate-700 outline-none placeholder:text-slate-400"
                  type="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Enter password"
                  required
                />
              </div>
            </label>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-teal-600 to-emerald-600 py-3 font-semibold text-white shadow-lg shadow-teal-500/25 transition hover:from-teal-700 hover:to-emerald-700 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? "Logging in..." : "Login"}
              {!loading && <FaArrowRight className="text-xs" />}
            </button>
          </form>

          <p className="mt-5 text-center text-sm text-slate-600">
            Don&apos;t have an account?{" "}
            <Link to="/register" className="font-semibold text-teal-700 hover:text-teal-800">
              Register
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
};

export default Login;
