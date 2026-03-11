import { useEffect, useState } from "react";
import { FaTrash } from "react-icons/fa";
import { useToast } from "../components/ToastProvider";
import {
  createDepartment,
  deleteDepartment,
  fetchDepartments,
} from "../services/departmentService";

const Departments = () => {
  const { showToast } = useToast();

  const [departments, setDepartments] = useState([]);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);

  const loadDepartments = async () => {
    try {
      const data = await fetchDepartments();
      setDepartments(data);
    } catch (error) {
      showToast(error.response?.data?.message || "Failed to fetch departments", "error");
    }
  };

  useEffect(() => {
    loadDepartments();
  }, []);

  const handleAddDepartment = async (event) => {
    event.preventDefault();

    try {
      setLoading(true);
      await createDepartment(name);
      showToast("Department created", "success");
      setName("");
      await loadDepartments();
    } catch (error) {
      showToast(error.response?.data?.message || "Failed to add department", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteDepartment = async (id) => {
    try {
      await deleteDepartment(id);
      showToast("Department deleted", "success");
      await loadDepartments();
    } catch (error) {
      showToast(error.response?.data?.message || "Failed to delete department", "error");
    }
  };

  return (
    <section className="space-y-5">
      <div>
        <h1 className="text-2xl font-black tracking-tight text-slate-800 sm:text-3xl">Departments</h1>
        <p className="mt-1 text-sm text-slate-500">Organize employees by department structure.</p>
      </div>

      <form
        onSubmit={handleAddDepartment}
        className="rounded-2xl border border-white/70 bg-white/90 p-4 shadow-lg backdrop-blur"
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Enter department name"
            required
            className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 outline-none transition focus:border-teal-300 focus:bg-white"
          />
          <button
            type="submit"
            disabled={loading}
            className="rounded-xl bg-gradient-to-r from-teal-600 to-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-teal-500/20 transition hover:from-teal-700 hover:to-emerald-700 disabled:opacity-70"
          >
            {loading ? "Saving..." : "Add Department"}
          </button>
        </div>
      </form>

      <div className="rounded-2xl border border-white/70 bg-white/90 p-4 shadow-lg backdrop-blur">
        <h2 className="mb-3 text-lg font-bold text-slate-800">Department List</h2>

        <div className="space-y-2">
          {departments.length === 0 ? (
            <p className="rounded-xl bg-slate-50 p-4 text-sm text-slate-500">No departments found.</p>
          ) : (
            departments.map((department) => (
              <div
                key={department._id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-100 bg-slate-50/70 px-4 py-3 transition hover:bg-slate-50"
              >
                <span className="break-words font-medium text-slate-700">{department.name}</span>
                <button
                  type="button"
                  onClick={() => handleDeleteDepartment(department._id)}
                  className="shrink-0 rounded-lg bg-rose-100 p-2.5 text-rose-600 transition hover:bg-rose-200"
                  title="Delete"
                >
                  <FaTrash />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
};

export default Departments;
