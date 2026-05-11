import React, { useEffect, useState } from "react";
import { Trash2 } from "lucide-react";
import axios from "axios";

function Orders() {
  const [orders, setOrders] = useState([]);

  // FETCH ORDERS
  const fetchOrders = async () => {
    try {
      const { data } = await axios.get("http://localhost:3000/api/orders");
      console.log(data);
      setOrders(data);
    } catch (error) {
      console.log(error);
    }
  };

  // DELETE ORDER
  const deleteOrder = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/api/orders/${id}`);

      fetchOrders();
    } catch (error) {
      console.log(error);
    }
  };

  // UPDATE STATUS
  const updateStatus = async (id, status) => {
    try {
      await axios.put(`http://localhost:3000/api/orders/${id}`, { status });

      fetchOrders();
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div className="w-full min-w-0">
      {/* HEADER */}
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold">Orders</h1>

        <p className="text-gray-500 mt-2 text-sm sm:text-base">
          Manage customer orders
        </p>
      </div>

      {/* DESKTOP TABLE */}
      <div className="hidden xl:block bg-white rounded-2xl shadow-sm overflow-x-auto w-full">
        <table className="w-full min-w-[1100px]">
          <thead className="bg-gray-100">
            <tr>
              <th className="text-left p-4 text-sm font-semibold">Customer</th>

              <th className="text-left p-4 text-sm font-semibold">Email</th>

              <th className="text-left p-4 text-sm font-semibold">Amount</th>

              <th className="text-left p-4 text-sm font-semibold">Payment</th>

              <th className="text-left p-4 text-sm font-semibold">Status</th>

              <th className="text-left p-4 text-sm font-semibold">Date</th>

              <th className="text-left p-4 text-sm font-semibold">Action</th>

              <th className="text-left p-4 text-sm font-semibold">Delete</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order) => (
              <tr
                key={order._id}
                className="border-t hover:bg-gray-50 transition"
              >
                {/* CUSTOMER */}
                <td className="p-4">
                  <p className="font-medium">{order.user?.name}</p>
                </td>

                {/* EMAIL */}
                <td className="p-4 text-gray-600 break-all">
                  {order.user?.email}
                </td>

                {/* AMOUNT */}
                <td className="p-4 font-semibold text-green-700">
                  ₹{order.totalAmount}
                </td>

                {/* PAYMENT */}
                <td className="p-4">
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm whitespace-nowrap">
                    Paid
                  </span>
                </td>

                {/* STATUS */}
                <td className="p-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm whitespace-nowrap ${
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
                </td>

                {/* DATE */}
                <td className="p-4 text-gray-600 whitespace-nowrap">
                  {new Date(order.createdAt).toLocaleDateString()}
                </td>

                {/* ACTION */}
                <td className="p-4">
                  <select
                    value={order.status}
                    onChange={(e) => updateStatus(order._id, e.target.value)}
                    className="border border-gray-300 p-2 rounded-lg outline-none text-sm min-w-[140px]"
                  >
                    <option>Pending</option>
                    <option>Shipped</option>
                    <option>Delivered</option>
                    <option>Cancelled</option>
                  </select>
                </td>

                {/* DELETE */}
                <td className="p-4">
                  <button
                    onClick={() => deleteOrder(order._id)}
                    className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-lg transition"
                  >
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* EMPTY */}
        {orders.length === 0 && (
          <div className="p-10 text-center text-gray-500">No orders found</div>
        )}
      </div>

      {/* MOBILE + TABLET CARDS */}
      <div className="grid sm:grid-cols-2 xl:hidden gap-5 w-full">
        {orders.map((order) => (
          <div
            key={order._id}
            className="bg-white rounded-2xl shadow-sm p-5 min-w-0"
          >
            {/* TOP */}
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <h2 className="font-semibold text-lg truncate">
                  {order.user?.name}
                </h2>

                <p className="text-sm text-gray-500 mt-1 break-all">
                  {order.user?.email}
                </p>
              </div>

              {/* DELETE */}
              <button
                onClick={() => deleteOrder(order._id)}
                className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-lg transition shrink-0"
              >
                <Trash2 size={18} />
              </button>
            </div>

            {/* PRICE */}
            <div className="mt-5">
              <p className="text-sm text-gray-500">Amount</p>

              <h3 className="text-xl font-bold text-green-700 mt-1">
                ₹{order.totalAmount}
              </h3>
            </div>

            {/* STATUS */}
            <div className="flex flex-wrap gap-3 mt-5">
              <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                Paid
              </span>

              <span
                className={`px-3 py-1 rounded-full text-sm ${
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

            {/* DATE */}
            <div className="mt-5">
              <p className="text-sm text-gray-500">Order Date</p>

              <p className="mt-1 font-medium">
                {new Date(order.createdAt).toLocaleDateString()}
              </p>
            </div>

            {/* STATUS UPDATE */}
            <div className="mt-5">
              <select
                value={order.status}
                onChange={(e) => updateStatus(order._id, e.target.value)}
                className="w-full border border-gray-300 p-3 rounded-xl outline-none text-sm"
              >
                <option>Pending</option>
                <option>Shipped</option>
                <option>Delivered</option>
                <option>Cancelled</option>
              </select>
            </div>
          </div>
        ))}

        {/* EMPTY */}
        {orders.length === 0 && (
          <div className="bg-white rounded-2xl p-10 text-center text-gray-500 sm:col-span-2">
            No orders found
          </div>
        )}
      </div>
    </div>
  );
}

export default Orders;
