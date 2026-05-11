import React from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import { ChevronLeft, ChevronRight } from "lucide-react";

import "swiper/css";
import "swiper/css/navigation";

import img1 from "../../assets/images/story1.webp";
import img2 from "../../assets/images/story2.webp";
import img3 from "../../assets/images/story3.webp";
import img4 from "../../assets/images/story4.webp";
import img5 from "../../assets/images/story5.webp";
import img6 from "../../assets/images/story1.webp";

function StorySection() {
  const stories = [
    {
      id: 1,
      year: "1986",
      image: img1,
      desc: "Nulla Lorem mollit cupidatat irure. Laborum magna nulla duis ullamco cillum dolor.",
    },
    {
      id: 2,
      year: "1999",
      image: img2,
      desc: "Nulla Lorem mollit cupidatat irure. Laborum magna nulla duis ullamco cillum dolor.",
    },
    {
      id: 3,
      year: "2004",
      image: img3,
      desc: "Nulla Lorem mollit cupidatat irure. Laborum magna nulla duis ullamco cillum dolor.",
    },
    {
      id: 4,
      year: "2012",
      image: img4,
      desc: "Nulla Lorem mollit cupidatat irure. Laborum magna nulla duis ullamco cillum dolor.",
    },
    {
      id: 5,
      year: "2018",
      image: img5,
      desc: "Nulla Lorem mollit cupidatat irure. Laborum magna nulla duis ullamco cillum dolor.",
    },
    {
      id: 6,
      year: "2023",
      image: img6,
      desc: "Nulla Lorem mollit cupidatat irure. Laborum magna nulla duis ullamco cillum dolor.",
    },
  ];

  return (
    <div className="bg-[#f7f5f2] py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5">
        {/* HEADING */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-4xl sm:text-5xl mb-6">Our Story</h2>

          <p className="text-gray-700 leading-8">
            Since 1983, we've raised more than{" "}
            <span className="text-emerald-500 font-medium">$33 million</span>{" "}
            for independent bookstores.
          </p>
        </div>

        {/* SLIDER WRAPPER */}
        <div className="relative">
          {/* CUSTOM BUTTONS */}
          <button className="story-prev absolute left-0 lg:-left-14 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full border bg-white flex items-center justify-center hover:bg-emerald-500 hover:text-white transition">
            <ChevronLeft size={22} />
          </button>

          <button className="story-next absolute right-0 lg:-right-14 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full border bg-white flex items-center justify-center hover:bg-emerald-500 hover:text-white transition">
            <ChevronRight size={22} />
          </button>

          {/* SWIPER */}
          <Swiper
            modules={[Navigation]}
            navigation={{
              prevEl: ".story-prev",
              nextEl: ".story-next",
            }}
            spaceBetween={25}
            slidesPerView={1}
            breakpoints={{
              640: {
                slidesPerView: 2,
              },
              1024: {
                slidesPerView: 4,
              },
            }}
            className="pb-14"
          >
            {stories.map((story, index) => (
              <SwiperSlide key={story.id}>
                {/* GREEN CARD */}
                {index === 3 ? (
                  <div className="bg-emerald-600 rounded-xl h-[430px] p-8 flex flex-col justify-end text-white">
                    <h3 className="text-5xl font-bold mb-5">{story.year}</h3>

                    <p className="leading-8 text-white/90">{story.desc}</p>
                  </div>
                ) : (
                  /* IMAGE CARD */
                  <div className="relative rounded-xl overflow-hidden group h-[430px]">
                    <img
                      src={story.image}
                      alt={story.year}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />

                    {/* YEAR */}
                    <div className="absolute bottom-8 left-8">
                      <h3 className="text-white text-5xl font-bold">
                        {story.year}
                      </h3>
                    </div>
                  </div>
                )}
              </SwiperSlide>
            ))}
          </Swiper>

          {/* BOTTOM LINE */}
          <div className="w-full h-[2px] bg-gray-300 mt-5 relative">
            <div className="absolute left-0 top-0 w-[70%] h-full bg-emerald-500"></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StorySection;
