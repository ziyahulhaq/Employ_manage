import { useEffect, useState } from "react";
import { useToast } from "../components/ToastProvider";
import { fetchMySalaryHistory } from "../services/salaryService";
import { formatCurrency, getMonthName } from "../utils/formatters";

const EmployeeSalary = () => {
  const { showToast } = useToast();
  const [salaryHistory, setSalaryHistory] = useState([]);

  useEffect(() => {
    const loadSalary = async () => {
      try {
        const data = await fetchMySalaryHistory();
        setSalaryHistory(data);
      } catch (error) {
        showToast(error.response?.data?.message || "Failed to load salary history", "error");
      }
    };

    loadSalary();
  }, [showToast]);

  return (
    <section className="space-y-5">
      <div>
        <h1 className="text-2xl font-black tracking-tight text-slate-800 sm:text-3xl">My Salary</h1>
        <p className="mt-1 text-sm text-slate-500">Track your monthly salary records.</p>
      </div>

      <div className="rounded-2xl border border-white/70 bg-white/90 p-4 shadow-xl backdrop-blur">
        <h2 className="mb-3 text-lg font-bold text-slate-800">Salary History</h2>

        <div className="overflow-x-auto">
          <table className="min-w-[620px] text-left text-sm">
            <thead className="bg-slate-100 text-slate-700">
              <tr>
                <th className="px-3 py-2.5 font-semibold">Month</th>
                <th className="px-3 py-2.5 font-semibold">Year</th>
                <th className="px-3 py-2.5 font-semibold">Amount</th>
                <th className="px-3 py-2.5 font-semibold">Created At</th>
              </tr>
            </thead>
            <tbody>
              {salaryHistory.length === 0 ? (
                <tr>
                  <td colSpan="4" className="px-3 py-8 text-center text-slate-500">
                    No salary records found.
                  </td>
                </tr>
              ) : (
                salaryHistory.map((row) => (
                  <tr key={row._id} className="border-t border-slate-100">
                    <td className="px-3 py-2.5 text-slate-600">{getMonthName(row.month)}</td>
                    <td className="px-3 py-2.5 text-slate-600">{row.year}</td>
                    <td className="px-3 py-2.5 font-bold text-emerald-700">{formatCurrency(row.amount)}</td>
                    <td className="px-3 py-2.5 text-slate-600">
                      {new Date(row.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default EmployeeSalary;
