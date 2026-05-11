import React, { useState } from "react";
import Sidebar from "../Components/Sidebar";
import { Outlet } from "react-router-dom";
import { Menu } from "lucide-react";

function AdminLayout() {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-[#f7f5f2]">
      <Sidebar open={open} setOpen={setOpen} />

      <div className="flex-1">
        <div className="lg:hidden bg-white p-4 shadow-sm flex items-center">
          <button onClick={() => setOpen(true)}>
            <Menu size={28} />
          </button>
        </div>

        <div className="p-6">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default AdminLayout;
