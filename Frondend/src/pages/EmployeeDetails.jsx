import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useToast } from "../components/ToastProvider";
import { resolveImageUrl } from "../services/api";
import { fetchEmployeeById } from "../services/employeeService";
import { formatDate } from "../utils/formatters";

const EmployeeDetails = () => {
  const { id } = useParams();
  const { showToast } = useToast();

  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadEmployee = async () => {
      try {
        const data = await fetchEmployeeById(id);
        setEmployee(data);
      } catch (error) {
        showToast(error.response?.data?.message || "Failed to fetch employee", "error");
      } finally {
        setLoading(false);
      }
    };

    loadEmployee();
  }, [id, showToast]);

  if (loading) {
    return <div className="rounded-xl bg-white p-6 shadow">Loading employee details...</div>;
  }

  if (!employee) {
    return <div className="rounded-xl bg-white p-6 shadow">Employee not found</div>;
  }

  return (
    <section className="space-y-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold text-slate-800">Employee Details</h1>
        <Link
          className="rounded-lg bg-slate-800 px-4 py-2 text-center text-sm font-semibold text-white hover:bg-slate-900"
          to="/admin-dashboard/employees"
        >
          Back
        </Link>
      </div>

      <div className="rounded-xl bg-white p-4 shadow sm:p-6">
        <div className="flex flex-wrap items-start gap-5 sm:gap-6">
          {employee.image ? (
            <img
              src={resolveImageUrl(employee.image)}
              alt={employee.name}
              className="h-28 w-28 rounded-xl object-cover"
            />
          ) : (
            <div className="flex h-28 w-28 items-center justify-center rounded-xl bg-slate-200 text-sm text-slate-600">
              No Image
            </div>
          )}

          <div className="grid min-w-0 flex-1 gap-3 text-sm sm:grid-cols-2 sm:text-base">
            <p>
              <span className="font-semibold">Name:</span> {employee.name}
            </p>
            <p>
              <span className="font-semibold">Email:</span>{" "}
              <span className="break-all">{employee.email}</span>
            </p>
            <p>
              <span className="font-semibold">Employee ID:</span> {employee.employeeId}
            </p>
            <p>
              <span className="font-semibold">DOB:</span> {formatDate(employee.dob)}
            </p>
            <p>
              <span className="font-semibold">Gender:</span> {employee.gender}
            </p>
            <p>
              <span className="font-semibold">Marital Status:</span> {employee.maritalStatus}
            </p>
            <p>
              <span className="font-semibold">Designation:</span> {employee.designation || "-"}
            </p>
            <p>
              <span className="font-semibold">Department:</span> {employee.department?.name || "-"}
            </p>
            <p>
              <span className="font-semibold">Role:</span> {employee.role}
            </p>
            <p>
              <span className="font-semibold">Salary:</span> {employee.salary}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EmployeeDetails;
