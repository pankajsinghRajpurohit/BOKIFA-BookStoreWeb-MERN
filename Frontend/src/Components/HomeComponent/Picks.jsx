import React from "react";

// 👇 your 7 images
import img1 from "../../assets/images/pickBig.webp"; // big
import img2 from "../../assets/images/pick-s1.webp";
import img3 from "../../assets/images/pick-s2.webp";
import img4 from "../../assets/images/pick-s3.webp";
import img5 from "../../assets/images/pick-s4.webp";
import img6 from "../../assets/images/pick-s5.webp";
import img7 from "../../assets/images/pick-s6.webp";

const smallProducts = [
  {
    id: 2,
    title: "Harry Potter And The Sorcerer's Stone",
    price: 269.95,
    image: img2,
  },
  { id: 3, title: "Memoirs Of A Geisha", price: 289.95, image: img3 },
  { id: 4, title: "Mask of Flies", price: 309.95, image: img4 },
  { id: 5, title: "The Catcher In The Rye", price: 329.95, image: img5 },
  {
    id: 6,
    title: "The City And Its Uncertain Walls",
    price: 339.95,
    image: img6,
  },
  { id: 7, title: "The House Of The Spirits", price: 29.95, image: img7 },
];

function Picks() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-serif">Picks for you</h2>

        <button className="border px-4 py-2 rounded-full text-sm">
          Browse All →
        </button>
      </div>

      {/* MAIN GRID */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* LEFT BIG CARD */}
        <div className="bg-[#f7f5f2] rounded-2xl p-6 flex flex-col md:flex-row gap-6">
          <img
            src={img1}
            alt=""
            className="w-full md:w-64 rounded-xl object-cover"
          />

          <div className="flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-medium mb-2">
                The Seven Husbands Of Evelyn Hugo
              </h3>

              <p className="text-sm text-gray-500 mb-4">
                From the author of The Longest Ride and The Return comes a novel
                about the enduring legacy of first love...
              </p>

              <p className="text-green-700 font-bold">$29.95</p>
            </div>

            <button className="mt-6 bg-green-700 text-white py-2 px-6 rounded-full w-fit">
              + Add To Cart
            </button>
          </div>
        </div>

        {/* RIGHT GRID */}
        <div className="grid sm:grid-cols-2 gap-4">
          {smallProducts.map((item) => (
            <div
              key={item.id}
              className="flex gap-4 items-center bg-[#f7f5f2] p-4 rounded-xl hover:shadow-md transition"
            >
              <img
                src={item.image}
                alt=""
                className="w-16 h-20 object-cover rounded"
              />

              <div>
                <h4 className="text-sm font-medium line-clamp-2">
                  {item.title}
                </h4>

                <p className="text-green-700 font-bold mt-1">${item.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Picks;
