import React from "react";
import bannerBg from "../../assets/images/bg_banner.webp";

function Banner() {
  return (
    <div className="px-4 lg:px-8 py-10">
      {/* CONTAINER */}
      <div
        className="relative rounded-2xl overflow-hidden bg-cover bg-center"
        style={{
          backgroundImage: `url(${bannerBg})`,
        }}
      >
        <div className="absolute inset-0 bg-black/20"></div>

        {/* CONTENT */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-16 lg:py-24">
          <div className="max-w-xl text-white">
            <p className="text-green-400 mb-3 font-medium">Best Collection.</p>

            <h2 className="text-3xl sm:text-4xl lg:text-6xl font-serif leading-tight mb-4">
              TOP FAVOURITE <br /> THRILLER STORIES
            </h2>

            <p className="text-gray-200 mb-6">
              Find our take on the best books of all time.
            </p>

            <button className="bg-white text-black px-6 py-3 rounded-full font-medium hover:bg-gray-200 transition flex items-center gap-2">
              Discover Now →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Banner;
