import React from "react";

// 👇 import your 3 images
import img1 from "../../assets/images/3d.webp";
import img2 from "../../assets/images/3d2.webp";
import img3 from "../../assets/images/3d3.webp";

const cards = [
  {
    id: 1,
    title: "COLLECT SHOP",
    subtitle: "Game. Anime. Life",
    image: img1,
  },
  {
    id: 2,
    title: "THE TRUTH LIES HERE",
    subtitle: "New this week.",
    image: img2,
  },
  {
    id: 3,
    title: "WOMAN IN THE WATER",
    subtitle: "Fiction bestsellers.",
    image: img3,
  },
];

function PromoCards() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards.map((card) => (
          <div
            key={card.id}
            className="group relative rounded-2xl overflow-hidden h-[250px]"
          >
            {/* BG IMAGE */}
            <div
              className="absolute inset-0 bg-cover bg-center transition duration-500 group-hover:scale-110"
              style={{ backgroundImage: `url(${card.image})` }}
            />

            {/* RIGHT SIDE CONTENT */}
            <div className="relative z-10 h-full flex items-center justify-end px-8 text-white">
              <div className="text-right max-w-[60%]">
                <p className="text-sm mb-2 text-green-300">{card.subtitle}</p>

                <h3 className="text-2xl lg:text-3xl font-serif leading-tight mb-4">
                  {card.title}
                </h3>

                <button className="bg-white text-black px-5 py-2 rounded-full hover:bg-gray-200 transition">
                  Shop Now →
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PromoCards;
