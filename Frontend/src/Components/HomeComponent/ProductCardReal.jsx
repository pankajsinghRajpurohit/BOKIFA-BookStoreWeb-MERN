import { Heart, Eye } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useWishlist } from "../../Context/WishlistContext";
import { useCart } from "../../Context/CartContext";

function ProductCard({ product }) {
  const navigate = useNavigate();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { addToCart } = useCart();
  return (
    <div
      onClick={() => navigate(`/shop/${product._id}`)}
      className="group relative bg-white rounded-xl p-4 shadow-sm hover:shadow-lg transition duration-300"
    >
      {/* IMAGE */}
      <div className="relative overflow-hidden rounded-lg">
        <img
          src={`http://localhost:3000${product.image}`}
          alt={product.title}
          className="w-full h-64 object-cover rounded-lg"
        />

        {/* BADGE */}
        <span className="absolute top-3 left-3 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
          -15%
        </span>

        {/* HOVER ICONS */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 translate-x-5 group-hover:translate-x-0 transition duration-300">
          <button
            onClick={(e) => {
              e.stopPropagation(); // important (prevent card click)
              toggleWishlist(product);

              console.log("clicked");
            }}
            className="bg-white p-2 rounded-full shadow cursor-pointer"
          >
            <span className={isInWishlist(product._id) ? "text-red-500" : ""}>
              ♥
            </span>
          </button>
          <button className="bg-white p-2 rounded-full shadow">
            <Eye size={16} />
          </button>
        </div>
      </div>

      {/* CONTENT */}
      <div className="mt-4 text-center">
        <h3 className="text-sm font-medium line-clamp-2">{product.title}</h3>

        <p className="text-xs text-gray-500 mt-1">Ap Bokifa</p>

        {/* PRICE */}
        <p className="text-green-700 font-bold mt-2">${product.price}</p>

        {/* ADD TO CART (FIXED POSITION BELOW PRICE) */}
        <div className="overflow-hidden">
          <button className="mt-3 w-full bg-green-700 text-white py-2 rounded-full opacity-0 group-hover:opacity-100 translate-y-5 group-hover:translate-y-0 transition duration-300">
            + Add To Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
