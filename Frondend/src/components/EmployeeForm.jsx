import { useEffect, useState } from "react";

const defaultForm = {
  name: "",
  email: "",
  employeeId: "",
  dob: "",
  gender: "Male",
  maritalStatus: "Single",
  designation: "",
  department: "",
  salary: "",
  role: "employee",
  password: "",
};

const fieldClass =
  "mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-2.5 text-slate-700 outline-none transition focus:border-teal-300 focus:bg-white";

const EmployeeForm = ({
  initialValues,
  departments,
  onSubmit,
  loading,
  submitLabel,
  hidePassword = false,
}) => {
  const [form, setForm] = useState({ ...defaultForm, ...initialValues });
  const [image, setImage] = useState(null);

  useEffect(() => {
    setForm({ ...defaultForm, ...initialValues });
  }, [initialValues]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const payload = new FormData();
    Object.entries(form).forEach(([key, value]) => {
      if (hidePassword && key === "password" && !value) return;
      if (value !== undefined && value !== null) payload.append(key, value);
    });

    if (image) payload.append("image", image);
    onSubmit(payload);
  };

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-white/70 bg-white/90 p-5 shadow-xl backdrop-blur md:p-6">
      <div className="mb-5 rounded-xl bg-teal-50 p-4 text-sm text-teal-800">
        Fill all required fields to create or update an employee profile.
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <label className="text-sm font-medium text-slate-700">
          Name
          <input className={fieldClass} name="name" value={form.name} onChange={handleChange} required />
        </label>

        <label className="text-sm font-medium text-slate-700">
          Email
          <input
            className={fieldClass}
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
          />
        </label>

        <label className="text-sm font-medium text-slate-700">
          Employee ID
          <input
            className={fieldClass}
            name="employeeId"
            value={form.employeeId}
            onChange={handleChange}
            required
          />
        </label>

        <label className="text-sm font-medium text-slate-700">
          Date of Birth
          <input
            className={fieldClass}
            type="date"
            name="dob"
            value={form.dob ? form.dob.slice(0, 10) : ""}
            onChange={handleChange}
          />
        </label>

        <label className="text-sm font-medium text-slate-700">
          Gender
          <select className={fieldClass} name="gender" value={form.gender} onChange={handleChange}>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </label>

        <label className="text-sm font-medium text-slate-700">
          Marital Status
          <select
            className={fieldClass}
            name="maritalStatus"
            value={form.maritalStatus}
            onChange={handleChange}
          >
            <option value="Single">Single</option>
            <option value="Married">Married</option>
            <option value="Divorced">Divorced</option>
            <option value="Widowed">Widowed</option>
          </select>
        </label>

        <label className="text-sm font-medium text-slate-700">
          Designation
          <input
            className={fieldClass}
            name="designation"
            value={form.designation}
            onChange={handleChange}
          />
        </label>

        <label className="text-sm font-medium text-slate-700">
          Department
          <select
            className={fieldClass}
            name="department"
            value={form.department?._id || form.department || ""}
            onChange={handleChange}
          >
            <option value="">Select Department</option>
            {departments.map((department) => (
              <option key={department._id} value={department._id}>
                {department.name}
              </option>
            ))}
          </select>
        </label>

        <label className="text-sm font-medium text-slate-700">
          Salary
          <input
            className={fieldClass}
            type="number"
            name="salary"
            value={form.salary}
            onChange={handleChange}
          />
        </label>

        <label className="text-sm font-medium text-slate-700">
          Role
          <select className={fieldClass} name="role" value={form.role} onChange={handleChange}>
            <option value="employee">Employee</option>
            <option value="admin">Admin</option>
          </select>
        </label>

        <label className="text-sm font-medium text-slate-700">
          {hidePassword ? "Password (Optional)" : "Password"}
          <input
            className={fieldClass}
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            required={!hidePassword}
          />
        </label>

        <label className="text-sm font-medium text-slate-700">
          Upload Image
          <input
            className={`${fieldClass} file:mr-3 file:rounded-lg file:border-0 file:bg-teal-100 file:px-3 file:py-2 file:text-sm file:font-semibold file:text-teal-700`}
            type="file"
            accept="image/*"
            onChange={(event) => setImage(event.target.files?.[0] || null)}
          />
        </label>
      </div>

      <div className="mt-6 border-t border-slate-100 pt-5">
        <button
          type="submit"
          disabled={loading}
          className="rounded-xl bg-gradient-to-r from-teal-600 to-emerald-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-teal-500/20 transition hover:from-teal-700 hover:to-emerald-700 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {loading ? "Saving..." : submitLabel}
        </button>
      </div>
    </form>
  );
};

export default EmployeeForm;
