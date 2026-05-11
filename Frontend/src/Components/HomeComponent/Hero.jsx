import React from "react";
import heroBg from "../../assets/images/homepage1.webp";
import badgeImg from "../../assets/images/saleimg.avif"; // 👈 your 15% shape image

function Hero() {
  return (
    <div className="w-full">
      {/* HERO */}
      <div
        className="relative bg-no-repeat bg-cover bg-center"
        style={{
          backgroundImage: `url(${heroBg})`,
        }}
      >
        <div className="max-w-7xl mx-auto px-6 py-20 lg:py-28 flex items-center">
          {/* LEFT CONTENT */}
          <div className="max-w-xl">
            <p className="text-green-600 mb-3">A brand new series.</p>

            <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold leading-tight mb-4">
              THE WORLD OF <br /> YOUNG ADULT BOOKS
            </h1>

            <p className="text-gray-600 mb-6">
              Save up to 15% on new releases.
            </p>

            <button className="bg-white px-6 py-3 rounded-full shadow hover:bg-gray-100 transition">
              Discover Now →
            </button>
          </div>

          {/* ROTATING BADGE (IMAGE) */}
          <div className="hidden md:block absolute left-[40%] top-1/2 -translate-y-1/2">
            <div className="relative w-28 h-28 animate-spin-slow">
              <img
                src={badgeImg}
                alt="15% off"
                className="w-full h-full object-contain"
              />
            </div>

            <span className="absolute inset-0 flex items-center justify-center text-white font-bold text-lg">
              15% OFF
            </span>
          </div>
        </div>
      </div>

      {/* STATS BAR */}
      <div className="bg-[#f3f3f3] overflow-hidden">
        <div className="flex whitespace-nowrap animate-marquee py-4 text-sm font-medium">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex gap-10 px-10">
              <p>⭐ 1,258 authors</p>
              <p>⭐ 20,898 books sold</p>
              <p>⭐ 97% happy customer</p>
              <p>⭐ 15,254 total books</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Hero;
