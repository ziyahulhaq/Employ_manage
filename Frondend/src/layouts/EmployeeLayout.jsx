import { useState } from "react";
import { Outlet } from "react-router-dom";
import EmployeeSidebar from "../components/EmployeeSidebar";
import TopNavbar from "../components/TopNavbar";

const EmployeeLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="relative min-h-screen">
      <EmployeeSidebar isOpen={isSidebarOpen} closeSidebar={() => setIsSidebarOpen(false)} />

      {isSidebarOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          className="fixed inset-0 z-30 bg-slate-950/30 backdrop-blur-[1px] md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <div className="relative md:pl-72">
        <TopNavbar toggleSidebar={() => setIsSidebarOpen((prev) => !prev)} />

        <main className="px-3 pb-8 pt-5 sm:px-4 sm:pt-6 md:px-8">
          <div className="mx-auto max-w-7xl">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default EmployeeLayout;
