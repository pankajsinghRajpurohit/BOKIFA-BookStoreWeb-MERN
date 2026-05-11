import React from "react";

import team1 from "../assets/images/team1.webp";
import team2 from "../assets/images/team2.webp";
import team3 from "../assets/images/team3.webp";
import team4 from "../assets/images/team4.webp";
import team5 from "../assets/images/team5.jpg";
import team6 from "../assets/images/team6.webp";
import team7 from "../assets/images/team7.webp";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaTwitter,
} from "react-icons/fa6";

function Team() {
  const teamMembers = [
    {
      id: 1,
      image: team1,
      image: team1,
      name: "Harley Russle",
      role: "Co-Founder",
      phone: "(123) 1800-567-8990",
      email: "yourname@example.com",
    },
    {
      id: 2,
      image: team2,
      name: "Camelia Doe",
      role: "Designer",
      phone: "(123) 1800-567-8990",
      email: "yourname@example.com",
    },
    {
      id: 3,
      image: team3,
      name: "Johan Sanford",
      role: "Developer",
      phone: "(123) 1800-567-8990",
      email: "yourname@example.com",
    },
    {
      id: 4,
      image: team4,
      name: "Summer Chandler",
      role: "Marketing",
      phone: "(123) 1800-567-8990",
      email: "yourname@example.com",
    },
    {
      id: 5,
      image: team5,
      name: "Melany Rodriguez",
      role: "Manager",
      phone: "(123) 1800-567-8990",
      email: "yourname@example.com",
    },
    {
      id: 6,
      image: team6,
      name: "Matias Casey",
      role: "Creative Director",
      phone: "(123) 1800-567-8990",
      email: "yourname@example.com",
    },
    {
      id: 4,
      image: team7,
      name: "Summer Chandler",
      role: "Marketing",
      phone: "(123) 1800-567-8990",
      email: "yourname@example.com",
    },
  ];

  return (
    <div className="bg-[#f7f5f2] py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-5">
        {/* TOP TEXT */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="uppercase tracking-[3px] text-sm font-medium mb-5">
            Creative Team
          </p>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl leading-tight">
            We are a professional
          </h2>

          <h3 className="text-3xl sm:text-4xl italic mt-4 font-semibold">
            creative team
          </h3>
        </div>

        {/* TEAM GRID */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {teamMembers.map((member) => (
            <div key={member.id} className="group relative overflow-hidden">
              {/* IMAGE */}
              <img
                src={member.image}
                alt={member.name}
                className="w-full h-[260px] sm:h-[320px] object-cover"
              />

              {/* OVERLAY */}
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition duration-500"></div>

              {/* CONTENT */}
              <div className="absolute bottom-0 left-0 w-full p-5 translate-y-full group-hover:translate-y-0 transition duration-500">
                <div className="bg-white p-4 relative">
                  {/* SOCIAL ICONS */}
                  <div className="absolute -right-12 top-0 h-full bg-emerald-700 flex flex-col items-center justify-center gap-4 px-3">
                    <a
                      href="#"
                      className="text-white hover:text-gray-200 transition"
                    >
                      <FaFacebook size={16} />
                    </a>

                    <a
                      href="#"
                      className="text-white hover:text-gray-200 transition"
                    >
                      <FaTwitter size={16} />
                    </a>

                    <a
                      href="#"
                      className="text-white hover:text-gray-200 transition"
                    >
                      <FaInstagram size={16} />
                    </a>

                    <a
                      href="#"
                      className="text-white hover:text-gray-200 transition"
                    >
                      <FaLinkedin size={16} />
                    </a>
                  </div>

                  {/* INFO */}
                  <p className="text-sm text-gray-500">{member.role}</p>

                  <h3 className="text-xl font-medium mt-2">{member.name}</h3>

                  <p className="text-sm text-gray-600 mt-3">{member.phone}</p>

                  <p className="text-sm text-gray-600 mt-2 break-all">
                    {member.email}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Team;
