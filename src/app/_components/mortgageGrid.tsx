import Image from "next/image";
import { useState } from "react";

const data = [
  {
    title: "How AI Mortgage Lending is Transforming the Home Loan Process",
    img: "https://media.better.com/better-com/homepage/learning-center/ai-mortgage.webp",
    link: "#",
  },
  {
    title: "One Day Mortgage¹",
    description:
      "Kick your home loan into hyperdrive. Going from locked rate to Commitment Letter takes weeks for traditional lenders. We do it in a single day. Traditional lenders deliver a Commitment Letter in a few weeks.¹",
    logo: "https://media.better.com/better-com/homepage/learning-center/one-day-mortgage.webp",
    link: "#",
  },
  {
    title: "Better HELOC",
    description:
      "Introducing One Day HELOC™—your express lane to getting cash from your home with our Home Equity Line of Credit². Access up to 90% of your home equity as cash in as little as 7 days.³",
    img: "https://media.better.com/better-com/homepage/learning-center/better-heloc.webp",
    link: "#",
  },
  {
    title: "Insurance",
    img: "https://media.better.com/better-com/homepage/learning-center/insurance.webp",
    link: "#",
  },
];
const data2 = [
  {
    title: "How AI Mortgage Lending is Transforming the Home Loan Process",
    img: "https://media.better.com/better-com/homepage/learning-center/mortgage-calculator.webp",
    link: "#",
  },
  {
    title: "One Day Mortgage¹",
    description:
      "Kick your home loan into hyperdrive. Going from locked rate to Commitment Letter takes weeks for traditional lenders. We do it in a single day. Traditional lenders deliver a Commitment Letter in a few weeks.¹",
    logo: "https://media.better.com/better-com/homepage/learning-center/affordability-calculator.webp",
    link: "#",
  },
  {
    title: "Better HELOC",
    description:
      "Introducing One Day HELOC™—your express lane to getting cash from your home with our Home Equity Line of Credit². Access up to 90% of your home equity as cash in as little as 7 days.³",
    img: "https://media.better.com/better-com/homepage/learning-center/heloc-calculator.webp",
    link: "#",
  },
  {
    title: "Insurance",
    img: "https://media.better.com/better-com/homepage/learning-center/fixed-rate-calculator.webp",
    link: "#",
  },
];
const data3 = [
  {
    title: "How AI Mortgage Lending is Transforming the Home Loan Process",
    img: "https://media.better.com/better-com/homepage/learning-center/good-dti.webp",
    link: "#",
  },
  {
    title: "One Day Mortgage¹",
    description:
      "Kick your home loan into hyperdrive. Going from locked rate to Commitment Letter takes weeks for traditional lenders. We do it in a single day. Traditional lenders deliver a Commitment Letter in a few weeks.¹",
    logo: "https://media.better.com/better-com/homepage/learning-center/buy-house-without-realtor.webp",
    link: "#",
  },
  {
    title: "Better HELOC",
    description:
      "Introducing One Day HELOC™—your express lane to getting cash from your home with our Home Equity Line of Credit². Access up to 90% of your home equity as cash in as little as 7 days.³",
    img: "https://media.better.com/better-com/homepage/learning-center/loan-timeline.webp",
    link: "#",
  },
  {
    title: "Insurance",
    img: "https://media.better.com/better-com/homepage/learning-center/conventional-loan.webp",
    link: "#",
  },
];

const ArrowButton = ({ onClick }: { onClick?: () => void }) => (
  <button
    onClick={onClick}
    className="flex items-center justify-center w-9 h-9 border border-gray-400 rounded-full hover:border-green-600 transition"
    aria-label="Go"
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      viewBox="0 0 24 24"
      className="w-5 h-5 text-green-800"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M5 12h14M13 5l7 7-7 7"
      />
    </svg>
  </button>
);

const tabs = [
  { id: 1, label: "Our products" },
  { id: 2, label: "Calculators" },
  { id: 3, label: "Guides & FAQs" },
];

