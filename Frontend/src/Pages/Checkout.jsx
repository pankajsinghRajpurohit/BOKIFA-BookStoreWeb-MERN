import React, { useState } from "react";
import { useCart } from "../Context/CartContext";
import { loadStripe } from "@stripe/stripe-js";
import axios from "axios";

function Checkout() {
  const stripePromise = loadStripe(
    "pk_test_51TTKDKAEGkh3mtoQtrK595bdPpKrTi6k66j6EW4KeZGwXBxLhAVZAY8gY8hREIw3k6mpsFTjXyl66OxxuU92qakL00jaMEp6mn",
  );
  const { cart } = useCart();
  const handlePayment = async () => {
    const { data } = await axios.post(
      "http://localhost:3000/api/payment/create-checkout-session",
      {
        cartItems: cart,
      },
    );

    window.location.href = data.url;
  };
  // subtotal
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  const shipping = subtotal > 0 ? 50 : 0;
  const total = subtotal + shipping;

  const [form, setForm] = useState({
    name: "",
    address: "",
    phone: "",
  });

  return (
    <div className="bg-[#f7f5f2] py-10">
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="text-3xl font-serif mb-10 text-center">Checkout</h1>

        <div className="grid lg:grid-cols-3 gap-10">
          {/* LEFT - FORM */}
          <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm">
            <h2 className="text-xl mb-6 font-medium">Shipping Information</h2>

            <div className="space-y-4">
              <input
                type="text"
                placeholder="Full Name"
                className="w-full border p-3 rounded"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />

              <input
                type="text"
                placeholder="Address"
                className="w-full border p-3 rounded"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
              />

              <input
                type="text"
                placeholder="Phone Number"
                className="w-full border p-3 rounded"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
            </div>
          </div>

          {/* RIGHT - ORDER SUMMARY */}
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h2 className="text-xl mb-6 font-medium">Order Summary</h2>

            {/* ITEMS */}
            <div className="space-y-4 mb-6 max-h-60 overflow-y-auto">
              {cart.map((item) => (
                <div key={item._id} className="flex justify-between text-sm">
                  <p className="w-[70%]">
                    {item.title} × {item.qty}
                  </p>

                  <p>${(item.price * item.qty).toFixed(2)}</p>
                </div>
              ))}
            </div>

            {/* PRICES */}
            <div className="border-t pt-4 space-y-3 text-sm">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>

              <div className="flex justify-between">
                <span>Shipping</span>
                <span>${shipping.toFixed(2)}</span>
              </div>

              <div className="flex justify-between font-bold text-lg">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>

            {/* BUTTON */}
            <button
              className="mt-6 w-full bg-green-700 text-white py-3 rounded-full hover:bg-green-800 transition"
              disabled={cart.length === 0}
              onClick={handlePayment}
            >
              Proceed to Payment
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
