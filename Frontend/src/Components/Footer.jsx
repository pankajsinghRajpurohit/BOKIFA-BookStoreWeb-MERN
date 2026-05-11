import React from "react";
import { FaFacebookF, FaInstagram, FaXTwitter } from "react-icons/fa6";
import logo from "../assets/images/logo.webp"; // 👈 your logo

function Footer() {
  return (
    <div className="bg-[#f7f5f2] pt-12">
      {/* NEWSLETTER */}
      <div className="max-w-7xl mx-auto px-6 pb-10 border-b">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
          {/* LEFT */}
          <h2 className="text-3xl lg:text-4xl font-serif">Stay in the know</h2>

          {/* CENTER TEXT */}
          <p className="text-gray-600 text-center lg:text-left max-w-md">
            Subscribe to our newsletter and stay updated on latest offers,
            discounts and events near you.
          </p>

          {/* INPUT */}
          <div className="flex items-center bg-gray-200 rounded-full overflow-hidden w-full lg:w-[350px]">
            <input
              type="text"
              placeholder="Email id"
              className="bg-transparent px-4 py-2 w-full outline-none text-sm"
            />
            <button className="px-5 py-2 text-green-700 font-medium">
              Subscribe →
            </button>
          </div>

          {/* SOCIAL */}
          <div className="flex gap-3">
            <div className="w-10 h-10 bg-blue-500 text-white flex items-center justify-center rounded-full">
              <FaFacebookF size={18} />
            </div>
            <div className="w-10 h-10 bg-black text-white flex items-center justify-center rounded-full">
              X
            </div>
            <div className="w-10 h-10 bg-purple-500 text-white flex items-center justify-center rounded-full">
              <FaInstagram size={18} />
            </div>
          </div>
        </div>
      </div>

      {/* MAIN FOOTER */}
      <div className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-2 lg:grid-cols-5 gap-8">
        {/* LOGO + INFO */}
        <div className="lg:col-span-1">
          <img src={logo} alt="logo" className="w-32 mb-4" />

          <p className="text-gray-600 text-sm mb-4">
            Bokifa draws book lovers of all ages into a community, engage with
            booklovers and meet their favourite literary personalities.
          </p>

          <p className="text-lg text-yellow-600 font-semibold mb-2">
            +(84) - 1800 - 4635
          </p>

          <p className="text-sm text-gray-600">contact@example.com</p>
        </div>

        {/* CATEGORY */}
        <div>
          <h4 className="font-medium mb-4 border-b pb-2">Category</h4>
          <ul className="space-y-2 text-sm text-gray-600">
            <li>Action Books</li>
            <li>Comedy</li>
            <li>Drama</li>
            <li>Horror</li>
            <li>Kids Books</li>
            <li>Top 50 Books</li>
          </ul>
        </div>

        {/* USEFUL LINKS */}
        <div>
          <h4 className="font-medium mb-4 border-b pb-2">Useful links</h4>
          <ul className="space-y-2 text-sm text-gray-600">
            <li>Secure Shopping</li>
            <li>Privacy Policy</li>
            <li>Terms of Use</li>
            <li>Shipping Policy</li>
            <li>Returns Policy</li>
            <li>Payment Option</li>
          </ul>
        </div>

        {/* EXPLORE */}
        <div>
          <h4 className="font-medium mb-4 border-b pb-2">Explore</h4>
          <ul className="space-y-2 text-sm text-gray-600">
            <li>About us</li>
            <li>Store Locator</li>
            <li>Kids Club</li>
            <li>Blogs</li>
          </ul>
        </div>

        {/* CONTACT */}
        <div>
          <h4 className="font-medium mb-4 border-b pb-2">Get in touch</h4>
          <ul className="space-y-2 text-sm text-gray-600">
            <li>Careers</li>
            <li>Become a Franchisee</li>
            <li>Contact Us</li>
          </ul>
        </div>
      </div>

      {/* BOTTOM LINE */}
      <div className="border-t mt-6"></div>
    </div>
  );
}

export default Footer;
