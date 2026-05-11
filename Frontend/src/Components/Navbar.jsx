import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Menu,
  X,
  Search,
  Heart,
  ShoppingBag,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import logo from "../assets/images/logo.webp";

import { useCart } from "../Context/CartContext";
import { useWishlist } from "../Context/WishlistContext";
import { useAuth } from "../Context/AuthContext";
import { useSearch } from "../Context/SearchContext";

function Navbar() {
  const navigate = useNavigate();

  const { cart } = useCart();
  const { wishlist } = useWishlist();
  const { user, logout } = useAuth();
  const { search, setSearch } = useSearch();

  const [mobileMenu, setMobileMenu] = useState(false);
  const [pageDropdown, setPageDropdown] = useState(false);

  const totalItems = cart.reduce((acc, item) => acc + item.qty, 0);

  return (
    <>
      {/* ================= TOP OFFER BAR ================= */}
      <div className="bg-green-950 text-white text-sm">
        <div className="max-w-7xl mx-auto px-4 h-12 flex items-center justify-between">
          <ChevronLeft size={18} className="hidden md:block cursor-pointer" />

          <p className="text-center flex-1 text-xs sm:text-sm md:text-base">
            All books at least 50% off list prices every day
          </p>

          <ChevronRight size={18} className="hidden md:block cursor-pointer" />
        </div>
      </div>

      {/* ================= DESKTOP NAVBAR ================= */}
      <div className="hidden lg:block border-b sticky top-0 z-50 bg-white border-gray-200">
        {/* TOP */}
        <div className="max-w-8xl mx-auto px-6 py-7 flex items-center justify-between gap-6 border-b border-gray-200">
          {/* LOGO */}
          <Link to="/" className="text-5xl font-bold text-green-800">
            <img src={logo} alt="logo" />
          </Link>

          {/* SEARCH */}
          <div className="flex-1 flex items-center max-w-3xl">
            <input
              type="text"
              placeholder="Search books..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);

                if (window.location.pathname !== "/shop") {
                  navigate("/shop");
                }
              }}
              className="w-full bg-gray-100 rounded-l-full px-6 py-4 outline-none"
            />

            <button
              onClick={() => {
                if (window.location.pathname !== "/shop") {
                  navigate("/shop");
                }
              }}
              className="bg-green-700 hover:bg-green-800 text-white px-10 py-4 rounded-r-full flex items-center gap-2 font-medium"
            >
              <Search size={18} />
              Search
            </button>
          </div>

          {/* RIGHT */}
          <div className="flex items-center gap-5 text-sm">
            <Link to="/myorder" className="hover:text-emerald-600">
              My Orders
            </Link>

            {/* ADMIN */}
            <button
              className="bg-black text-white px-4 py-2 rounded-lg"
              onClick={() => {
                const adminToken = localStorage.getItem("adminToken");

                if (adminToken) {
                  navigate("/admin");
                } else {
                  navigate("/admin-login");
                }
              }}
            >
              Admin Panel
            </button>

            {/* LOGIN / LOGOUT */}
            <div>
              {user ? (
                <button
                  onClick={logout}
                  className="bg-red-400 text-white px-4 py-2 rounded"
                >
                  Logout
                </button>
              ) : (
                <Link to="/auth">Login / Signup</Link>
              )}
            </div>

            {/* WISHLIST */}
            <Link to="/wishlist" className="relative cursor-pointer">
              <Heart size={22} />

              <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                {wishlist.length}
              </span>
            </Link>

            {/* CART */}
            <Link to="/cart" className="relative cursor-pointer">
              <ShoppingBag size={22} />

              <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            </Link>
          </div>
        </div>

        {/* MENU */}
        <div className="max-w-8xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-10 font-medium text-lg">
            <Link to="/" className="text-green-700">
              Home
            </Link>

            <Link to="/shop">Shop</Link>

            <Link to="/blogs">Blogs</Link>

            {/* PAGES */}
            <div className="relative group">
              <button className="flex items-center gap-1">
                Pages <ChevronDown size={17} />
              </button>

              <div className="absolute top-10 left-0 bg-white shadow-lg rounded-lg w-52 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                <ul className="py-2">
                  <li className="px-5 py-2 hover:bg-gray-100">
                    {" "}
                    <Link to="/about">About Us</Link>
                  </li>
                  <li className="px-5 py-2 hover:bg-gray-100">
                    <Link to="/contact">Contact Us</Link>
                  </li>
                  <li className="px-5 py-2 hover:bg-gray-100">
                    <Link to="/team">Our Teams</Link>
                  </li>
                  <li className="px-5 py-2 hover:bg-gray-100">
                    <Link to="/faq">Faq`s </Link>
                  </li>
                </ul>
              </div>
            </div>

            <Link to="/contact">Contact</Link>
          </div>

          <p className="font-medium">
            Need help? Call Us:
            <span className="font-bold"> +84 2500 888 33</span>
          </p>
        </div>
      </div>

      {/* ================= MOBILE NAVBAR ================= */}
      <div className="lg:hidden border-b border-gray-200">
        {/* LOGO */}
        <div className="bg-white m-auto w-[50%] py-5">
          <div className="text-center text-5xl font-bold text-green-800">
            <img src={logo} alt="logo" />
          </div>
        </div>

        {/* BOTTOM */}
        <div className="px-4 h-16 flex items-center justify-between">
          {/* LEFT */}
          <div className="flex items-center gap-4">
            <button onClick={() => setMobileMenu(true)}>
              <Menu size={28} />
            </button>

            {/* SEARCH ICON */}
            <Search
              size={24}
              className="cursor-pointer"
              onClick={() => {
                setMobileMenu(true);

                if (window.location.pathname !== "/shop") {
                  navigate("/shop");
                }
              }}
            />
          </div>

          {/* RIGHT */}
          <div className="flex items-center gap-5">
            {/* WISHLIST */}
            <Link to="/wishlist" className="relative">
              <Heart size={22} />

              <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                {wishlist.length}
              </span>
            </Link>

            {/* CART */}
            <Link to="/cart" className="relative">
              <ShoppingBag size={22} />

              <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* ================= MOBILE MENU ================= */}
      <div
        className={`fixed top-0 right-0 h-full w-72 bg-white shadow-xl z-50 transform transition-transform duration-300 ${
          mobileMenu ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* HEADER */}
        <div className="flex items-center justify-between px-5 h-16 border-b">
          <h2 className="font-bold text-xl">Menu</h2>

          <button onClick={() => setMobileMenu(false)}>
            <X size={24} />
          </button>
        </div>

        {/* SEARCH BAR */}
        <div className="p-5 border-b">
          <div className="flex items-center bg-gray-100 rounded-full overflow-hidden">
            <input
              type="text"
              placeholder="Search books..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);

                if (window.location.pathname !== "/shop") {
                  navigate("/shop");
                }
              }}
              className="w-full bg-transparent px-4 py-3 outline-none text-sm"
            />

            <button
              onClick={() => {
                setMobileMenu(false);

                if (window.location.pathname !== "/shop") {
                  navigate("/shop");
                }
              }}
              className="bg-green-700 text-white px-4 py-3"
            >
              <Search size={18} />
            </button>
          </div>
        </div>

        {/* LINKS */}
        <div className="p-5 space-y-5 text-lg font-medium">
          <Link to="/" onClick={() => setMobileMenu(false)} className="block">
            Home
          </Link>

          <Link
            to="/shop"
            onClick={() => setMobileMenu(false)}
            className="block"
          >
            Shop
          </Link>

          <Link
            to="/blogs"
            onClick={() => setMobileMenu(false)}
            className="block"
          >
            Blogs
          </Link>

          {/* PAGES */}
          <div>
            <button
              onClick={() => setPageDropdown(!pageDropdown)}
              className="flex items-center justify-between w-full"
            >
              Pages <ChevronDown size={18} />
            </button>

            {pageDropdown && (
              <div className="mt-3 flex flex-col ml-4 space-y-3 text-base text-gray-600">
                <Link to="/about">About Us</Link>
                <Link to="/contact">Contact Us</Link>
                <Link to="/team">Our Teams</Link>
                <Link to="/faq">Faq`s </Link>
              </div>
            )}
          </div>

          {/* MY ORDERS */}
          <Link
            to="/myorder"
            onClick={() => setMobileMenu(false)}
            className="block"
          >
            My Orders
          </Link>

          {/* CONTACT */}
          <Link
            to="/contact"
            onClick={() => setMobileMenu(false)}
            className="block"
          >
            Contact
          </Link>

          {/* LOGIN / LOGOUT */}
          <div className="pt-4 border-t">
            {user ? (
              <button
                onClick={() => {
                  logout();
                  setMobileMenu(false);
                }}
                className="text-red-500"
              >
                Logout
              </button>
            ) : (
              <Link
                to="/auth"
                onClick={() => setMobileMenu(false)}
                className="block"
              >
                Login / Signup
              </Link>
            )}

            <div className="mt-5">
              <button
                className="bg-black text-white px-4 py-2 rounded-lg"
                onClick={() => {
                  const adminToken = localStorage.getItem("adminToken");

                  setMobileMenu(false);

                  if (adminToken) {
                    navigate("/admin");
                  } else {
                    navigate("/admin-login");
                  }
                }}
              >
                Admin Panel
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* OVERLAY */}
      {mobileMenu && (
        <div
          onClick={() => setMobileMenu(false)}
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
        />
      )}
    </>
  );
}

export default Navbar;
