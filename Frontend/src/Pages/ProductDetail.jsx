import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { useCart } from "../Context/CartContext";
import { useWishlist } from "../Context/WishlistContext";

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [format, setFormat] = useState("");

  // 🔥 Fetch book from backend
  useEffect(() => {
    const fetchBook = async () => {
      try {
        const { data } = await axios.get(
          `http://localhost:3000/api/books/${id}`,
        );

        setProduct(data);
        setFormat(data.formats?.[0] || "");
      } catch (error) {
        console.log("Error fetching product:", error);
      }
    };

    fetchBook();
  }, [id]);

  // Loading state
  if (!product) {
    return <p className="text-center py-20">Loading...</p>;
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <div className="grid lg:grid-cols-2 gap-10">
        {/* LEFT IMAGE */}
        <div>
          <div className="rounded-xl overflow-hidden">
            <img
              src={`http://localhost:3000${product.image}`}
              alt={product.title}
              className="w-full"
            />
          </div>

          <div className="mt-4">
            <img
              src={`http://localhost:3000${product.image}`}
              alt=""
              className="w-20 h-24 border rounded cursor-pointer"
            />
          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div>
          <h1 className="text-2xl font-serif mb-2">{product.title}</h1>

          <p className="text-yellow-500 text-sm mb-1">★★★★★ (1)</p>

          {/* ✅ Stock Fix */}
          <p className="text-green-600 text-sm mb-3">
            {product.isInStock ? "In stock" : "Out of stock"}
          </p>

          <p className="text-2xl font-bold text-green-700 mb-4">
            ₹{product.price}
          </p>

          <p className="text-gray-600 text-sm mb-6">{product.description}</p>

          {/* FORMAT */}
          <div className="mb-5">
            <p className="text-sm font-medium mb-2">FORMAT:</p>

            <div className="flex gap-2 flex-wrap">
              {product.formats?.map((item) => (
                <button
                  key={item}
                  onClick={() => setFormat(item)}
                  className={`px-4 py-2 border text-sm ${
                    format === item
                      ? "border-black bg-gray-100"
                      : "border-gray-300"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* QTY */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center border rounded">
              <button
                onClick={() => setQty(qty > 1 ? qty - 1 : 1)}
                className="px-3 py-2"
              >
                -
              </button>

              <span className="px-4">{qty}</span>

              <button onClick={() => setQty(qty + 1)} className="px-3 py-2">
                +
              </button>
            </div>

            {/* ADD TO CART */}
            <button
              onClick={() => {
                addToCart(product, qty, format);
                navigate("/cart");
              }}
              className="bg-green-700 text-white px-6 py-2 rounded-full"
            >
              Add To Cart
            </button>

            {/* BUY NOW */}
            <button className="bg-green-800 text-white px-6 py-2 rounded-full">
              Buy It Now
            </button>

            {/* WISHLIST */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                toggleWishlist(product);
              }}
              className="bg-white p-2 rounded-full shadow"
            >
              <span className={isInWishlist(product._id) ? "text-red-500" : ""}>
                ♥
              </span>
            </button>
          </div>

          {/* EXTRA */}
          <div className="flex gap-6 text-sm text-gray-600 mb-6">
            <p>♡ Add To Wishlist</p>
            <p>⇄ Add To Compare</p>
          </div>

          {/* INFO */}
          <div className="text-sm text-gray-600 space-y-2 mb-6">
            <p>✔ 2 years warranty</p>
            <p>✔ Delivery time: 1-2 business days</p>
            <p>✔ Free 90 days return</p>
          </div>

          {/* PAYMENT */}
          <div className="bg-gray-100 p-4 rounded">
            <p className="text-sm font-medium mb-2">PAYMENT OPTIONS</p>
            <div className="flex gap-3 text-xs">
              <span>Stripe</span>
              <span>Gpay</span>
              <span>Paypal</span>
            </div>
          </div>

          {/* CATEGORY + TAGS */}
          <div className="mt-6 text-sm text-gray-600">
            <p>Category: {product.category}</p>
            <p>Tags: {product.tags?.join(", ")}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
