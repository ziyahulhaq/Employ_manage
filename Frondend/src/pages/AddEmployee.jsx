import { useEffect, useState } from "react";
import EmployeeForm from "../components/EmployeeForm";
import { useToast } from "../components/ToastProvider";
import { fetchDepartments } from "../services/departmentService";
import { createEmployee } from "../services/employeeService";

const AddEmployee = () => {
  const { showToast } = useToast();
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadDepartments = async () => {
      try {
        const data = await fetchDepartments();
        setDepartments(data);
      } catch (error) {
        showToast(error.response?.data?.message || "Failed to load departments", "error");
      }
    };

    loadDepartments();
  }, [showToast]);

  const handleSubmit = async (payload) => {
    try {
      setLoading(true);
      await createEmployee(payload);
      showToast("Employee created successfully", "success");
    } catch (error) {
      showToast(error.response?.data?.message || "Failed to create employee", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="space-y-5">
      <div>
        <h1 className="text-2xl font-black tracking-tight text-slate-800 sm:text-3xl">Add New Employee</h1>
        <p className="mt-1 text-sm text-slate-500">Create a complete profile and account credentials.</p>
      </div>

      <EmployeeForm
        departments={departments}
        onSubmit={handleSubmit}
        loading={loading}
        submitLabel="Save Employee"
      />
    </section>
  );
};

export default AddEmployee;
