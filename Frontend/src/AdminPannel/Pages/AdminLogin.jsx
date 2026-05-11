import React, { useState } from "react";

import axios from "axios";

import { useNavigate } from "react-router-dom";

function AdminLogin() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  //  LOGIN
  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const { data } = await axios.post(
        "http://localhost:3000/api/auth/login",
        form,
      );

      //  NOT ADMIN
      if (!data.user.isAdmin) {
        alert("You are not authorized as admin");

        return;
      }

      //  SAVE
      localStorage.setItem("adminToken", data.token);

      localStorage.setItem("adminUser", JSON.stringify(data.user));

      // REDIRECT
      navigate("/admin");
    } catch (error) {
      console.log(error);

      alert("Invalid credentials");
    }
  };

  return (
    <div className="min-h-screen bg-[#f7f5f2] flex items-center justify-center p-4">
      {/* CARD */}
      <div className="w-full max-w-md bg-white rounded-3xl shadow-sm p-6 sm:p-8">
        {/* HEADER */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold">Admin Login</h1>

          <p className="text-gray-500 mt-2">Login to access admin panel</p>
        </div>

        {/* FORM */}
        <form onSubmit={handleLogin} className="space-y-5">
          {/* EMAIL */}
          <div>
            <label className="block mb-2 font-medium">Email</label>

            <input
              type="email"
              placeholder="Enter email"
              className="w-full border border-gray-300 p-3 rounded-xl outline-none focus:ring-2 focus:ring-green-600"
              value={form.email}
              onChange={(e) =>
                setForm({
                  ...form,
                  email: e.target.value,
                })
              }
            />
          </div>

          {/* PASSWORD */}
          <div>
            <label className="block mb-2 font-medium">Password</label>

            <input
              type="password"
              placeholder="Enter password"
              className="w-full border border-gray-300 p-3 rounded-xl outline-none focus:ring-2 focus:ring-green-600"
              value={form.password}
              onChange={(e) =>
                setForm({
                  ...form,
                  password: e.target.value,
                })
              }
            />
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            className="w-full bg-green-700 hover:bg-green-800 text-white py-3 rounded-xl transition"
          >
            Login as Admin
          </button>
        </form>
      </div>
    </div>
  );
}

export default AdminLogin;
