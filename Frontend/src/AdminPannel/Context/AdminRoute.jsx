import React from "react";

import { Navigate, Outlet } from "react-router-dom";

function AdminRoute() {
  const user = JSON.parse(localStorage.getItem("adminUser"));

  //  NOT ADMIN
  if (!user || !user.isAdmin) {
    return <Navigate to="/" />;
  }

  //  ADMIN
  return <Outlet />;
}

export default AdminRoute;
