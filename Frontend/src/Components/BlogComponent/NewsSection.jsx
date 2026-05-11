import React, { useState } from "react";
import { ArrowRight } from "lucide-react";

import blog1 from "../../assets/images/news_1.webp";
import blog2 from "../../assets/images/news_2.webp";
import blog3 from "../../assets/images/news_3.webp";
import blog4 from "../../assets/images/news_4.webp";
import blog5 from "../../assets/images/news_5.webp";
import blog6 from "../../assets/images/news_3.webp";
import blog7 from "../../assets/images/news_2.webp";
import blog8 from "../../assets/images/news_4.webp";

function NewsSection() {
  // BLOG DATA
  const blogs = [
    {
      id: 1,
      image: blog1,
      title: "Behind the Scenes with Author Victoria Aveyard",
      date: "October 24, 2024",
    },
    {
      id: 2,
      image: blog2,
      title: "5 Attractive Bookstore WordPress Themes",
      date: "October 24, 2024",
    },
    {
      id: 3,
      image: blog3,
      title: "Top 10 Books to Make It a Great Yeargh",
      date: "October 24, 2024",
    },
    {
      id: 4,
      image: blog4,
      title: "Best Horror Books You Must Read This Year",
      date: "October 24, 2024",
    },
    {
      id: 5,
      image: blog5,
      title: "How Reading Books Changes Your Life",
      date: "October 24, 2024",
    },
    {
      id: 6,
      image: blog6,
      title: "Most Popular Fiction Books in 2024",
      date: "October 24, 2024",
    },
    {
      id: 7,
      image: blog7,
      title: "Books That Every Student Should Read",
      date: "October 24, 2024",
    },
    {
      id: 8,
      image: blog8,
      title: "Best Book Cafes Around The World",
      date: "October 24, 2024",
    },
  ];

  // PAGINATION
  const [currentPage, setCurrentPage] = useState(1);

  const cardsPerPage = 6;

  const lastIndex = currentPage * cardsPerPage;
  const firstIndex = lastIndex - cardsPerPage;

  const currentBlogs = blogs.slice(firstIndex, lastIndex);

  const totalPages = Math.ceil(blogs.length / cardsPerPage);

  return (
    <div className="max-w-7xl mx-auto px-5 py-14">
      {/* TITLE */}
      <h2 className="text-3xl sm:text-4xl font-medium mb-10">News</h2>

      {/* BLOG GRID */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {currentBlogs.map((item) => (
          <div key={item.id} className="group">
            {/* IMAGE */}
            <div className="relative overflow-hidden rounded-2xl">
              <img
                src={item.image}
                alt=""
                className="w-full h-[250px] object-cover group-hover:scale-105 transition duration-500"
              />

              {/* ARROW BUTTON */}
              <button className="absolute bottom-4 right-4 bg-white w-12 h-12 rounded-full flex items-center justify-center shadow-md hover:bg-green-700 hover:text-white transition">
                <ArrowRight size={18} />
              </button>
            </div>

            {/* CONTENT */}
            <div className="pt-5">
              <h3 className="text-2xl leading-tight hover:text-green-700 transition cursor-pointer">
                {item.title}
              </h3>

              <p className="text-gray-500 mt-5 text-sm">{item.date}</p>

              <p className="text-gray-600 mt-4 leading-8">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
                enim ad minim veniam, quis nostrud exercitation ullamco laboris
                nisi...
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* PAGINATION */}
      <div className="flex justify-center items-center gap-4 mt-14">
        {[...Array(totalPages)].map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentPage(index + 1)}
            className={`w-11 h-11 rounded-full border transition ${
              currentPage === index + 1
                ? "bg-green-700 text-white border-green-700"
                : "bg-white hover:bg-green-700 hover:text-white"
            }`}
          >
            {index + 1}
          </button>
        ))}
      </div>
    </div>
  );
}

export default NewsSection;
