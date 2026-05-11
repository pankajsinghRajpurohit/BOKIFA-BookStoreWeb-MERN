import { useCart } from "../Context/CartContext";
import { useNavigate } from "react-router-dom";
function CartPage() {
  const { cart, removeFromCart, updateQty } = useCart();
  const navigate = useNavigate();
  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-2xl mb-6">Your Cart</h1>

      {cart.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        cart.map((item) => (
          <div
            key={`${item.product}-${item.format}`}
            className="flex gap-4 mb-4 border p-4 items-center"
          >
            {/* IMAGE */}
            <img src={`http://localhost:3000${item.image}`} className="w-20" />
            {/* INFO */}
            <div>
              <h3>{item.title}</h3>
              <p>${item.price}</p>
            </div>

            {/* QTY CONTROLS */}
            <div className="flex items-center border ml-auto">
              <button
                onClick={() =>
                  updateQty(item.product, item.format, item.qty - 1)
                }
                className="px-3 py-1"
              >
                -
              </button>

              <span className="px-4">{item.qty}</span>

              <button
                onClick={() =>
                  updateQty(item.product, item.format, item.qty + 1)
                }
                className="px-3 py-1"
              >
                +
              </button>
            </div>

            {/* REMOVE */}
            <button
              onClick={() => removeFromCart(item.product, item.format)}
              className="text-red-500 ml-4"
            >
              Remove
            </button>
          </div>
        ))
      )}
      <button
        onClick={() => navigate("/checkout")}
        className="bg-green-700 text-white px-6 py-2 rounded-full"
      >
        Proceed to Checkout
      </button>
    </div>
  );
}

export default CartPage;
