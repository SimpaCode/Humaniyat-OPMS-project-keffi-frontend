import { useState } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

const AppLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className='min-h-screen flex flex-col bg-gray-50'>
      <Navbar onMenuClick={() => setSidebarOpen(true)} />
      <div className='flex flex-1 overflow-hidden'>
        <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <main className='flex-1 overflow-y-auto p-4 sm:p-6 lg:ml-56'>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AppLayout;
