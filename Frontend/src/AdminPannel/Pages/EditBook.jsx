import React, { useEffect, useState } from "react";
import axios from "axios";
import { Upload } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";

function EditBook() {
  const { id } = useParams();

  const navigate = useNavigate();

  const [image, setImage] = useState(null);

  const [preview, setPreview] = useState("");

  const [form, setForm] = useState({
    title: "",
    price: "",
    stock: "",
    category: "",
    description: "",
  });

  // 🔥 FETCH SINGLE BOOK
  const fetchBook = async () => {
    try {
      const { data } = await axios.get(`http://localhost:3000/api/books/${id}`);

      setForm({
        title: data.title,
        price: data.price,
        stock: data.stock,
        category: data.category,
        description: data.description,
      });

      setPreview(`http://localhost:3000${data.image}`);
    } catch (error) {
      console.log(error);
    }
  };

  // 🔥 UPDATE BOOK
  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();

      formData.append("title", form.title);
      formData.append("price", form.price);
      formData.append("stock", form.stock);
      formData.append("category", form.category);
      formData.append("description", form.description);

      // optional image
      if (image) {
        formData.append("image", image);
      }

      await axios.put(`http://localhost:3000/api/books/${id}`, formData);

      alert("Book Updated Successfully");

      navigate("/admin/books");
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchBook();
  }, []);

  return (
    <div className="w-full">
      {/* HEADER */}
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold">Edit Book</h1>

        <p className="text-gray-500 mt-2">Update your book details</p>
      </div>

      {/* FORM */}
      <form
        onSubmit={handleUpdate}
        className="bg-white rounded-2xl shadow-sm p-4 sm:p-6 lg:p-8"
      >
        {/* GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* TITLE */}
          <div>
            <label className="block mb-2 font-medium">Book Title</label>

            <input
              type="text"
              className="w-full border p-3 rounded-xl outline-none focus:ring-2 focus:ring-green-600"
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
            <label className="block mb-2 font-medium">Price</label>

            <input
              type="number"
              className="w-full border p-3 rounded-xl outline-none focus:ring-2 focus:ring-green-600"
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
            <label className="block mb-2 font-medium">Stock</label>

            <input
              type="number"
              className="w-full border p-3 rounded-xl outline-none focus:ring-2 focus:ring-green-600"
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
            <label className="block mb-2 font-medium">Category</label>

            <input
              type="text"
              className="w-full border p-3 rounded-xl outline-none focus:ring-2 focus:ring-green-600"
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
          <label className="block mb-2 font-medium">Description</label>

          <textarea
            rows="6"
            className="w-full border p-3 rounded-xl outline-none focus:ring-2 focus:ring-green-600 resize-none"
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
          <label className="block mb-3 font-medium">Upload New Image</label>

          <label className="border-2 border-dashed border-gray-300 rounded-2xl p-6 flex flex-col items-center justify-center cursor-pointer hover:border-green-600 transition">
            <Upload size={40} className="text-green-700 mb-3" />

            <p className="text-gray-600 text-center">
              Click to upload new image
            </p>

            <input
              type="file"
              className="hidden"
              onChange={(e) => {
                setImage(e.target.files[0]);

                setPreview(URL.createObjectURL(e.target.files[0]));
              }}
            />
          </label>

          {/* PREVIEW */}
          {preview && (
            <img
              src={preview}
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
          Update Book
        </button>
      </form>
    </div>
  );
}

export default EditBook;
