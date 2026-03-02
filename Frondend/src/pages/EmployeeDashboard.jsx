import { useEffect, useMemo, useState } from "react";
import { FaCheckCircle, FaClock, FaMoneyBillWave, FaUmbrellaBeach } from "react-icons/fa";
import StatCard from "../components/StatCard";
import { useToast } from "../components/ToastProvider";
import { useAuth } from "../context/AuthContext";
import { fetchMyLeaves } from "../services/leaveService";
import { fetchMySalaryHistory } from "../services/salaryService";
import { formatCurrency } from "../utils/formatters";

const EmployeeDashboard = () => {
  const { user } = useAuth();
  const { showToast } = useToast();

  const [leaves, setLeaves] = useState([]);
  const [salaryHistory, setSalaryHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [leaveData, salaryData] = await Promise.all([fetchMyLeaves(), fetchMySalaryHistory()]);
        setLeaves(leaveData);
        setSalaryHistory(salaryData);
      } catch (error) {
        showToast(error.response?.data?.message || "Failed to load employee dashboard", "error");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [showToast]);

  const stats = useMemo(() => {
    const pending = leaves.filter((item) => item.status === "Pending").length;
    const approved = leaves.filter((item) => item.status === "Approved").length;
    const latestSalary = salaryHistory[0]?.amount || 0;

    return {
      totalLeaves: leaves.length,
      pendingLeaves: pending,
      approvedLeaves: approved,
      latestSalary,
    };
  }, [leaves, salaryHistory]);

  const cards = [
    {
      label: "Total Leave Requests",
      value: stats.totalLeaves,
      icon: FaUmbrellaBeach,
      colorClass: "bg-gradient-to-br from-sky-600 to-cyan-700",
    },
    {
      label: "Pending Leaves",
      value: stats.pendingLeaves,
      icon: FaClock,
      colorClass: "bg-gradient-to-br from-amber-500 to-orange-600",
    },
    {
      label: "Approved Leaves",
      value: stats.approvedLeaves,
      icon: FaCheckCircle,
      colorClass: "bg-gradient-to-br from-emerald-600 to-green-700",
    },
    {
      label: "Latest Salary",
      value: formatCurrency(stats.latestSalary),
      icon: FaMoneyBillWave,
      colorClass: "bg-gradient-to-br from-indigo-600 to-blue-700",
    },
  ];

  return (
    <section className="space-y-6">
      <div className="rounded-3xl border border-cyan-100 bg-gradient-to-r from-sky-700 via-cyan-700 to-teal-700 p-6 text-white shadow-xl shadow-cyan-700/20 md:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-100">Employee Overview</p>
        <h1 className="mt-2 text-3xl font-black md:text-4xl">Welcome, {user?.name || "Employee"}</h1>
        <p className="mt-2 max-w-2xl text-sm text-cyan-50/95 md:text-base">
          Track your leave requests and salary details from your personal dashboard.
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

export default EmployeeDashboard;
