// components/TestimonialSection.tsx

import YouTubeVideoPlayer from "./youtubeplayer";

const TestimonialSection = () => {
  return (
    <section className="w-full bg-[#fffaf5] py-16 px-4 md:px-12 flex flex-col md:flex-row items-center justify-evenly gap-12">
      {/* Left Side - Video/Testimonial */}
      <div className="w-full max-w-sm">
        <YouTubeVideoPlayer/>
      </div>

      {/* Right Side - Message & CTA */}
      <div className="flex flex-col items-start text-center md:text-left max-w-xl">
        <h2 className="text-4xl md:text-8xl font-semibold text-gray-800 mb-6">
          Find out why <br /> we’re better.
        </h2>

        <button className="bg-[#014D36] cursor-pointer hover:bg-emerald-700 text-white px-12 py-5 rounded-full font-medium transition">
          See all our stories
        </button>

        <div className="flex items-center mt-4 text-sm text-gray-600">
          <svg
            className="w-5 h-5 mr-1 text-green-500"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M10 15l-5.878 3.09 1.122-6.545L.488 6.91l6.561-.955L10 0l2.951 5.955 6.561.955-4.756 4.635 1.122 6.545z" />
          </svg>
          <span className="font-semibold mr-1">Trustpilot</span> Excellent&nbsp;
          <span className="text-gray-500">4.4 out of 5</span>
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;
