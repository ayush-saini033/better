import React from "react";
import { Clock } from "lucide-react";
import Image from "next/image";

const AIMortgageHero: React.FC = () => {
  return (
    <>
      <div className="min-h-screen bg-[#014D36] flex items-center justify-center px-4 mt-20 relative overflow-hidden">

        <div className="max-w-6xl mx-auto flex flex-col items-center justify-center mt-20 text-center relative z-10">
          <h1 className="text-5xl md:text-6xl lg:text-[100px] font-semibold text-white leading-tight">
            The first
          </h1>

          <div className="mb-4">
            <span className="text-5xl md:text-6xl lg:text-[100px] font-semibold bg-gradient-to-r from-green-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              AI-powered
            </span>
            <span className="text-5xl md:text-6xl lg:text-[100px] font-semibold text-white ml-4">
              Mortgage
            </span>
          </div>

          {/* Description text */}
          <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto leading-relaxed font-light">
            Our tech unlocks lower rates, higher chances of approval,
            <br className="hidden md:block" />
            and a lightning-fast process from approval to closing. Over $100
            billion funded.
          </p>

          {/* CTA Button */}
          <button className="bg-green-400 hover:bg-green-300 text-emerald-900 font-semibold text-lg px-12 py-4 rounded-full transition-all duration-300 transform hover:scale-105 hover:shadow-xl mb-8">
            Start my pre-approval
          </button>
          {/* Features row */}
          <div className="flex items-center justify-center text-white/80 text-sm mb-8">
            <Clock className="w-4 h-4 mr-2" />
            <span>3 min</span>
            <span className="mx-3">|</span>
            <span>No hard credit check</span>
          </div>

          {/* Image below button */}
          <div className="flex justify-center mb-0">
            <Image
              src={
                "https://media.better.com/better-com/homepage/ai-powered-fico.webp"
              }
              alt={"AI-powered FICO image"}
              width={500} // Adjust size as needed
              height={300}
              className="rounded-xl"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default AIMortgageHero;
