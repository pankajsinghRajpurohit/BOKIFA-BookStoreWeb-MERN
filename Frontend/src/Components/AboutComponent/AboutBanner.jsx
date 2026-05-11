import React from "react";
import { Link } from "react-router-dom";

import aboutBanner from "../../assets/images/bg_about.webp";

function AboutBanner() {
  return (
    <div
      className="relative h-[250px] sm:h-[320px] lg:h-[380px] bg-cover bg-center flex items-center justify-center"
      style={{
        backgroundImage: `url(${aboutBanner})`,
      }}
    >
      {/* OVERLAY */}
      <div className="absolute inset-0 bg-black/45"></div>

      {/* CONTENT */}
      <div className="relative z-10 text-center text-white px-4">
        {/* TITLE */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">
          About Us
        </h1>

        {/* BREADCRUMB */}
        <div className="flex items-center justify-center gap-2 text-sm">
          <Link to="/" className="hover:text-emerald-400 transition">
            Home
          </Link>

          <span>/</span>

          <span>About Us</span>
        </div>
      </div>
    </div>
  );
}

export default AboutBanner;
