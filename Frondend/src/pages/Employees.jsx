import { useEffect, useState } from "react";
import { FaEye, FaMoneyBill, FaPen, FaPlus, FaSearch, FaUmbrellaBeach } from "react-icons/fa";
import { Link } from "react-router-dom";
import Pagination from "../components/Pagination";
import { useToast } from "../components/ToastProvider";
import { resolveImageUrl } from "../services/api";
import { fetchEmployees } from "../services/employeeService";
import { formatDate } from "../utils/formatters";

const Employees = () => {
  const { showToast } = useToast();

  const [employees, setEmployees] = useState([]);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [pagination, setPagination] = useState({ total: 0, page: 1, totalPages: 1, limit: 10 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadEmployees = async () => {
      try {
        setLoading(true);
        const response = await fetchEmployees({ page, limit: 10, search });
        setEmployees(response.data);
        setPagination(response.pagination);
      } catch (error) {
        showToast(error.response?.data?.message || "Failed to load employees", "error");
      } finally {
        setLoading(false);
      }
    };

    loadEmployees();
  }, [page, search, showToast]);

  const handleSearch = (event) => {
    event.preventDefault();
    setPage(1);
    setSearch(searchInput.trim());
  };

  return (
    <section className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-slate-800 sm:text-3xl">Employees</h1>
          <p className="mt-1 text-sm text-slate-500">Manage records, actions, and employee details.</p>
        </div>
        <Link
          to="/admin-dashboard/add-new-employee"
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-teal-600 to-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-teal-500/20 hover:from-teal-700 hover:to-emerald-700 sm:w-auto"
        >
          <FaPlus /> Add New Employee
        </Link>
      </div>

      <form onSubmit={handleSearch} className="rounded-2xl border border-white/70 bg-white/85 p-4 shadow-lg backdrop-blur">
        <div className="flex flex-col gap-3 md:flex-row">
          <div className="relative flex-1">
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
              placeholder="Search by Employee ID"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-3 outline-none transition focus:border-teal-300 focus:bg-white"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 md:w-auto"
          >
            Search
          </button>
        </div>
      </form>

      <div className="overflow-hidden rounded-2xl border border-white/70 bg-white/90 shadow-xl backdrop-blur">
        <div className="overflow-x-auto">
          <table className="min-w-[760px] text-left text-sm">
            <thead className="bg-slate-100/85 text-slate-700">
              <tr>
                <th className="px-4 py-3 font-semibold">S.No</th>
                <th className="px-4 py-3 font-semibold">Image</th>
                <th className="px-4 py-3 font-semibold">Name</th>
                <th className="px-4 py-3 font-semibold">DOB</th>
                <th className="px-4 py-3 font-semibold">Department</th>
                <th className="px-4 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="6" className="px-4 py-10 text-center text-slate-500">
                    Loading employees...
                  </td>
                </tr>
              ) : employees.length === 0 ? (
                <tr>
                  <td colSpan="6" className="px-4 py-10 text-center text-slate-500">
                    No employees found
                  </td>
                </tr>
              ) : (
                employees.map((employee, index) => (
                  <tr key={employee._id} className="border-t border-slate-100/90 transition hover:bg-teal-50/35">
                    <td className="px-4 py-3 font-medium text-slate-700">
                      {(page - 1) * pagination.limit + index + 1}
                    </td>
                    <td className="px-4 py-3">
                      {employee.image ? (
                        <img
                          src={resolveImageUrl(employee.image)}
                          alt={employee.name}
                          className="h-11 w-11 rounded-xl object-cover shadow"
                        />
                      ) : (
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-200 text-xs text-slate-600">
                          N/A
                        </div>
                      )}
                    </td>
                    <td className="px-4 py-3 font-semibold text-slate-700">{employee.name}</td>
                    <td className="px-4 py-3 text-slate-600">{formatDate(employee.dob)}</td>
                    <td className="px-4 py-3 text-slate-600">{employee.department?.name || "-"}</td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-2">
                        <Link
                          className="rounded-lg bg-sky-100 p-2.5 text-sky-700 transition hover:bg-sky-200"
                          to={`/admin-dashboard/employees/${employee._id}`}
                          title="View"
                        >
                          <FaEye />
                        </Link>
                        <Link
                          className="rounded-lg bg-amber-100 p-2.5 text-amber-700 transition hover:bg-amber-200"
                          to={`/admin-dashboard/employees/${employee._id}/edit`}
                          title="Edit"
                        >
                          <FaPen />
                        </Link>
                        <Link
                          className="rounded-lg bg-emerald-100 p-2.5 text-emerald-700 transition hover:bg-emerald-200"
                          to={`/admin-dashboard/salary?employeeId=${employee._id}`}
                          title="Salary"
                        >
                          <FaMoneyBill />
                        </Link>
                        <Link
                          className="rounded-lg bg-violet-100 p-2.5 text-violet-700 transition hover:bg-violet-200"
                          to={`/admin-dashboard/leaves?employeeId=${employee._id}`}
                          title="Leave"
                        >
                          <FaUmbrellaBeach />
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Pagination page={pagination.page} totalPages={pagination.totalPages} onPageChange={setPage} />
    </section>
  );
};

export default Employees;
