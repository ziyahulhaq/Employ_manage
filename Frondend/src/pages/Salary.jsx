import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useToast } from "../components/ToastProvider";
import { fetchEmployees } from "../services/employeeService";
import { addSalaryRecord, fetchSalaryHistory } from "../services/salaryService";
import { formatCurrency, getMonthName } from "../utils/formatters";

const currentYear = new Date().getFullYear();

const Salary = () => {
  const [searchParams] = useSearchParams();
  const { showToast } = useToast();

  const [employees, setEmployees] = useState([]);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    employeeId: searchParams.get("employeeId") || "",
    month: new Date().getMonth() + 1,
    year: currentYear,
    amount: "",
  });

  const loadHistory = async (employeeId) => {
    if (!employeeId) {
      setHistory([]);
      return;
    }

    try {
      const data = await fetchSalaryHistory(employeeId);
      setHistory(data);
    } catch (error) {
      showToast(error.response?.data?.message || "Failed to load salary history", "error");
    }
  };

  useEffect(() => {
    const loadEmployees = async () => {
      try {
        const response = await fetchEmployees({ page: 1, limit: 100, search: "" });
        setEmployees(response.data.filter((item) => item.role === "employee"));
      } catch (error) {
        showToast(error.response?.data?.message || "Failed to fetch employees", "error");
      }
    };

    loadEmployees();
  }, [showToast]);

  useEffect(() => {
    loadHistory(form.employeeId);
  }, [form.employeeId]);

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      setLoading(true);
      await addSalaryRecord({
        employeeId: form.employeeId,
        month: Number(form.month),
        year: Number(form.year),
        amount: Number(form.amount),
      });
      showToast("Salary record saved", "success");
      setForm((prev) => ({ ...prev, amount: "" }));
      await loadHistory(form.employeeId);
    } catch (error) {
      showToast(error.response?.data?.message || "Failed to save salary", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="space-y-5">
      <div>
        <h1 className="text-2xl font-black tracking-tight text-slate-800 sm:text-3xl">Salary Management</h1>
        <p className="mt-1 text-sm text-slate-500">Record monthly salaries and inspect payout history.</p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-white/70 bg-white/90 p-5 shadow-lg backdrop-blur"
      >
        <div className="grid gap-3 md:grid-cols-4">
          <label className="text-sm font-medium text-slate-700 md:col-span-2">
            Employee
            <select
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 outline-none transition focus:border-teal-300 focus:bg-white"
              value={form.employeeId}
              onChange={(event) => setForm((prev) => ({ ...prev, employeeId: event.target.value }))}
              required
            >
              <option value="">Select Employee</option>
              {employees.map((employee) => (
                <option key={employee._id} value={employee._id}>
                  {employee.name} ({employee.employeeId})
                </option>
              ))}
            </select>
          </label>

          <label className="text-sm font-medium text-slate-700">
            Month
            <select
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 outline-none transition focus:border-teal-300 focus:bg-white"
              value={form.month}
              onChange={(event) => setForm((prev) => ({ ...prev, month: event.target.value }))}
              required
            >
              {Array.from({ length: 12 }).map((_, index) => (
                <option key={index + 1} value={index + 1}>
                  {getMonthName(index + 1)}
                </option>
              ))}
            </select>
          </label>

          <label className="text-sm font-medium text-slate-700">
            Year
            <input
              type="number"
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 outline-none transition focus:border-teal-300 focus:bg-white"
              value={form.year}
              min="2000"
              max={currentYear + 1}
              onChange={(event) => setForm((prev) => ({ ...prev, year: event.target.value }))}
              required
            />
          </label>

          <label className="text-sm font-medium text-slate-700 md:col-span-2">
            Amount
            <input
              type="number"
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 outline-none transition focus:border-teal-300 focus:bg-white"
              value={form.amount}
              onChange={(event) => setForm((prev) => ({ ...prev, amount: event.target.value }))}
              required
            />
          </label>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="mt-4 w-full rounded-xl bg-gradient-to-r from-teal-600 to-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-teal-500/20 transition hover:from-teal-700 hover:to-emerald-700 disabled:opacity-70 sm:w-auto"
        >
          {loading ? "Saving..." : "Add Salary Record"}
        </button>
      </form>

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
              {history.length === 0 ? (
                <tr>
                  <td colSpan="4" className="px-3 py-8 text-center text-slate-500">
                    No salary records found.
                  </td>
                </tr>
              ) : (
                history.map((row) => (
                  <tr key={row._id} className="border-t border-slate-100 transition hover:bg-teal-50/30">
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

export default Salary;
