import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";

function Faq() {
  const helpCenterFaqs = [
    {
      question: "How much is shipping?",
      answer:
        "Standard Shipping: We charge items are $5.99 for the first item + $1.99 for additional items shipped domestic and $6.99 for the first item + $1.99 per each additional product to the rest of the world.",
    },
    {
      question: "Can I expedite my order?",
      answer:
        "We currently do not offer expedited shipping because all of our products are custom made-to-order after each purchase. We are looking into ways to expand our shipping options for you.",
    },
    {
      question: "Can I deliver to multiple addresses?",
      answer:
        "We do not offer shipping to multiple addresses for a single order. If you would like items delivered to multiple addresses, please place those orders separately.",
    },
  ];

  const orderingFaqs = [
    {
      question: "What payment methods do you accept?",
      answer:
        "We accept Visa, Mastercard, PayPal, Stripe and many other payment methods.",
    },
    {
      question: "What is your ordering process?",
      answer:
        "Ordering process is simply 4 quick steps:\n1. Select your favorite items and add them to cart\n2. Enter your billing and shipping information\n3. Select shipping method\n4. Checkout",
    },
    {
      question: "What should I do if I made a mistake on my order?",
      answer:
        "Immediately contact us by phone or email and our team will gladly resolve all of your concerns! Email: support@leoclothes.com",
    },
    {
      question: "How do I apply a coupon code?",
      answer:
        "You can apply your coupon code during checkout in the coupon section.",
    },
    {
      question: "How do I change my order?",
      answer:
        "Please contact our support team as soon as possible to modify your order.",
    },
    {
      question: "Can I cancel my order?",
      answer: "Yes, you can cancel your order before it has been shipped.",
    },
    {
      question: "What's the status of my order?",
      answer: "You can check your order status from your account dashboard.",
    },
    {
      question: "What is your return policy?",
      answer: "We offer a 30-day return policy for all eligible products.",
    },
  ];

  const [openIndex, setOpenIndex] = useState(0);
  const [openOrderIndex, setOpenOrderIndex] = useState(1);

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const toggleOrderFaq = (index) => {
    setOpenOrderIndex(openOrderIndex === index ? null : index);
  };

  return (
    <div className="bg-[#f7f5f2] py-16 lg:py-24">
      <div className="max-w-6xl mx-auto px-5">
        {/* HELP CENTER */}
        <div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl mb-12">
            Help Center
          </h2>

          <div className="border-t border-gray-400">
            {helpCenterFaqs.map((faq, index) => (
              <div key={index} className="border-b border-gray-400 py-7">
                {/* QUESTION */}
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full flex items-center justify-between gap-5 text-left"
                >
                  <h3 className="text-lg sm:text-xl font-medium">
                    {faq.question}
                  </h3>

                  {openIndex === index ? (
                    <Minus size={22} />
                  ) : (
                    <Plus size={22} />
                  )}
                </button>

                {/* ANSWER */}
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openIndex === index ? "max-h-96 mt-6" : "max-h-0"
                  }`}
                >
                  <p className="text-gray-600 leading-8 whitespace-pre-line">
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ORDERING */}
        <div className="mt-24">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl mb-12">Ordering</h2>

          <div className="border-t border-gray-400">
            {orderingFaqs.map((faq, index) => (
              <div key={index} className="border-b border-gray-400 py-7">
                {/* QUESTION */}
                <button
                  onClick={() => toggleOrderFaq(index)}
                  className="w-full flex items-center justify-between gap-5 text-left"
                >
                  <h3 className="text-lg sm:text-xl font-medium">
                    {faq.question}
                  </h3>

                  {openOrderIndex === index ? (
                    <Minus size={22} />
                  ) : (
                    <Plus size={22} />
                  )}
                </button>

                {/* ANSWER */}
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openOrderIndex === index ? "max-h-96 mt-6" : "max-h-0"
                  }`}
                >
                  <p className="text-gray-600 leading-8 whitespace-pre-line">
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Faq;
