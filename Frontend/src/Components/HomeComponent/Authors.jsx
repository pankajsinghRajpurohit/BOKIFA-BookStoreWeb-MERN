import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import img1 from "../../assets/images/author1.webp";
import img2 from "../../assets/images/author2.webp";
import img3 from "../../assets/images/author3.webp";
import img4 from "../../assets/images/author4.webp";
import img5 from "../../assets/images/author5.webp";
import img6 from "../../assets/images/author6.webp";
import img7 from "../../assets/images/author7.webp";
import img8 from "../../assets/images/author8.webp";

const authors = [
  { id: 1, name: "Aubrie Butler", image: img1 },
  { id: 2, name: "Matias Casey", image: img2 },
  { id: 3, name: "Melany Rodriguez", image: img3 },
  { id: 4, name: "Camelia Doe", image: img4 },
  { id: 5, name: "Melany Rodriguez", image: img5 },
  { id: 6, name: "Johan Sanford", image: img6 },
  { id: 7, name: "Joe Knight", image: img7 },
  { id: 8, name: "Summer Chandler", image: img8 },
];

function Authors() {
  return (
    <div className="py-14 bg-[#f7f5f2]">
      <div className="max-w-7xl mx-auto px-6">
        {/* TITLE */}
        <h2 className="text-center text-3xl lg:text-4xl font-serif mb-10">
          Featured authors
        </h2>

        {/* SLIDER */}
        <Swiper
          modules={[Navigation]}
          navigation
          spaceBetween={20}
          slidesPerView={2}
          breakpoints={{
            640: { slidesPerView: 3 },
            768: { slidesPerView: 4 },
            1024: { slidesPerView: 6 },
            1280: { slidesPerView: 7 },
          }}
        >
          {authors.map((author) => (
            <SwiperSlide key={author.id}>
              <div className="flex flex-col items-center text-center group cursor-pointer">
                {/* IMAGE */}
                <div className="w-24 h-24 rounded-full overflow-hidden mb-3 border-2 border-transparent group-hover:border-green-500 transition">
                  <img
                    src={author.image}
                    alt={author.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                  />
                </div>

                {/* NAME */}
                <p className="text-sm font-medium text-gray-700 group-hover:text-green-700 transition">
                  {author.name}
                </p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}

export default Authors;
