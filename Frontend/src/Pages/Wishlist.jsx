import { useWishlist } from "../Context/WishlistContext";

function Wishlist() {
  const { wishlist, toggleWishlist } = useWishlist();

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-2xl mb-6">Your Wishlist</h1>

      {wishlist.length === 0 ? (
        <p>No items in wishlist</p>
      ) : (
        wishlist.map((item) => (
          <div
            key={item._id}
            className="flex gap-4 mb-4 border p-4 items-center"
          >
            <img src={`http://localhost:3000${item.image}`} className="w-20" />

            <div>
              <h3>{item.title}</h3>
              <p>${item.price}</p>
            </div>

            <button
              onClick={() => toggleWishlist(item)}
              className="text-red-500 ml-auto"
            >
              Remove
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default Wishlist;
