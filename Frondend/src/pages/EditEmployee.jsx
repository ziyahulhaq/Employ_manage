import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import EmployeeForm from "../components/EmployeeForm";
import { useToast } from "../components/ToastProvider";
import { fetchDepartments } from "../services/departmentService";
import { fetchEmployeeById, updateEmployee } from "../services/employeeService";

const EditEmployee = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [initialValues, setInitialValues] = useState(null);
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [pageLoading, setPageLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [employee, departmentData] = await Promise.all([
          fetchEmployeeById(id),
          fetchDepartments(),
        ]);
        setInitialValues({
          name: employee.name,
          email: employee.email,
          employeeId: employee.employeeId,
          dob: employee.dob ? employee.dob.slice(0, 10) : "",
          gender: employee.gender,
          maritalStatus: employee.maritalStatus,
          designation: employee.designation,
          department: employee.department?._id || "",
          salary: employee.salary,
          role: employee.role,
          password: "",
        });
        setDepartments(departmentData);
      } catch (error) {
        showToast(error.response?.data?.message || "Failed to load employee", "error");
      } finally {
        setPageLoading(false);
      }
    };

    loadData();
  }, [id, showToast]);

  const handleSubmit = async (payload) => {
    try {
      setLoading(true);
      await updateEmployee(id, payload);
      showToast("Employee updated successfully", "success");
      navigate("/admin-dashboard/employees");
    } catch (error) {
      showToast(error.response?.data?.message || "Failed to update employee", "error");
    } finally {
      setLoading(false);
    }
  };

  if (pageLoading) {
    return <div className="rounded-xl bg-white p-6 shadow">Loading form...</div>;
  }

  return (
    <section className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Edit Employee</h1>
        <p className="text-sm text-slate-500">Update employee profile and account settings.</p>
      </div>

      <EmployeeForm
        initialValues={initialValues}
        departments={departments}
        onSubmit={handleSubmit}
        loading={loading}
        submitLabel="Update Employee"
        hidePassword
      />
    </section>
  );
};

export default EditEmployee;
