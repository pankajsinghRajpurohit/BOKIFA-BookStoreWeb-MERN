import React from "react";
import {
  LayoutDashboard,
  BookOpen,
  ShoppingCart,
  PlusCircle,
  Users,
  LogOut,
  Home,
} from "lucide-react";

import { NavLink } from "react-router-dom";
import { useNavigate } from "react-router-dom";
function Sidebar({ open, setOpen }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("adminToken");

    localStorage.removeItem("adminUser");

    navigate("/");
  };
  const navClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-xl transition ${
      isActive ? "bg-green-700 text-white" : "text-gray-700 hover:bg-gray-100"
    }`;

  return (
    <>
      {/* OVERLAY */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
        />
      )}

      {/* SIDEBAR */}
      <div
        className={`fixed lg:static top-0 left-0 z-50 h-screen w-72 bg-white shadow-xl transform transition-transform duration-300 ${
          open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* LOGO */}
        <div className="p-6 border-b">
          <h1 className="text-2xl font-bold text-green-700">Admin Panel</h1>
        </div>

        {/* MENU */}
        <div className="p-4 space-y-2">
          <NavLink to="/admin" end className={navClass}>
            <LayoutDashboard size={20} />
            Dashboard
          </NavLink>

          <NavLink to="/admin/books" className={navClass}>
            <BookOpen size={20} />
            Books
          </NavLink>

          <NavLink to="/admin/add-book" className={navClass}>
            <PlusCircle size={20} />
            Add Book
          </NavLink>

          <NavLink to="/admin/orders" className={navClass}>
            <ShoppingCart size={20} />
            Orders
          </NavLink>

          <NavLink to="/admin/users" className={navClass}>
            <Users size={20} />
            Users
          </NavLink>
          <button
            onClick={() => navigate("/")}
            className="w-full flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl transition mb-3"
          >
            <Home size={18} />
            Go To Website
          </button>
          <div className="absolute bottom-5 w-full right-1 px-4">
            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 text-white py-3 rounded-xl transition"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Sidebar;
