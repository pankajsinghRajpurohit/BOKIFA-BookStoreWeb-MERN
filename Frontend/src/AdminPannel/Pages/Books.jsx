import React, { useEffect, useState } from "react";
import axios from "axios";
import { Pencil, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

function Books() {
  const [books, setBooks] = useState([]);
  const navigate = useNavigate();

  // FETCH BOOKS
  const fetchBooks = async () => {
    try {
      const { data } = await axios.get("http://localhost:3000/api/books");

      setBooks(data);
    } catch (error) {
      console.log(error);
    }
  };

  // DELETE BOOK
  const deleteBook = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/api/books/${id}`);

      fetchBooks();
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  return (
    <div className="w-full">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold">Books</h1>

          <p className="text-gray-500 mt-2 text-sm sm:text-base">
            Manage your books
          </p>
        </div>
      </div>

      {/* DESKTOP TABLE */}
      <div className="hidden lg:block bg-white rounded-2xl shadow-sm overflow-x-auto">
        <table className="w-full min-w-[950px]">
          <thead className="bg-gray-100">
            <tr>
              <th className="text-left p-4">Image</th>
              <th className="text-left p-4">Title</th>
              <th className="text-left p-4">Category</th>
              <th className="text-left p-4">Price</th>
              <th className="text-left p-4">Stock</th>
              <th className="text-left p-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            {books.map((book) => (
              <tr
                key={book._id}
                className="border-t hover:bg-gray-50 transition"
              >
                {/* IMAGE */}
                <td className="p-4">
                  <img
                    src={`http://localhost:3000${book.image}`}
                    alt={book.title}
                    className="w-16 h-20 object-cover rounded-lg"
                  />
                </td>

                {/* TITLE */}
                <td className="p-4 font-medium max-w-[250px]">{book.title}</td>

                {/* CATEGORY */}
                <td className="p-4">{book.category}</td>

                {/* PRICE */}
                <td className="p-4 text-green-700 font-semibold">
                  ₹{book.price}
                </td>

                {/* STOCK */}
                <td className="p-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm ${
                      book.stock > 0
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {book.stock > 0 ? `${book.stock} In Stock` : "Out of Stock"}
                  </span>
                </td>

                {/* ACTIONS */}
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    {/* EDIT */}
                    <button
                      onClick={() => navigate(`/admin/edit-book/${book._id}`)}
                      className="bg-blue-500 hover:bg-blue-600 text-white p-2 rounded-lg transition"
                    >
                      <Pencil size={18} />
                    </button>

                    {/* DELETE */}
                    <button
                      onClick={() => deleteBook(book._id)}
                      className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-lg transition"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* EMPTY */}
        {books.length === 0 && (
          <div className="p-10 text-center text-gray-500">No books found</div>
        )}
      </div>

      {/* MOBILE + TABLET CARDS */}
      <div className="grid sm:grid-cols-2 gap-5 lg:hidden">
        {books.map((book) => (
          <div key={book._id} className="bg-white rounded-2xl shadow-sm p-4">
            {/* TOP */}
            <div className="flex gap-4">
              {/* IMAGE */}
              <img
                src={`http://localhost:3000${book.image}`}
                alt={book.title}
                className="w-24 h-28 object-cover rounded-lg shrink-0"
              />

              {/* CONTENT */}
              <div className="flex-1 min-w-0">
                <h2 className="font-semibold text-lg line-clamp-2">
                  {book.title}
                </h2>

                <p className="text-gray-500 mt-2 text-sm">{book.category}</p>

                <p className="text-green-700 font-bold mt-3">₹{book.price}</p>

                <div className="mt-3">
                  <span
                    className={`px-3 py-1 rounded-full text-xs ${
                      book.stock > 0
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {book.stock > 0 ? `${book.stock} In Stock` : "Out of Stock"}
                  </span>
                </div>
              </div>
            </div>

            {/* ACTION BUTTONS */}
            <div className="flex items-center gap-3 mt-5">
              {/* EDIT */}
              <button
                onClick={() => navigate(`/admin/edit-book/${book._id}`)}
                className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-xl flex items-center justify-center gap-2 transition"
              >
                <Pencil size={18} />
                Edit
              </button>

              {/* DELETE */}
              <button
                onClick={() => deleteBook(book._id)}
                className="flex-1 bg-red-500 hover:bg-red-600 text-white py-3 rounded-xl flex items-center justify-center gap-2 transition"
              >
                <Trash2 size={18} />
                Delete
              </button>
            </div>
          </div>
        ))}

        {/* EMPTY */}
        {books.length === 0 && (
          <div className="bg-white rounded-2xl p-10 text-center text-gray-500 sm:col-span-2">
            No books found
          </div>
        )}
      </div>
    </div>
  );
}

export default Books;
