import ProductCard from "./ProductCardReal";
import { useState, useEffect } from "react";
import axios from "axios";

function ProductSection2() {
  const [books, setBooks] = useState([]);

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
  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl lg:text-3xl font-bold">
          current bestselling Books
        </h2>

        <button className="border px-4 py-2 rounded-full">Browse All →</button>
      </div>

      {/* GRID */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {books.slice(6, 12).map((item) => (
          <ProductCard key={item._id} product={item} />
        ))}
      </div>
    </div>
  );
}

export default ProductSection2;
