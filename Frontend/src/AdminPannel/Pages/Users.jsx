import React, { useEffect, useState } from "react";
import axios from "axios";

function Users() {
  const [users, setUsers] = useState([]);

  // FETCH USERS
  const fetchUsers = async () => {
    try {
      const { data } = await axios.get("http://localhost:3000/api/auth/users");

      setUsers(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="w-full min-w-0">
      {/* HEADER */}
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold">Users</h1>

        <p className="text-gray-500 mt-2 text-sm sm:text-base">
          Manage platform users
        </p>
      </div>

      {/* DESKTOP TABLE */}
      <div className="hidden lg:block bg-white rounded-2xl shadow-sm overflow-x-auto w-full">
        <table className="w-full min-w-[900px]">
          <thead className="bg-gray-100">
            <tr>
              <th className="text-left p-4">Name</th>

              <th className="text-left p-4">Email</th>

              <th className="text-left p-4">Role</th>

              <th className="text-left p-4">Joined</th>

              <th className="text-left p-4">Status</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr
                key={user._id}
                className="border-t hover:bg-gray-50 transition"
              >
                {/* NAME */}
                <td className="p-4 font-medium whitespace-nowrap">
                  {user.name}
                </td>

                {/* EMAIL */}
                <td className="p-4 break-all text-gray-600">{user.email}</td>

                {/* ROLE */}
                <td className="p-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm whitespace-nowrap ${
                      user.isAdmin
                        ? "bg-purple-100 text-purple-700"
                        : "bg-green-100 text-green-700"
                    }`}
                  >
                    {user.isAdmin ? "Admin" : "User"}
                  </span>
                </td>

                {/* JOINED */}
                <td className="p-4 whitespace-nowrap">
                  {new Date(user.createdAt).toLocaleDateString()}
                </td>

                {/* STATUS */}
                <td className="p-4">
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm whitespace-nowrap">
                    Active
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* EMPTY */}
        {users.length === 0 && (
          <div className="p-10 text-center text-gray-500">No users found</div>
        )}
      </div>

      {/* MOBILE + TABLET CARDS */}
      <div className="grid sm:grid-cols-2 gap-5 lg:hidden">
        {users.map((user) => (
          <div
            key={user._id}
            className="bg-white rounded-2xl shadow-sm p-5 min-w-0"
          >
            {/* NAME */}
            <div>
              <h2 className="text-lg font-semibold truncate">{user.name}</h2>

              <p className="text-sm text-gray-500 mt-1 break-all">
                {user.email}
              </p>
            </div>

            {/* ROLE + STATUS */}
            <div className="flex flex-wrap gap-3 mt-5">
              <span
                className={`px-3 py-1 rounded-full text-sm ${
                  user.isAdmin
                    ? "bg-purple-100 text-purple-700"
                    : "bg-green-100 text-green-700"
                }`}
              >
                {user.isAdmin ? "Admin" : "User"}
              </span>

              <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                Active
              </span>
            </div>

            {/* JOIN DATE */}
            <div className="mt-5">
              <p className="text-sm text-gray-500">Joined On</p>

              <p className="mt-1 font-medium">
                {new Date(user.createdAt).toLocaleDateString()}
              </p>
            </div>
          </div>
        ))}

        {/* EMPTY */}
        {users.length === 0 && (
          <div className="bg-white rounded-2xl p-10 text-center text-gray-500 sm:col-span-2">
            No users found
          </div>
        )}
      </div>
    </div>
  );
}

export default Users;
