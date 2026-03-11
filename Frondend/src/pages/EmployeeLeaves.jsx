import { useEffect, useState } from "react";
import { useToast } from "../components/ToastProvider";
import { applyMyLeave, fetchMyLeaves } from "../services/leaveService";
import { formatDate } from "../utils/formatters";

const EmployeeLeaves = () => {
  const { showToast } = useToast();

  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ fromDate: "", toDate: "", reason: "" });

  const loadLeaves = async () => {
    try {
      const data = await fetchMyLeaves();
      setLeaves(data);
    } catch (error) {
      showToast(error.response?.data?.message || "Failed to load leave history", "error");
    }
  };

  useEffect(() => {
    loadLeaves();
  }, [showToast]);

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      setLoading(true);
      await applyMyLeave(form);
      showToast("Leave applied successfully", "success");
      setForm({ fromDate: "", toDate: "", reason: "" });
      await loadLeaves();
    } catch (error) {
      showToast(error.response?.data?.message || "Failed to apply leave", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="space-y-5">
      <div>
        <h1 className="text-2xl font-black tracking-tight text-slate-800 sm:text-3xl">My Leaves</h1>
        <p className="mt-1 text-sm text-slate-500">Apply for leave and monitor approval status.</p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-white/70 bg-white/90 p-5 shadow-lg backdrop-blur"
      >
        <h2 className="mb-4 text-lg font-bold text-slate-800">Apply Leave</h2>

        <div className="grid gap-4 md:grid-cols-2">
          <label className="text-sm font-medium text-slate-700">
            From Date
            <input
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 outline-none focus:border-cyan-300 focus:bg-white"
              type="date"
              value={form.fromDate}
              onChange={(event) => setForm((prev) => ({ ...prev, fromDate: event.target.value }))}
              required
            />
          </label>

          <label className="text-sm font-medium text-slate-700">
            To Date
            <input
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 outline-none focus:border-cyan-300 focus:bg-white"
              type="date"
              value={form.toDate}
              onChange={(event) => setForm((prev) => ({ ...prev, toDate: event.target.value }))}
              required
            />
          </label>

          <label className="text-sm font-medium text-slate-700 md:col-span-2">
            Reason
            <textarea
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 outline-none focus:border-cyan-300 focus:bg-white"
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
          className="mt-4 w-full rounded-xl bg-gradient-to-r from-sky-600 to-cyan-700 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition hover:from-sky-700 hover:to-cyan-800 disabled:opacity-70 sm:w-auto"
        >
          {loading ? "Submitting..." : "Submit Leave"}
        </button>
      </form>

      <div className="rounded-2xl border border-white/70 bg-white/90 p-4 shadow-xl backdrop-blur">
        <h2 className="mb-3 text-lg font-bold text-slate-800">My Leave History</h2>

        <div className="overflow-x-auto">
          <table className="min-w-[620px] text-left text-sm">
            <thead className="bg-slate-100 text-slate-700">
              <tr>
                <th className="px-3 py-2.5 font-semibold">From</th>
                <th className="px-3 py-2.5 font-semibold">To</th>
                <th className="px-3 py-2.5 font-semibold">Reason</th>
                <th className="px-3 py-2.5 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {leaves.length === 0 ? (
                <tr>
                  <td colSpan="4" className="px-3 py-8 text-center text-slate-500">
                    No leave records found.
                  </td>
                </tr>
              ) : (
                leaves.map((leave) => (
                  <tr key={leave._id} className="border-t border-slate-100">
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

export default EmployeeLeaves;
