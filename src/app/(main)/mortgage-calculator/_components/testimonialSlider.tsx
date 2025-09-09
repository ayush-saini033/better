import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

type Testimonial = {
  date: string;
  title: string;
  content: string;
  link: string;
};

const testimonials: Testimonial[] = [
  {
    date: "01/12/2025",
    title: "Super smooth process",
    content:
      "I had no idea it could be this fast. Excellent support throughout.",
    link: "https://trustpilot.com",
  },
  {
    date: "01/24/2025",
    title: "Unbelievably easy",
    content:
      "I applied online and within days had everything ready. Five stars!",
    link: "https://trustpilot.com",
  },
  {
    date: "02/15/2025",
    title: "Amazing experience",
    content:
      "I went with Better because it literally saved me close to $7k from the other lender I was with. They finished my loan in 8 days total. Not business days, just 8 days. Thanks Better!",
    link: "https://trustpilot.com",
  },
  {
    date: "06/08/2025",
    title: "Excellent, fast and reliable mortgage",
    content: "Love the fast processing and decision. Highly recommend!",
    link: "https://trustpilot.com",
  },
  {
    date: "08/27/2025",
    title: "Best online lender",
    content:
      "Rates were competitive and the experience was smooth from start to finish.",
    link: "https://trustpilot.com",
  },
];

export default function TestimonialSlider() {
  const [index, setIndex] = useState(0);

  const next = () => {
    if (index < testimonials.length - 1) setIndex(index + 1);
  };

  const prev = () => {
    if (index > 0) setIndex(index - 1);
  };

  const testimonial = testimonials[index];

  return (
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 p-6 mt-22">
      {/* Left Side */}
      <div className="bg-[#9AD5AB] rounded-xl p-22 flex flex-col justify-between">
        <div>
          <h2 className="text-8xl  text-gray-900 mb-2">1400+</h2>
          <h3 className="text-6xl text-gray-900 mb-4">
            customers
          </h3>
          <p className="text-sm text-gray-800">
            provide us 5 stars in{" "}
            <span className="text-green-800 font-semibold">★ Trustpilot</span>
          </p>
        </div>
        <button className="mt-6 bg-emerald-900 text-white text-sm font-medium px-5 py-3 rounded-md hover:bg-emerald-800 transition">
          Tell us about your experience
        </button>
      </div>

      {/* Right Side */}
      <div className="bg-emerald-50 rounded-xl p-8 flex flex-col justify-between">
        <div>
          <p className="text-sm text-gray-500 mb-2">{testimonial.date}</p>
          <h4 className="text-xl font-semibold text-gray-900 mb-2">
            {testimonial.title}
          </h4>
          <p className="text-gray-700 text-sm mb-4">{testimonial.content}</p>
          <a
            href={testimonial.link}
            className="text-emerald-800 text-sm font-medium hover:underline inline-flex items-center"
            target="_blank"
          >
            See in Trustpilot →
          </a>
        </div>

        {/* Pagination Controls */}
        <div className="flex justify-between items-center mt-6">
          <button
            onClick={prev}
            disabled={index === 0}
            className="disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-5 h-5 text-gray-700" />
          </button>
          <span className="text-sm text-gray-600">
            {index + 1}/{testimonials.length}
          </span>
          <button
            onClick={next}
            disabled={index === testimonials.length - 1}
            className="disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ChevronRight className="w-5 h-5 text-gray-700" />
          </button>
        </div>
      </div>
    </div>
  );
}
