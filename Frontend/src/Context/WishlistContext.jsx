import { createContext, useContext, useState, useEffect } from "react";

import { useAuth } from "./AuthContext";

const WishlistContext = createContext();

export const useWishlist = () => useContext(WishlistContext);

export const WishlistProvider = ({ children }) => {
  const { user } = useAuth();

  const [wishlist, setWishlist] = useState([]);

  // ✅ LOAD USER WISHLIST
  useEffect(() => {
    if (user?.email) {
      const storedWishlist = localStorage.getItem(`wishlist_${user.email}`);

      setWishlist(storedWishlist ? JSON.parse(storedWishlist) : []);
    } else {
      setWishlist([]);
    }
  }, [user]);

  // ✅ SAVE USER WISHLIST
  useEffect(() => {
    if (user?.email) {
      localStorage.setItem(`wishlist_${user.email}`, JSON.stringify(wishlist));
    }
  }, [wishlist, user]);

  // ✅ ADD / REMOVE
  const toggleWishlist = (product) => {
    const exist = wishlist.find((item) => item._id === product._id);

    if (exist) {
      // REMOVE
      setWishlist(wishlist.filter((item) => item._id !== product._id));
    } else {
      // ADD
      setWishlist([...wishlist, product]);
    }
  };

  // ✅ CHECK EXISTS
  const isInWishlist = (id) => {
    return wishlist.some((item) => item._id === id);
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        toggleWishlist,
        isInWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};
