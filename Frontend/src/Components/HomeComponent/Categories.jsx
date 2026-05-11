import React from "react";

// 👇 import your images
import fantasy from "../../assets/images/collection_8.png";
import horror from "../../assets/images/collection1.webp";
import family from "../../assets/images/collection2.png";
import fiction from "../../assets/images/collection_3.webp";
import romance from "../../assets/images/collection_4.webp";
import kids from "../../assets/images/collection_5.webp";
import history from "../../assets/images/collection_6.png";
import biography from "../../assets/images/collection_7.webp";

const categories = [
  { id: 1, name: "Fantasy", image: fantasy },
  { id: 2, name: "Horror", image: horror },
  { id: 3, name: "Family", image: family },
  { id: 4, name: "Fiction", image: fiction },
  { id: 5, name: "Romance", image: romance },
  { id: 6, name: "Kids", image: kids },
  { id: 7, name: "History", image: history },
  { id: 8, name: "Biography", image: biography },
];

function Categories() {
  return (
    <div className="bg-[#f7f5f2] py-12">
      <div className="max-w-7xl mx-auto px-6">
        {/* HEADER */}
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-3xl lg:text-4xl font-serif">Top categories</h2>

          <button className="border px-5 py-2 rounded-full text-sm hover:bg-gray-100 transition">
            Browse All →
          </button>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-6">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="group bg-white border border-gray-200 rounded-xl p-6 flex flex-col items-center justify-center text-center hover:shadow-md transition cursor-pointer"
            >
              {/* IMAGE */}
              <img
                src={cat.image}
                alt={cat.name}
                className="w-16 h-16 object-contain mb-4 group-hover:scale-110 transition duration-300"
              />

              {/* NAME */}
              <p className="font-medium text-gray-700">{cat.name}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Categories;
