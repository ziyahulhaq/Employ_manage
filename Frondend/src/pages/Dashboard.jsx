import { useEffect, useState } from "react";
import {
  FaBuilding,
  FaCheckCircle,
  FaClock,
  FaDollarSign,
  FaFileAlt,
  FaTimesCircle,
  FaUsers,
} from "react-icons/fa";
import StatCard from "../components/StatCard";
import { useToast } from "../components/ToastProvider";
import { fetchDashboardStats } from "../services/dashboardService";
import { formatCurrency } from "../utils/formatters";

const Dashboard = () => {
  const { showToast } = useToast();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalEmployees: 0,
    totalDepartments: 0,
    monthlySalaryTotal: 0,
    leaveApplied: 0,
    leaveApproved: 0,
    leavePending: 0,
    leaveRejected: 0,
  });

  useEffect(() => {
    const loadStats = async () => {
      try {
        const response = await fetchDashboardStats();
        setStats(response);
      } catch (error) {
        showToast(error.response?.data?.message || "Failed to load dashboard", "error");
      } finally {
        setLoading(false);
      }
    };

    loadStats();
  }, [showToast]);

  const cards = [
    {
      label: "Total Employees",
      value: stats.totalEmployees,
      icon: FaUsers,
      colorClass: "bg-gradient-to-br from-teal-600 to-teal-700",
    },
    {
      label: "Total Departments",
      value: stats.totalDepartments,
      icon: FaBuilding,
      colorClass: "bg-gradient-to-br from-emerald-600 to-emerald-700",
    },
    {
      label: "Monthly Salary",
      value: formatCurrency(stats.monthlySalaryTotal),
      icon: FaDollarSign,
      colorClass: "bg-gradient-to-br from-cyan-600 to-cyan-700",
    },
    {
      label: "Leave Applied",
      value: stats.leaveApplied,
      icon: FaFileAlt,
      colorClass: "bg-gradient-to-br from-indigo-600 to-indigo-700",
    },
    {
      label: "Leave Approved",
      value: stats.leaveApproved,
      icon: FaCheckCircle,
      colorClass: "bg-gradient-to-br from-green-600 to-green-700",
    },
    {
      label: "Leave Pending",
      value: stats.leavePending,
      icon: FaClock,
      colorClass: "bg-gradient-to-br from-amber-500 to-orange-500",
    },
    {
      label: "Leave Rejected",
      value: stats.leaveRejected,
      icon: FaTimesCircle,
      colorClass: "bg-gradient-to-br from-rose-600 to-pink-600",
    },
  ];

  return (
    <section className="space-y-6">
      <div className="relative overflow-hidden rounded-3xl border border-teal-100 bg-gradient-to-r from-teal-700 via-teal-600 to-emerald-600 p-6 text-white shadow-xl shadow-teal-700/20 md:p-8">
        <div className="absolute -right-16 -top-10 h-44 w-44 rounded-full bg-white/20 blur-2xl" />
        <div className="absolute bottom-0 right-24 h-28 w-28 rounded-full bg-emerald-300/30 blur-2xl" />

        <p className="relative text-xs font-semibold uppercase tracking-[0.18em] text-teal-100">Admin Overview</p>
        <h1 className="relative mt-2 text-3xl font-black md:text-4xl">Dashboard Analytics</h1>
        <p className="relative mt-2 max-w-2xl text-sm text-teal-50/95 md:text-base">
          Keep track of employee count, payroll totals, and leave status with a single consolidated view.
        </p>
      </div>

      {loading ? (
        <div className="rounded-2xl border border-white/70 bg-white/80 p-10 text-center text-slate-600 shadow">
          Loading dashboard...
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {cards.map((card) => (
            <StatCard key={card.label} {...card} />
          ))}
        </div>
      )}
    </section>
  );
};

export default Dashboard;
