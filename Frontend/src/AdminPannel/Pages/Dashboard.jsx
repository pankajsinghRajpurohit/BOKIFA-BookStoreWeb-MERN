import React, { useEffect, useState } from "react";

import axios from "axios";

import { BookOpen, ShoppingCart, IndianRupee, Users } from "lucide-react";

function Dashboard() {
  const [stats, setStats] = useState({
    totalBooks: 0,
    totalOrders: 0,
    totalUsers: 0,
    totalRevenue: 0,
  });

  // 🔥 FETCH DASHBOARD DATA
  const fetchStats = async () => {
    try {
      const { data } = await axios.get(
        "http://localhost:3000/api/admin/dashboard",
      );

      setStats(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const cards = [
    {
      title: "Total Books",
      value: stats.totalBooks,
      icon: <BookOpen size={28} />,
    },

    {
      title: "Orders",
      value: stats.totalOrders,
      icon: <ShoppingCart size={28} />,
    },

    {
      title: "Revenue",
      value: `₹${stats.totalRevenue}`,
      icon: <IndianRupee size={28} />,
    },

    {
      title: "Users",
      value: stats.totalUsers,
      icon: <Users size={28} />,
    },
  ];

  return (
    <div className="w-full">
      {/* HEADER */}
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold">Dashboard</h1>

        <p className="text-gray-500 mt-2 text-sm sm:text-base">
          Welcome back Admin 👋
        </p>
      </div>

      {/* CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        {cards.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 mb-2 text-sm">{item.title}</p>

                <h2 className="text-3xl font-bold text-green-700">
                  {item.value}
                </h2>
              </div>

              <div className="bg-green-100 p-4 rounded-2xl text-green-700">
                {item.icon}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
