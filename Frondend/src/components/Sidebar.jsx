import {
  FaBuilding,
  FaChartPie,
  FaDollarSign,
  FaPlusCircle,
  FaUserFriends,
  FaUserTimes,
} from "react-icons/fa";
import { Link, useLocation } from "react-router-dom";

const navItems = [
  { label: "Dashboard", to: "/admin-dashboard", icon: FaChartPie },
  { label: "Employees", to: "/admin-dashboard/employees", icon: FaUserFriends },
  { label: "Add Employee", to: "/admin-dashboard/add-new-employee", icon: FaPlusCircle },
  { label: "Departments", to: "/admin-dashboard/departments", icon: FaBuilding },
  { label: "Leave Management", to: "/admin-dashboard/leaves", icon: FaUserTimes },
  { label: "Salary", to: "/admin-dashboard/salary", icon: FaDollarSign },
];

const Sidebar = ({ isOpen, closeSidebar }) => {
  const location = useLocation();

  return (
    <aside
      className={`fixed left-0 top-0 z-40 h-screen w-72 overflow-y-auto border-r border-white/20 bg-gradient-to-b from-teal-800 via-teal-700 to-emerald-700 text-white shadow-2xl transition-transform duration-200 ${
        isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
      }`}
    >
      <div className="border-b border-white/20 px-6 py-6">
        <div className="flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-xl bg-white/15 text-lg font-bold backdrop-blur">
            EM
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-wide">EMS Admin</h1>
            <p className="text-xs text-teal-100">Employee Management</p>
          </div>
        </div>

        <div className="mt-4 inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs text-teal-100">
          System Online
        </div>
      </div>

      <nav className="space-y-2 p-4 pb-6">
        {navItems.map((item) => {
          const isActive =
            location.pathname === item.to ||
            (item.to !== "/admin-dashboard" && location.pathname.startsWith(item.to));

          return (
            <Link
              key={item.to}
              to={item.to}
              onClick={closeSidebar}
              className={`group flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-150 ${
                isActive
                  ? "bg-white text-teal-800 shadow-lg shadow-teal-900/20"
                  : "text-teal-100 hover:bg-white/12 hover:text-white"
              }`}
            >
              <item.icon className={`text-sm ${isActive ? "text-teal-700" : "text-teal-100/90"}`} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
};

export default Sidebar;
