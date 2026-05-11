import React, { useState, useEffect } from "react";

import ProductCardReal from "../Components/HomeComponent/ProductCardReal";
import axios from "axios";
import { useSearch } from "../Context/SearchContext";

function Shop() {
  const [price, setPrice] = useState([0, 359]);
  const [books, setBooks] = useState([]);
  const { search } = useSearch();
  //  FETCH DATA FROM BACKEND
  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const { data } = await axios.get("http://localhost:3000/api/books");
        setBooks(data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchBooks();
  }, []);
  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <div className="bg-[#fefefe] py-10">
      <div className="max-w-7xl mx-auto px-6">
        {/* TITLE */}
        <div className="text-center mb-10">
          <p className="text-sm text-gray-500 mb-2">Home / Products</p>
          <h1 className="text-4xl font-serif">Products</h1>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* SIDEBAR (UNCHANGED) */}
          <div className="lg:col-span-1">
            {/* CATEGORY */}
            <div className="mb-8">
              <h3 className="font-medium mb-4 border-b pb-2">
                Product categories
              </h3>

              <ul className="space-y-2 text-sm text-gray-600">
                <li>Books (28)</li>
                <li>Books New (28)</li>
                <li>Family (7)</li>
                <li>Fantasy (7)</li>
                <li>Fiction (28)</li>
                <li>Horror (7)</li>
              </ul>
            </div>

            {/* AVAILABILITY */}
            <div className="mb-8">
              <h3 className="font-medium mb-4 border-b pb-2">Availability</h3>

              <label className="flex items-center gap-2 text-sm mb-2">
                <input type="checkbox" /> In stock (27)
              </label>

              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" /> Out of stock (2)
              </label>
            </div>

            {/* PRICE */}
            <div className="mb-8">
              <h3 className="font-medium mb-4 border-b pb-2">Price</h3>

              <input
                type="range"
                min="0"
                max="359"
                value={price[1]}
                onChange={(e) => setPrice([0, Number(e.target.value)])}
                className="w-full"
              />

              <div className="flex justify-between mt-2 text-sm">
                <span>$0</span>
                <span>${price[1]}</span>
              </div>
            </div>

            {/* FORMAT */}
            <div className="mb-8">
              <h3 className="font-medium mb-4 border-b pb-2">Format</h3>

              <label className="flex items-center gap-2 text-sm mb-2">
                <input type="checkbox" /> Audio cd (28)
              </label>

              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" /> Ebook (28)
              </label>
            </div>

            {/* BRAND */}
            <div>
              <h3 className="font-medium mb-4 border-b pb-2">Brand</h3>

              <label className="flex items-center gap-2 text-sm mb-2">
                <input type="checkbox" /> Bokifa
              </label>

              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" /> Other
              </label>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="lg:col-span-3">
            {/* TOP BAR */}
            <div className="flex justify-between items-center mb-6">
              <p className="text-sm text-gray-600">{books.length} products</p>

              <select className="border px-3 py-2 text-sm rounded">
                <option>Sort by Alphabetical A-Z</option>
              </select>
            </div>

            {/* GRID */}
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
              {filteredBooks.map((item) => (
                <ProductCardReal key={item._id} product={item} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Shop;
