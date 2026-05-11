import React from "react";

import { Building2, Landmark, Plane, Warehouse } from "lucide-react";

function ContactOfficeSection() {
  const offices = [
    {
      id: 1,
      icon: <Building2 size={50} />,
      title: "Europe Office",
      address: "751 Echo Park Ave., Los Angeles, CA 90026",
      phone: "(213) 250-3578",
    },
    {
      id: 2,
      icon: <Landmark size={50} />,
      title: "Asia Office",
      address: "1116 Wilshire Blvd, Santa Monica, Los Angeles, CA 90401",
      phone: "(310) 394-1406",
    },
    {
      id: 3,
      icon: <Plane size={50} />,
      title: "West Hollywood",
      address: "6250 Hollywood Blvd, Hollywood, Los Angeles, CA 90028",
      phone: "(323) 728-1300",
    },
    {
      id: 4,
      icon: <Warehouse size={50} />,
      title: "Silver Lake",
      address: "2246 Silver Lake Blvd Los Angeles, CA 90026",
      phone: "(354) 569-1536",
    },
  ];

  return (
    <div className="bg-[#f7f5f2]">
      {/* MAP */}
      <div className="w-full h-[250px] sm:h-[350px] lg:h-[450px]">
        <iframe
          title="map"
          src="https://www.google.com/maps?q=India&output=embed"
          className="w-full h-full border-0"
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </div>

      {/* CONTENT */}
      <div className="max-w-7xl mx-auto px-5 py-16 lg:py-24">
        {/* HEADING */}
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-4xl sm:text-5xl font-medium mb-6">
            Our worldwide office
          </h2>

          <p className="text-gray-600 leading-8">
            Worldwide logistics group now has 38 offices in 20 countries. We’ve
            always had a strong worldwide network, but it’s our client-driven
            intention.
          </p>
        </div>

        {/* OFFICE GRID */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mt-16">
          {offices.map((office) => (
            <div
              key={office.id}
              className="text-center flex flex-col items-center"
            >
              {/* ICON */}
              <div className="text-emerald-400 mb-6">{office.icon}</div>

              {/* TITLE */}
              <h3 className="text-2xl mb-5">{office.title}</h3>

              {/* ADDRESS */}
              <p className="text-gray-600 leading-8 max-w-[240px]">
                {office.address}
              </p>

              {/* PHONE */}
              <p className="mt-4 font-medium text-lg">{office.phone}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ContactOfficeSection;