const MortgageGrid = () => {

  const [activeSection, setActiveSection] = useState(1);

  return (
    <>
      <div className="flex flex-col md:flex-row justify-between items-center bg-[#FFFCF8] p-6 md:p-10 rounded-lg">
        {/* Left: Heading */}
        <div className="text-center md:text-left">
          <h2 className="text-6xl  text-gray-900 leading-tight">
            Got questions?
          </h2>
          <p className="text-6xl  text-gray-900 leading-tight">
            We&apos;ve got answers
          </p>
        </div>

        {/* Right: Buttons */}
        <div className="flex space-x-4 mt-4 md:mt-0">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveSection(tab.id)}
              className={`px-6 py-2 rounded-full font-semibold shadow-sm transition
        ${
          activeSection === tab.id
            ? "border-2 border-green-700 text-green-800 bg-white hover:bg-green-50"
            : "border border-gray-300 text-gray-800 bg-white hover:bg-gray-100"
        }
      `}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>
      {activeSection === 1 && (
        <div className="p-6 bg-[#F5FAF2] min-h-screen">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Left Top */}
            <div className="bg-[#E9F0E7] rounded-lg p-6 flex flex-col justify-between shadow-sm">
              <h2 className="font-semibold text-lg text-green-900 mb-4">
                {data[0].title}
              </h2>
              <ArrowButton />
              <div className="mt-4">
                <Image
                  src={data[0].img!}
                  alt={data[0].title}
                  width={400}
                  height={240}
                  className="rounded-md object-cover w-full"
                  priority
                />
              </div>
            </div>

            {/* Middle Top */}
            <div className="bg-[#E9F0E7] rounded-lg p-6 flex flex-col justify-between shadow-sm col-span-1 md:col-span-1">
              <h3 className="font-bold text-green-900 text-lg mb-2">
                {data[1].title}
              </h3>
              <p className="text-green-900 text-sm mb-4">
                {data[1].description}
              </p>
              <ArrowButton />
            </div>

            {/* Right Top - Big Logo */}
            <div className="bg-[#C7E1B9] rounded-lg p-6 flex items-center justify-center shadow-sm md:flex">
              <Image
                src={data[1].logo!}
                alt="One Day Mortgage Logo"
                width={300}
                height={300}
                className="object-contain"
                priority
              />
            </div>

            {/* Bottom Left */}
            <div className="bg-[#E9F0E7] rounded-lg p-6 flex flex-col justify-between shadow-sm col-span-1 md:col-span-2">
              <div className="flex items-center gap-6">
                <Image
                  src={data[2].img!}
                  alt={data[2].title}
                  width={220}
                  height={140}
                  className="rounded-md object-cover"
                  priority
                />
                <div>
                  <h3 className="font-semibold text-green-900 text-lg mb-2">
                    {data[2].title}
                  </h3>
                  <p className="text-green-900 text-sm">
                    {data[2].description}
                  </p>
                </div>
              </div>
              <div className="mt-4 flex justify-start">
                <ArrowButton />
              </div>
            </div>

            {/* Bottom Right */}
            <div className="bg-[#E9F0E7] rounded-lg p-6 flex flex-col justify-between shadow-sm">
              <h3 className="font-semibold text-green-900 text-lg mb-2">
                {data[3].title}
              </h3>
              <ArrowButton />
              <div className="mt-4">
                <Image
                  src={data[3].img!}
                  alt={data[3].title}
                  width={400}
                  height={240}
                  className="rounded-md object-cover w-full"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      )}
      {activeSection === 2 && (
        <div className="p-6 bg-[#F5FAF2] min-h-screen">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Left Top */}
            <div className="bg-[#E9F0E7] rounded-lg p-6 flex flex-col justify-between shadow-sm">
              <h2 className="font-semibold text-lg text-green-900 mb-4">
                {data2[0].title}
              </h2>
              <ArrowButton />
              <div className="mt-4">
                <Image
                  src={data2[0].img!}
                  alt={data2[0].title}
                  width={400}
                  height={240}
                  className="rounded-md object-cover w-full"
                  priority
                />
              </div>
            </div>

            {/* Middle Top */}
            <div className="bg-[#E9F0E7] rounded-lg p-6 flex flex-col justify-between shadow-sm col-span-1 md:col-span-1">
              <h3 className="font-bold text-green-900 text-lg mb-2">
                {data2[1].title}
              </h3>
              <p className="text-green-900 text-sm mb-4">
                {data2[1].description}
              </p>
              <ArrowButton />
            </div>

            {/* Right Top - Big Logo */}
            <div className="bg-[#C7E1B9] rounded-lg p-6 flex items-center justify-center shadow-sm md:flex">
              <Image
                src={data2[1].logo!}
                alt="One Day Mortgage Logo"
                width={300}
                height={300}
                className="object-contain"
                priority
              />
            </div>

            {/* Bottom Left */}
            <div className="bg-[#E9F0E7] rounded-lg p-6 flex flex-col justify-between shadow-sm col-span-1 md:col-span-2">
              <div className="flex items-center gap-6">
                <Image
                  src={data2[2].img!}
                  alt={data2[2].title}
                  width={220}
                  height={140}
                  className="rounded-md object-cover"
                  priority
                />
                <div>
                  <h3 className="font-semibold text-green-900 text-lg mb-2">
                    {data2[2].title}
                  </h3>
                  <p className="text-green-900 text-sm">
                    {data2[2].description}
                  </p>
                </div>
              </div>
              <div className="mt-4 flex justify-start">
                <ArrowButton />
              </div>
            </div>

            {/* Bottom Right */}
            <div className="bg-[#E9F0E7] rounded-lg p-6 flex flex-col justify-between shadow-sm">
              <h3 className="font-semibold text-green-900 text-lg mb-2">
                {data2[3].title}
              </h3>
              <ArrowButton />
              <div className="mt-4">
                <Image
                  src={data2[3].img!}
                  alt={data2[3].title}
                  width={400}
                  height={240}
                  className="rounded-md object-cover w-full"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      )}
      {activeSection === 3 && (
        <div className="p-6 bg-[#F5FAF2] min-h-screen">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Left Top */}
            <div className="bg-[#E9F0E7] rounded-lg p-6 flex flex-col justify-between shadow-sm">
              <h2 className="font-semibold text-lg text-green-900 mb-4">
                {data3[0].title}
              </h2>
              <ArrowButton />
              <div className="mt-4">
                <Image
                  src={data3[0].img!}
                  alt={data3[0].title}
                  width={400}
                  height={240}
                  className="rounded-md object-cover w-full"
                  priority
                />
              </div>
            </div>

            {/* Middle Top */}
            <div className="bg-[#E9F0E7] rounded-lg p-6 flex flex-col justify-between shadow-sm col-span-1 md:col-span-1">
              <h3 className="font-bold text-green-900 text-lg mb-2">
                {data3[1].title}
              </h3>
              <p className="text-green-900 text-sm mb-4">
                {data3[1].description}
              </p>
              <ArrowButton />
            </div>

            {/* Right Top - Big Logo */}
            <div className="bg-[#C7E1B9] rounded-lg p-6 flex items-center justify-center shadow-sm md:flex">
              <Image
                src={data3[1].logo!}
                alt="One Day Mortgage Logo"
                width={300}
                height={300}
                className="object-contain"
                priority
              />
            </div>

            {/* Bottom Left */}
            <div className="bg-[#E9F0E7] rounded-lg p-6 flex flex-col justify-between shadow-sm col-span-1 md:col-span-2">
              <div className="flex items-center gap-6">
                <Image
                  src={data3[2].img!}
                  alt={data3[2].title}
                  width={220}
                  height={140}
                  className="rounded-md object-cover"
                  priority
                />
                <div>
                  <h3 className="font-semibold text-green-900 text-lg mb-2">
                    {data3[2].title}
                  </h3>
                  <p className="text-green-900 text-sm">
                    {data3[2].description}
                  </p>
                </div>
              </div>
              <div className="mt-4 flex justify-start">
                <ArrowButton />
              </div>
            </div>

            {/* Bottom Right */}
            <div className="bg-[#E9F0E7] rounded-lg p-6 flex flex-col justify-between shadow-sm">
              <h3 className="font-semibold text-green-900 text-lg mb-2">
                {data3[3].title}
              </h3>
              <ArrowButton />
              <div className="mt-4">
                <Image
                  src={data3[3].img!}
                  alt={data3[3].title}
                  width={400}
                  height={240}
                  className="rounded-md object-cover w-full"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default MortgageGrid;
