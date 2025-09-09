import React from "react";

const Steps = () => {
  return (
    <>
      <div className="bg-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-semibold text-gray-900 mb-10">
            Simple steps to get pre-approved
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-green-50 rounded-lg p-12 shadow-sm">
              <div className="text-green-400 text-8xl mb-4">1</div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                Share a few details
              </h3>
              <p className="tracking-wider text-gray-700 leading-relaxed">
                Tell us about your income, credit, and home goals—it takes as
                little as 3 minutes and won’t affect your credit score.
              </p>
            </div>

            <div className="bg-green-50 rounded-lg p-12 shadow-sm">
              <div className="text-green-400 text-8xl mb-4">2</div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                See your homebuying budget
              </h3>
              <p className="tracking-wider text-gray-700 leading-relaxed">
                In minutes, we’ll show you exactly how much you can get
                pre-approved for—so you know your price range before you shop.
              </p>
            </div>

            <div className="bg-green-50 rounded-lg p-12 shadow-sm">
              <div className="text-green-400 text-8xl mb-4">3</div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                Get your pre-approval letter
              </h3>
              <p className="tracking-wider text-gray-700 leading-relaxed">
                Download your letter instantly and start touring homes with
                confidence (and a stronger offer in hand).
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Steps;
