import React from "react";

const reviews = [
  {
    id: 1,
    name: "Margaret C.",
    date: "Dec 1, 2024",
    title: "Best Bookshop ever!",
    desc: "I am so happy to find a site where I can shop for unusual items. The packaging was phenomenal and my book arrived on time in perfect condition.",
  },
  {
    id: 2,
    name: "Joanne H.",
    date: "Dec 1, 2024",
    title: "This is my favorite bookshop",
    desc: "Love that you give books to those in need. Great service and can find great value here especially as I prefer hardcover books to add to my collection.",
  },
  {
    id: 3,
    name: "Viorel M.",
    date: "Dec 1, 2024",
    title: "Quick and easy",
    desc: "Costs are low, there's always promotions or discounts, the website is easy to navigate, and knowing that the impact of purchasing makes me feel like I'm doing something good.",
  },
  {
    id: 4,
    name: "Ciaren R.",
    date: "Dec 1, 2024",
    title: "Excellent service",
    desc: "The books were wrapped securely and arrived in pristine condition. I sent an email after to ask about the author, and I received a prompt reply.",
  },
];

function Testimonials() {
  return (
    <div className="py-16 bg-[#f7f5f2]">
      <div className="max-w-7xl mx-auto px-6 relative">
        {/* HEADER */}
        <h2 className="text-3xl lg:text-4xl font-serif mb-12">
          What client says
        </h2>

        {/* RIGHT GREEN CIRCLE */}
        <div className="hidden lg:flex absolute top-0 right-0 w-44 h-44 bg-green-700 text-white rounded-full items-center justify-center text-center shadow-lg">
          <div>
            <h3 className="text-4xl font-bold">4.8/5</h3>
            <p className="text-xs mt-2">12,598 Verified Reviews</p>
          </div>
        </div>

        {/* CARDS */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition"
            >
              {/* TOP */}
              <div className="flex justify-between items-center mb-3">
                <p className="font-medium">{item.name}</p>
                <span className="text-xs text-gray-400">{item.date}</span>
              </div>

              {/* STARS */}
              <div className="text-green-600 text-sm mb-4">★★★★★</div>

              {/* DIVIDER */}
              <div className="h-[1px] bg-gray-200 mb-4"></div>

              {/* TITLE */}
              <h4 className="font-medium mb-2">{item.title}</h4>

              {/* DESC */}
              <p className="text-sm text-gray-600 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Testimonials;
