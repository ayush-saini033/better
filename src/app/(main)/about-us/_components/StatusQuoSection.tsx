"use client";

import React, { useState } from "react";
import Image from "next/image";

const StatusQuoSection: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const openVideo = () => setIsOpen(true);
  const closeVideo = () => setIsOpen(false);

  return (
    <>
      {/* Main Section */}
      <section className="bg-[#fdfbf7] py-16 px-4 md:px-8">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between gap-12">
          {/* Text Content */}
          <div className="md:w-1/2">
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-6">
              The status quo is broken
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6 tracking-wider text-lg">
              The traditional processes around homeownership are opaque and
              stressful. Fees aren’t transparent and some are simply outrageous
              in size. Traditional mortgage lending is rife with unnecessary
              fees and slow, painful processes. It’s a system set up to benefit
              insiders — not you. <strong>Better.com CEO, Vishal Garg</strong>,
              set out to change that.
            </p>
            <button className="bg-green-700 text-white px-6 py-3 rounded-md text-sm font-semibold hover:bg-green-800 transition">
              Read Vishal’s story
            </button>
          </div>

          {/* Video Thumbnail */}
          <div
            onClick={openVideo}
            className="md:w-1/2 relative group cursor-pointer"
          >
            <Image
              src="/image/about.png" // Use your local/public image
              width={600}
              height={600}
              alt="Vishal Garg"
              className="rounded-lg shadow-md"
            />
          </div>
        </div>
      </section>

      {/* Video Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="relative w-full max-w-3xl aspect-video mx-4">
            {/* Close Button */}
            <button
              onClick={closeVideo}
              className="absolute top-0 right-0 text-white text-3xl font-bold z-50 px-4 py-2"
            >
              &times;
            </button>

            {/* YouTube Embed */}
            <iframe
              className="w-full h-full rounded-md shadow-lg"
              src="https://www.youtube.com/embed/1KjYlLBM9j4?autoplay=1"
              title="YouTube video player"
              allow="autoplay; encrypted-media"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}
    </>
  );
};

export default StatusQuoSection;
