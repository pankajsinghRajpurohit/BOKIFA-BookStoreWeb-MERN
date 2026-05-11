import React from "react";

// 👇 import your images
import img1 from "../../assets/images/news_1.webp";
import img2 from "../../assets/images/news_2.webp";
import img3 from "../../assets/images/news_3.webp";

const news = [
  {
    id: 1,
    title: "Behind the Scenes with Author Victoria Aveyard",
    image: img1,
  },
  {
    id: 2,
    title: "5 Attractive Bookstore WordPress Themes",
    image: img2,
  },
  {
    id: 3,
    title: "Top 10 Books to Make It a Great Year",
    image: img3,
  },
];

function News() {
  return (
    <div className="py-14 bg-[#f7f5f2]">
      <div className="max-w-7xl mx-auto px-6">
        {/* HEADER */}
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-3xl lg:text-4xl font-serif">News & events</h2>

          <button className="border px-4 py-2 rounded-full text-sm hover:bg-gray-100 transition">
            Browse All →
          </button>
        </div>

        {/* GRID */}
        <div className="grid md:grid-cols-3 gap-6">
          {news.map((item) => (
            <div key={item.id} className="group cursor-pointer">
              {/* IMAGE */}
              <div className="overflow-hidden rounded-xl">
                <img
                  src={item.image}
                  alt=""
                  className="w-full h-[220px] object-cover transition duration-500 group-hover:scale-110"
                />
              </div>

              {/* META */}
              <p className="text-xs text-gray-500 mt-3">
                IN{" "}
                <span className="text-green-600 font-medium">
                  TIPS & TRICKS
                </span>{" "}
                / OCT 24, 2024 / BY HA EI
              </p>

              {/* TITLE */}
              <h3 className="mt-2 text-lg font-serif transition duration-300 group-hover:text-green-700">
                {item.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default News;
