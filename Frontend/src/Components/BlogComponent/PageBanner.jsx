import React from "react";
import { Link } from "react-router-dom";

import bannerImg from "../../assets/images/news_banner.webp";

function PageBanner() {
  return (
    <div
      className="relative h-[250px] sm:h-[320px] lg:h-[380px] bg-cover bg-center flex items-center justify-center"
      style={{
        backgroundImage: `url(${bannerImg})`,
      }}
    >
      {/* OVERLAY */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* CONTENT */}
      <div className="relative z-10 text-center text-white px-4">
        <h1 className="text-4xl sm:text-5xl lg:text-7xl font-light mb-4">
          News
        </h1>

        <div className="flex items-center justify-center gap-2 text-sm sm:text-base">
          <Link to="/" className="hover:text-green-400 transition">
            Home
          </Link>

          <span>/</span>

          <span>News </span>
        </div>
      </div>
    </div>
  );
}

export default PageBanner;
