import React from "react";
import { Truck, Gift, Percent, Store } from "lucide-react";

const features = [
  {
    id: 1,
    icon: Truck,
    title: "FAST DELIVERY",
    desc: "Free standard delivery",
  },
  {
    id: 2,
    icon: Gift,
    title: "BEST PRICES & OFFERS",
    desc: "Multiple gift options available",
  },
  {
    id: 3,
    icon: Percent,
    title: "GREAT DAILY DEAL",
    desc: "Orders $50 or more",
  },
  {
    id: 4,
    icon: Store,
    title: "CLICK & COLLECT",
    desc: "Check your local stores now",
  },
];

function Features() {
  return (
    <div className="bg-[#f7f5f2] py-10">
      <div className="max-w-7xl mx-auto px-6">
        {/* GRID */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {features.map((item) => {
            const Icon = item.icon;

            return (
              <div key={item.id} className="flex flex-col items-center">
                {/* ICON */}
                <Icon className="mb-4 text-gray-700" size={28} />

                {/* TITLE */}
                <h4 className="text-xs tracking-widest font-semibold mb-2">
                  {item.title}
                </h4>

                {/* DESC */}
                <p className="text-sm text-gray-500">{item.desc}</p>
              </div>
            );
          })}
        </div>

        {/* DIVIDER */}
        <div className="mt-10 border-t border-gray-300"></div>
      </div>
    </div>
  );
}

export default Features;
