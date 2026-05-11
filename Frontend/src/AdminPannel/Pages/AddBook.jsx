import React, { useState } from "react";
import { Upload } from "lucide-react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AddBook() {
  const navigate = useNavigate();

  const [image, setImage] = useState(null);

  const [form, setForm] = useState({
    title: "",
    price: "",
    stock: "",
    category: "",
    description: "",
  });

  // 🔥 SUBMIT
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();

      formData.append("title", form.title);
      formData.append("price", form.price);
      formData.append("stock", form.stock);
      formData.append("category", form.category);
      formData.append("description", form.description);

      formData.append("image", image);

      await axios.post("http://localhost:3000/api/books", formData);

      alert("Book Added Successfully");

      navigate("/admin/books");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="w-full">
      {/* HEADER */}
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold">Add New Book</h1>

        <p className="text-gray-500 mt-2 text-sm sm:text-base">
          Upload and manage your books
        </p>
      </div>

      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl shadow-sm p-4 sm:p-6 lg:p-8"
      >
        {/* GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* TITLE */}
          <div>
            <label className="block mb-2 font-medium text-sm sm:text-base">
              Book Title
            </label>

            <input
              type="text"
              placeholder="Enter title"
              className="w-full border border-gray-300 p-3 rounded-xl outline-none focus:ring-2 focus:ring-green-600"
              value={form.title}
              onChange={(e) =>
                setForm({
                  ...form,
                  title: e.target.value,
                })
              }
            />
          </div>

          {/* PRICE */}
          <div>
            <label className="block mb-2 font-medium text-sm sm:text-base">
              Price
            </label>

            <input
              type="number"
              placeholder="Enter price"
              className="w-full border border-gray-300 p-3 rounded-xl outline-none focus:ring-2 focus:ring-green-600"
              value={form.price}
              onChange={(e) =>
                setForm({
                  ...form,
                  price: e.target.value,
                })
              }
            />
          </div>

          {/* STOCK */}
          <div>
            <label className="block mb-2 font-medium text-sm sm:text-base">
              Stock
            </label>

            <input
              type="number"
              placeholder="Enter stock"
              className="w-full border border-gray-300 p-3 rounded-xl outline-none focus:ring-2 focus:ring-green-600"
              value={form.stock}
              onChange={(e) =>
                setForm({
                  ...form,
                  stock: e.target.value,
                })
              }
            />
          </div>

          {/* CATEGORY */}
          <div>
            <label className="block mb-2 font-medium text-sm sm:text-base">
              Category
            </label>

            <input
              type="text"
              placeholder="Enter category"
              className="w-full border border-gray-300 p-3 rounded-xl outline-none focus:ring-2 focus:ring-green-600"
              value={form.category}
              onChange={(e) =>
                setForm({
                  ...form,
                  category: e.target.value,
                })
              }
            />
          </div>
        </div>

        {/* DESCRIPTION */}
        <div className="mt-6">
          <label className="block mb-2 font-medium text-sm sm:text-base">
            Description
          </label>

          <textarea
            rows="6"
            placeholder="Enter description"
            className="w-full border border-gray-300 p-3 rounded-xl outline-none focus:ring-2 focus:ring-green-600 resize-none"
            value={form.description}
            onChange={(e) =>
              setForm({
                ...form,
                description: e.target.value,
              })
            }
          />
        </div>

        {/* IMAGE */}
        <div className="mt-6">
          <label className="block mb-3 font-medium text-sm sm:text-base">
            Upload Image
          </label>

          <label className="border-2 border-dashed border-gray-300 rounded-2xl p-6 flex flex-col items-center justify-center cursor-pointer hover:border-green-600 transition">
            <Upload size={40} className="text-green-700 mb-3" />

            <p className="text-gray-600 text-sm sm:text-base text-center">
              Click to upload book image
            </p>

            {/* FILE INPUT */}
            <input
              type="file"
              className="hidden"
              onChange={(e) => setImage(e.target.files[0])}
            />
          </label>

          {/* PREVIEW */}
          {image && (
            <img
              src={URL.createObjectURL(image)}
              alt="preview"
              className="w-32 h-40 object-cover rounded-xl mt-4"
            />
          )}
        </div>

        {/* BUTTON */}
        <button
          type="submit"
          className="mt-8 w-full sm:w-auto bg-green-700 hover:bg-green-800 text-white px-8 py-3 rounded-xl transition"
        >
          Add Book
        </button>
      </form>
    </div>
  );
}

export default AddBook;
