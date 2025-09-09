import React from "react";

interface TimelineItem {
  year: string;
  content: string;
}

const timelineData: TimelineItem[] = [
  {
    year: "2014",
    content:
      "After Vishal Garg’s first attempt to purchase his own dream home, he quickly realized that the homebuying process is unnecessarily broken. This inspired him to found a technology-first company led by engineers and data experts with the mission of digitizing and automating home finance to make it cheaper, easier, and faster for all.",
  },
  {
    year: "2015",
    content:
      "Better Mortgage launches One Day Mortgage®: The first offering to customers to go from application to full mortgage Commitment Letter within 24 hours vs. typical industry process of 30+ days.",
  },
  {
    year: "2016",
    content:
      "Better Mortgage becomes a Fannie Mae approved seller + servicer and establishes relationships with top mortgage investors.",
  },
  {
    year: "2017",
    content:
      "Better expands into the real estate market with Better Real Estate.",
  },
  {
    year: "2018",
    content:
      "Better Mortgage partners with Ally Bank to build Ally powered by Better.",
  },
  {
    year: "2019",
    content:
      "Better Mortgage launches its pilot partnership with American Express to deliver a seamless homebuying experience to AMEX customers.",
  },
  {
    year: "2022",
    content:
      "Better Mortgage becomes the first fintech to fund $100B home loans entirely online.",
  },
  {
    year: "2023",
    content: "Better Mortgage launches the fully digital 3-day HELOC².",
  },
  {
    year: "Today",
    content: "Better Mortgage launches One Day Verified Approval Letter.",
  },
  {
    year: "",
    content:
      "You become part of the story by joining tens of thousands of happy Better Mortgage borrowers.",
  },
];

function Timeline() {
  return (
    <div className="min-h-screen bg-white py-16 px-4 md:px-8">
      <div className="max-w-5xl mx-auto relative">
        {/* Vertical Line */}
        <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gray-300 z-0"></div>

        {timelineData.map((item, index) => {
          const isEven = index % 2 === 0;

          return (
            <div key={item.year} className="mb-20 relative z-10">
              {/* Year badge */}
              <div className="flex justify-center mb-6">
                <div className={`${item.year && "bg-emerald-700 text-white py-4 px-10 rounded-full text-2xl font-semibold shadow-md"}`}>
                  {item.year}
                </div>
              </div>

              {/* Content Row */}
              <div className="flex flex-col md:flex-row items-center text-lg">
                {/* Left content */}
                {isEven && (
                  <>
                    <div className="w-full md:w-1/2 pr-0 md:pr-10">
                      <div className="bg-gray-100 py-10 px-10 rounded-lg shadow">
                        <p className="text-gray-700 leading-relaxed">
                          {item.content}
                        </p>
                      </div>
                    </div>
                    <div className="hidden md:block w-1/2"></div>
                  </>
                )}

                {/* Right content */}
                {!isEven && (
                  <>
                    <div className="hidden md:block w-1/2"></div>
                    <div className="w-full md:w-1/2 pl-0 md:pl-10">
                      <div className="bg-gray-100 p-10 rounded-lg shadow">
                        <p className="text-gray-700 leading-relaxed">
                          {item.content}
                        </p>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Timeline;
