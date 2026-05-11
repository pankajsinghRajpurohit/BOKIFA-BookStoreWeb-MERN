import React from "react";
import { Mail, Clock3, MapPin } from "lucide-react";

function ContactFormSection() {
  return (
    <div className="bg-[#f7f5f2] py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-5 grid lg:grid-cols-2 gap-14 items-start">
        {/* LEFT SIDE */}
        <div>
          {/* HEADING */}
          <h2 className="text-4xl sm:text-5xl lg:text-6xl leading-tight font-medium max-w-xl">
            Get in touch and we’ll help your business
          </h2>

          {/* TEXT */}
          <p className="text-gray-600 mt-8 leading-8 max-w-lg">
            Lorem ipsum dolor sit amet, consectetur adipiscing elitull aliquam,
            velit rutrum dictum lobortis, turpis justo auctor quam, a auctor
            lorem odio in nunc.
          </p>

          {/* CONTACT ITEMS */}
          <div className="mt-12 space-y-10">
            {/* CONTACT */}
            <div className="flex gap-5">
              <div className="w-14 h-14 rounded-full bg-emerald-400 flex items-center justify-center text-white shrink-0">
                <Mail size={24} />
              </div>

              <div>
                <h3 className="text-2xl mb-3">Contact Us</h3>

                <p className="text-gray-600">
                  Call us:
                  <span className="text-emerald-500"> +(406) 555-0120</span>
                </p>

                <p className="text-gray-600 mt-2">Email: support@example.com</p>
              </div>
            </div>

            {/* HOURS */}
            <div className="flex gap-5">
              <div className="w-14 h-14 rounded-full bg-emerald-400 flex items-center justify-center text-white shrink-0">
                <Clock3 size={24} />
              </div>

              <div>
                <h3 className="text-2xl mb-3">Opening Hours</h3>

                <p className="text-gray-600">Mon - Sat: 7.00 am - 8.00 pm</p>

                <p className="text-gray-600 mt-2">Sunday: 8.00 am - 6.00 pm</p>
              </div>
            </div>

            {/* OFFICE */}
            <div className="flex gap-5">
              <div className="w-14 h-14 rounded-full bg-emerald-400 flex items-center justify-center text-white shrink-0">
                <MapPin size={24} />
              </div>

              <div>
                <h3 className="text-2xl mb-3">Our Office</h3>

                <p className="text-gray-600 max-w-xs leading-7">
                  2972 Westheimer Rd. Santa Ana, Illinois, USA
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="bg-white p-6 sm:p-8 lg:p-10 rounded-2xl shadow-sm">
          {/* TITLE */}
          <h3 className="text-3xl mb-4">Need Help?</h3>

          <p className="text-gray-600 leading-7 mb-8">
            Lorem ipsum dolor sit amet, consectetur adipiscing elitull aliquam,
            velit rutrum dictum lobortis.
          </p>

          {/* FORM */}
          <form className="space-y-5">
            {/* INPUT ROW */}
            <div className="grid sm:grid-cols-2 gap-5">
              <input
                type="text"
                placeholder="Name"
                className="w-full border border-gray-200 px-5 py-4 rounded-lg outline-none focus:border-emerald-500"
              />

              <input
                type="email"
                placeholder="Email"
                className="w-full border border-gray-200 px-5 py-4 rounded-lg outline-none focus:border-emerald-500"
              />
            </div>

            {/* PHONE */}
            <input
              type="text"
              placeholder="Phone number"
              className="w-full border border-gray-200 px-5 py-4 rounded-lg outline-none focus:border-emerald-500"
            />

            {/* MESSAGE */}
            <textarea
              rows="7"
              placeholder="Let us know what you need."
              className="w-full border border-gray-200 px-5 py-4 rounded-lg outline-none resize-none focus:border-emerald-500"
            ></textarea>

            {/* BUTTON */}
            <button
              type="submit"
              className="border border-gray-300 px-10 py-4 rounded-full hover:bg-emerald-500 hover:text-white hover:border-emerald-500 transition duration-300"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ContactFormSection;
