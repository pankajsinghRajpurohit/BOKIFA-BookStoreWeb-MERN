import React, { useEffect, useState } from "react";

import axios from "axios";

function MyOrder() {
  const [orders, setOrders] = useState([]);

  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    return <div className="p-10 text-center">Please login first</div>;
  }

  // FETCH USER ORDERS
  const fetchOrders = async () => {
    try {
      const { data } = await axios.get(
        `http://localhost:3000/api/orders/my/${user._id}`,
      );

      setOrders(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div className="min-h-screen bg-[#f7f5f2] py-10 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        {/* HEADER */}
        <div className="mb-10">
          <h1 className="text-3xl sm:text-4xl font-bold">My Orders</h1>

          <p className="text-gray-500 mt-2">Track your recent purchases</p>
        </div>

        {/* EMPTY */}
        {orders.length === 0 && (
          <div className="bg-white rounded-2xl shadow-sm p-10 text-center">
            <h2 className="text-2xl font-semibold mb-3">No Orders Yet</h2>

            <p className="text-gray-500">Start shopping to place orders.</p>
          </div>
        )}

        {/* ORDERS */}
        <div className="space-y-8">
          {orders.map((order) => (
            <div
              key={order._id}
              className="bg-white rounded-3xl shadow-sm overflow-hidden"
            >
              {/* TOP */}
              <div className="border-b p-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div>
                  <p className="text-sm text-gray-500">Order ID</p>

                  <h2 className="font-semibold">{order._id}</h2>
                </div>

                <div>
                  <p className="text-sm text-gray-500">Date</p>

                  <h2 className="font-medium">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </h2>
                </div>

                <div>
                  <p className="text-sm text-gray-500">Total</p>

                  <h2 className="font-semibold text-green-700">
                    ₹{order.totalAmount}
                  </h2>
                </div>

                {/* STATUS */}
                <div>
                  <p className="text-sm text-gray-500 mb-1">Status</p>

                  <span
                    className={`px-4 py-2 rounded-full text-sm font-medium ${
                      order.status === "Delivered"
                        ? "bg-green-100 text-green-700"
                        : order.status === "Pending"
                          ? "bg-yellow-100 text-yellow-700"
                          : order.status === "Cancelled"
                            ? "bg-red-100 text-red-700"
                            : "bg-blue-100 text-blue-700"
                    }`}
                  >
                    {order.status}
                  </span>
                </div>
              </div>

              {/* ITEMS */}
              <div className="p-5 space-y-5">
                {order.items.map((item, index) => (
                  <div
                    key={index}
                    className="flex flex-col sm:flex-row gap-5 border rounded-2xl p-4"
                  >
                    {/* IMAGE */}
                    <img
                      src={`http://localhost:3000${item.image}`}
                      alt={item.title}
                      className="w-28 h-36 object-cover rounded-xl"
                    />

                    {/* INFO */}
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold">{item.title}</h3>

                      <p className="text-gray-500 mt-2">Quantity: {item.qty}</p>

                      <p className="text-green-700 font-bold mt-3 text-lg">
                        ₹{item.price}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default MyOrder;
