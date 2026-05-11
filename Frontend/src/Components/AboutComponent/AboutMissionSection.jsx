import React from "react";

import missionImg from "../../assets/images/about_1.webp";
import aboutImg from "../../assets/images/about_2.webp";

function AboutMissionSection() {
  return (
    <div className="bg-[#f7f5f2] py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-5">
        {/* TOP CONTENT */}
        <div className="text-center max-w-4xl mx-auto">
          <p className="uppercase tracking-[3px] text-sm font-medium mb-5">
            Who We Are
          </p>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl leading-tight font-medium">
            We are world’s largest and most recommended online bookstore
            offering <span className="text-emerald-500">40+ million</span>{" "}
            selections.
          </h2>
        </div>

        {/* MAIN GRID */}
        <div className="grid lg:grid-cols-2 gap-10 mt-20 items-start">
          {/* LEFT SIDE */}
          <div>
            {/* MISSION CARD */}
            <div className="bg-white rounded-2xl overflow-hidden">
              {/* IMAGE */}
              <img
                src={missionImg}
                alt="mission"
                className="w-full h-[260px] object-cover"
              />

              {/* CONTENT */}
              <div className="p-8">
                <h3 className="text-4xl mb-5">Our Mission</h3>

                <p className="text-gray-700 leading-8 max-w-md">
                  Our mission is simple: To help local, independent bookstores
                  thrive in the age of ecommerce.
                </p>
              </div>
            </div>

            {/* BOTTOM INFO */}
            <div className="grid sm:grid-cols-2 gap-10 mt-14 pt-10 border-t border-gray-300">
              {/* ITEM 1 */}
              <div>
                <h4 className="text-3xl mb-6">Retail stores</h4>

                <p className="text-gray-600 leading-8">
                  Mauris tempus erat laoreet turpis lobortis, eu tincidunt erat
                  fermentum. Aliquam non tincidunt urna. Integer tincidunt nec
                  nisl vitae ullamcorper. Proin sed ultrices erat.
                </p>
              </div>

              {/* ITEM 2 */}
              <div>
                <h4 className="text-3xl mb-6">Wholesale distribution</h4>

                <p className="text-gray-600 leading-8">
                  Praesent varius ultrices massa at faucibus. Aenean dignissim,
                  orci sed faucibus pharetra, dui mi dignissim tortor, sit amet
                  condimentum mi ligula sit amet augue.
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE IMAGE */}
          <div>
            <img
              src={aboutImg}
              alt="about"
              className="w-full h-full object-cover rounded-2xl"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutMissionSection;
