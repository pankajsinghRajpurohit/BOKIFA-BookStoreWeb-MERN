import { useEffect, useState } from "react";
import axios from "axios";
import { useCart } from "../Context/CartContext";
function Success() {
  const [session, setSession] = useState(null);
  const { clearCart } = useCart();
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const sessionId = params.get("session_id");

    if (!sessionId) return;

    const fetchSessionAndSaveOrder = async () => {
      try {
        // Get Stripe session
        const { data } = await axios.get(
          `http://localhost:3000/api/payment/session/${sessionId}`,
        );

        setSession(data);

        const user = JSON.parse(localStorage.getItem("user"));
        console.log("USER:", user);
        // Get cart from localStorage

        const cart =
          JSON.parse(localStorage.getItem(`cart_${user.email}`)) || [];
        console.log("CHECKOUT CART:", cart);
        if (cart.length === 0) return;
        // Save order in DB
        await axios.post("http://localhost:3000/api/orders/", {
          user: user._id,
          items: cart,
          totalAmount: data.amount_total / 100,
          paymentStatus: "Paid",
          paymentId: sessionId,
        });
        //  Clear cart

        clearCart();
      } catch (error) {
        console.log(error.response?.data);
        console.log(error);
      }
    };

    fetchSessionAndSaveOrder();
  }, []);

  if (!session) return <p className="text-center py-20">Loading...</p>;

  return (
    <div className="text-center py-20">
      <h1 className="text-3xl mb-4">Payment Successful 🎉</h1>
      <p>Amount: ₹{session.amount_total / 100}</p>
      <p>Email: {session.customer_details?.email}</p>
    </div>
  );
}

export default Success;
