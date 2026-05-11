import { createContext, useContext, useState, useEffect } from "react";
import { useAuth } from "./AuthContext";

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const { user } = useAuth();

  const [cart, setCart] = useState([]);

  //  LOAD USER CART
  useEffect(() => {
    if (user?.email) {
      const storedCart = localStorage.getItem(`cart_${user.email}`);

      setCart(storedCart ? JSON.parse(storedCart) : []);
    } else {
      setCart([]);
    }
  }, [user]);

  //  SAVE USER CART
  useEffect(() => {
    if (user?.email) {
      localStorage.setItem(`cart_${user.email}`, JSON.stringify(cart));
    }
  }, [cart, user]);

  //  ADD TO CART
  const addToCart = (product, qty = 1, format = "Default") => {
    const finalQty = qty > 0 ? qty : 1;

    const exist = cart.find(
      (item) => item.product === product._id && item.format === format,
    );

    if (exist) {
      setCart(
        cart.map((item) =>
          item.product === product._id && item.format === format
            ? { ...item, qty: item.qty + finalQty }
            : item,
        ),
      );
    } else {
      setCart([
        ...cart,
        {
          product: product._id,
          title: product.title,
          price: product.price,
          image: product.image,
          qty: finalQty,
          format,
        },
      ]);
    }
  };

  //  REMOVE FROM CART
  const removeFromCart = (productId, format) => {
    setCart(
      cart.filter(
        (item) => !(item.product === productId && item.format === format),
      ),
    );
  };

  // UPDATE QTY
  const updateQty = (productId, format, newQty) => {
    if (newQty < 1) return;

    setCart(
      cart.map((item) =>
        item.product === productId && item.format === format
          ? { ...item, qty: newQty }
          : item,
      ),
    );
  };

  //  CLEAR CART
  const clearCart = () => {
    setCart([]);

    if (user?.email) {
      localStorage.removeItem(`cart_${user.email}`);
    }
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQty,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
