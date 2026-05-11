import { Routes, Route } from "react-router-dom";

import Home from "./Pages/Home";

import Shop from "./Pages/Shop";
import ProductDetail from "./Pages/ProductDetail";
import CartPage from "./Pages/CartPage";
import Checkout from "./Pages/Checkout";
import Wishlist from "./Pages/Wishlist";
import Success from "./Pages/Success";
import MyOrder from "./Pages/MyOrder";

import Auth from "./Pages/Auth";
import ProtectedRoute from "./Context/ProtectedRoute";
import AdminLayout from "./AdminPannel/Layout/AdminLayout";
import Dashboard from "./AdminPannel/Pages/Dashboard";
import Books from "./AdminPannel/Pages/Books";
import AddBook from "./AdminPannel/Pages/AddBook";
import Orders from "./AdminPannel/Pages/Orders";
import Users from "./AdminPannel/Pages/Users";
import EditBook from "./AdminPannel/Pages/EditBook";
import UserLayout from "./Layout/UserLayout";
import AdminLogin from "./AdminPannel/Pages/AdminLogin";
import AdminRoute from "./AdminPannel/Context/AdminRoute";
import Blog from "./Pages/Blog";
import Contact from "./Pages/Contact";
import AboutUs from "./Pages/AboutUs";
import Team from "./Pages/Team";
import Faq from "./Pages/Faq";

function App() {
  return (
    <>
      <Routes>
        {/* USER LAYOUT */}
        <Route element={<UserLayout />}>
          <Route path="/" element={<Home />} />

          <Route path="/shop" element={<Shop />} />

          <Route path="/shop/:id" element={<ProductDetail />} />

          <Route path="/cart" element={<CartPage />} />

          <Route path="/auth" element={<Auth />} />
          <Route path="/blogs" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/team" element={<Team />} />
          <Route path="/faq" element={<Faq />} />

          {/* PROTECTED */}
          <Route element={<ProtectedRoute />}>
            <Route path="/checkout" element={<Checkout />} />

            <Route path="/wishlist" element={<Wishlist />} />

            <Route path="/success" element={<Success />} />

            <Route path="/myorder" element={<MyOrder />} />
          </Route>
        </Route>

        {/* ADMIN */}
        <Route element={<AdminRoute />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Dashboard />} />

            <Route path="books" element={<Books />} />

            <Route path="orders" element={<Orders />} />

            <Route path="users" element={<Users />} />

            <Route path="add-book" element={<AddBook />} />

            <Route path="edit-book/:id" element={<EditBook />} />
          </Route>{" "}
        </Route>
        <Route path="/admin-login" element={<AdminLogin />} />
      </Routes>
    </>
  );
}

export default App;
