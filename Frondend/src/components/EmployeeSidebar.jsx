import { FaChartLine, FaMoneyBillWave, FaUmbrellaBeach } from "react-icons/fa";
import { Link, useLocation } from "react-router-dom";

const navItems = [
  { label: "Dashboard", to: "/employee-dashboard", icon: FaChartLine },
  { label: "My Leaves", to: "/employee-dashboard/leaves", icon: FaUmbrellaBeach },
  { label: "My Salary", to: "/employee-dashboard/salary", icon: FaMoneyBillWave },
];

const EmployeeSidebar = ({ isOpen, closeSidebar }) => {
  const location = useLocation();

  return (
    <aside
      className={`fixed left-0 top-0 z-40 h-screen w-72 overflow-y-auto border-r border-white/20 bg-gradient-to-b from-sky-800 via-cyan-700 to-teal-700 text-white shadow-2xl transition-transform duration-200 ${
        isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
      }`}
    >
      <div className="border-b border-white/20 px-6 py-6">
        <h1 className="text-xl font-bold tracking-wide">Employee Portal</h1>
        <p className="text-xs text-cyan-100">Self Service Dashboard</p>
      </div>

      <nav className="space-y-2 p-4 pb-6">
        {navItems.map((item) => {
          const isActive =
            location.pathname === item.to ||
            (item.to !== "/employee-dashboard" && location.pathname.startsWith(item.to));

          return (
            <Link
              key={item.to}
              to={item.to}
              onClick={closeSidebar}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-150 ${
                isActive
                  ? "bg-white text-cyan-800 shadow-lg shadow-cyan-900/20"
                  : "text-cyan-100 hover:bg-white/12 hover:text-white"
              }`}
            >
              <item.icon className={`text-sm ${isActive ? "text-cyan-700" : "text-cyan-100/90"}`} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
};

export default EmployeeSidebar;
