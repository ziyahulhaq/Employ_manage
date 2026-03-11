import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useToast } from "../components/ToastProvider";
import { fetchEmployees } from "../services/employeeService";
import {
  applyLeaveForEmployee,
  fetchLeaves,
  updateLeaveStatus,
} from "../services/leaveService";
import { formatDate } from "../utils/formatters";

const LeaveManagement = () => {
  const { showToast } = useToast();
  const [searchParams] = useSearchParams();

  const [employees, setEmployees] = useState([]);
  const [leaves, setLeaves] = useState([]);
  const [statusFilter, setStatusFilter] = useState("");
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    employeeId: searchParams.get("employeeId") || "",
    fromDate: "",
    toDate: "",
    reason: "",
  });

  const loadLeaves = async (status = "") => {
    try {
      const data = await fetchLeaves(status);
      setLeaves(data);
    } catch (error) {
      showToast(error.response?.data?.message || "Failed to load leaves", "error");
    }
  };

  useEffect(() => {
    const loadInitData = async () => {
      try {
        const employeeResponse = await fetchEmployees({ page: 1, limit: 100, search: "" });
        setEmployees(employeeResponse.data.filter((item) => item.role === "employee"));
      } catch (error) {
        showToast(error.response?.data?.message || "Failed to load employees", "error");
      }
    };

    loadInitData();
    loadLeaves(statusFilter);
  }, [statusFilter, showToast]);

  const handleApplyLeave = async (event) => {
    event.preventDefault();

    try {
      setLoading(true);
      await applyLeaveForEmployee(form);
      showToast("Leave applied successfully", "success");
      setForm({ employeeId: "", fromDate: "", toDate: "", reason: "" });
      await loadLeaves(statusFilter);
    } catch (error) {
      showToast(error.response?.data?.message || "Failed to apply leave", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (id, status) => {
    try {
      await updateLeaveStatus(id, status);
      showToast(`Leave ${status.toLowerCase()}`, "success");
      await loadLeaves(statusFilter);
    } catch (error) {
      showToast(error.response?.data?.message || "Failed to update leave", "error");
    }
  };

  return (
    <section className="space-y-5">
      <div>
        <h1 className="text-2xl font-black tracking-tight text-slate-800 sm:text-3xl">Leave Management</h1>
        <p className="mt-1 text-sm text-slate-500">Apply leave and process employee requests.</p>
      </div>

      <form
        onSubmit={handleApplyLeave}
        className="rounded-2xl border border-white/70 bg-white/90 p-5 shadow-lg backdrop-blur"
      >
        <h2 className="mb-4 text-lg font-bold text-slate-800">Apply Leave for Employee</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <label className="text-sm font-medium text-slate-700">
            Employee
            <select
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 outline-none focus:border-teal-300 focus:bg-white"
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
            From Date
            <input
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 outline-none focus:border-teal-300 focus:bg-white"
              type="date"
              value={form.fromDate}
              onChange={(event) => setForm((prev) => ({ ...prev, fromDate: event.target.value }))}
              required
            />
          </label>

          <label className="text-sm font-medium text-slate-700">
            To Date
            <input
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 outline-none focus:border-teal-300 focus:bg-white"
              type="date"
              value={form.toDate}
              onChange={(event) => setForm((prev) => ({ ...prev, toDate: event.target.value }))}
              required
            />
          </label>

          <label className="text-sm font-medium text-slate-700 md:col-span-2">
            Reason
            <textarea
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 outline-none focus:border-teal-300 focus:bg-white"
              rows="3"
              value={form.reason}
              onChange={(event) => setForm((prev) => ({ ...prev, reason: event.target.value }))}
              required
            />
          </label>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="mt-4 w-full rounded-xl bg-gradient-to-r from-teal-600 to-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-teal-500/20 transition hover:from-teal-700 hover:to-emerald-700 disabled:opacity-70 sm:w-auto"
        >
          {loading ? "Submitting..." : "Apply Leave"}
        </button>
      </form>

      <div className="rounded-2xl border border-white/70 bg-white/90 p-4 shadow-xl backdrop-blur">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-bold text-slate-800">Leave Requests</h2>
          <select
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none focus:border-teal-300"
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
          >
            <option value="">All Status</option>
            <option value="Pending">Pending</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-[780px] text-left text-sm">
            <thead className="bg-slate-100 text-slate-700">
              <tr>
                <th className="px-3 py-2.5 font-semibold">Employee</th>
                <th className="px-3 py-2.5 font-semibold">From</th>
                <th className="px-3 py-2.5 font-semibold">To</th>
                <th className="px-3 py-2.5 font-semibold">Reason</th>
                <th className="px-3 py-2.5 font-semibold">Status</th>
                <th className="px-3 py-2.5 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {leaves.length === 0 ? (
                <tr>
                  <td colSpan="6" className="px-3 py-8 text-center text-slate-500">
                    No leave requests
                  </td>
                </tr>
              ) : (
                leaves.map((leave) => (
                  <tr key={leave._id} className="border-t border-slate-100 transition hover:bg-teal-50/30">
                    <td className="px-3 py-2.5 text-slate-700">
                      {leave.employee?.name || "-"} ({leave.employeeId})
                    </td>
                    <td className="px-3 py-2.5 text-slate-600">{formatDate(leave.fromDate)}</td>
                    <td className="px-3 py-2.5 text-slate-600">{formatDate(leave.toDate)}</td>
                    <td className="px-3 py-2.5 text-slate-600">{leave.reason}</td>
                    <td className="px-3 py-2.5">
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                          leave.status === "Approved"
                            ? "bg-green-100 text-green-700"
                            : leave.status === "Rejected"
                              ? "bg-rose-100 text-rose-700"
                              : "bg-amber-100 text-amber-700"
                        }`}
                      >
                        {leave.status}
                      </span>
                    </td>
                    <td className="px-3 py-2.5">
                      <div className="flex gap-2">
                        <button
                          type="button"
                          className="rounded-lg bg-green-100 px-2.5 py-1 text-xs font-semibold text-green-700 transition hover:bg-green-200 disabled:opacity-50"
                          onClick={() => handleStatusUpdate(leave._id, "Approved")}
                          disabled={leave.status !== "Pending"}
                        >
                          Approve
                        </button>
                        <button
                          type="button"
                          className="rounded-lg bg-rose-100 px-2.5 py-1 text-xs font-semibold text-rose-700 transition hover:bg-rose-200 disabled:opacity-50"
                          onClick={() => handleStatusUpdate(leave._id, "Rejected")}
                          disabled={leave.status !== "Pending"}
                        >
                          Reject
                        </button>
                      </div>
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

export default LeaveManagement;
