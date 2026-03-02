import { Navigate, Route, Routes } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import AdminLayout from "./layouts/AdminLayout.jsx";
import EmployeeLayout from "./layouts/EmployeeLayout.jsx";
import AddEmployee from "./pages/AddEmployee.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Departments from "./pages/Departments.jsx";
import EditEmployee from "./pages/EditEmployee.jsx";
import EmployeeDashboard from "./pages/EmployeeDashboard.jsx";
import EmployeeDetails from "./pages/EmployeeDetails.jsx";
import EmployeeLeaves from "./pages/EmployeeLeaves.jsx";
import EmployeeSalary from "./pages/EmployeeSalary.jsx";
import Employees from "./pages/Employees.jsx";
import LeaveManagement from "./pages/LeaveManagement.jsx";
import Login from "./pages/Login.jsx";
import NotFound from "./pages/NotFound.jsx";
import Register from "./pages/Register.jsx";
import Salary from "./pages/Salary.jsx";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
        <Route path="/admin-dashboard" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="employees" element={<Employees />} />
          <Route path="add-new-employee" element={<AddEmployee />} />
          <Route path="employees/:id" element={<EmployeeDetails />} />
          <Route path="employees/:id/edit" element={<EditEmployee />} />
          <Route path="departments" element={<Departments />} />
          <Route path="leaves" element={<LeaveManagement />} />
          <Route path="salary" element={<Salary />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute allowedRoles={["employee"]} />}>
        <Route path="/employee-dashboard" element={<EmployeeLayout />}>
          <Route index element={<EmployeeDashboard />} />
          <Route path="leaves" element={<EmployeeLeaves />} />
          <Route path="salary" element={<EmployeeSalary />} />
        </Route>
      </Route>

      <Route path="*" element={<NotFound />} />
      <Route path="/home" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
