import React from "react";
import { ArrowRight } from "lucide-react";

const resources = [
  {
    title: "Affordability calculator",
    description:
      "See how much home you can comfortably afford before you start shopping.",
    link: "Calculate my budget",
    href: "#",
  },
  {
    title: "Rent vs. buy calculator",
    description:
      "Wondering if it’s time to buy? Compare the real costs side by side.",
    link: "Compare my costs",
    href: "#",
  },
  {
    title: "HELOC payment calculator",
    description:
      "Know what getting cash from your home could cost before you decide.",
    link: "Estimate my payments",
    href: "#",
  },
  {
    title: "Mortgage rates",
    description:
      "Stay on top of rates so you can lock in the right one at the right time.",
    link: "See today's rates",
    href: "#",
  },
  {
    title: "HELOC rates",
    description: "Compare the latest HELOC rates and understand your options.",
    link: "See today's rates",
    href: "#",
  },
  {
    title: "Refinance rates",
    description:
      "Check current refi rates to see if lowering your payment is within reach.",
    link: "See today's rates",
    href: "#",
  },
];

export default function ResourcesGrid() {
  return (
    <div className="max-w-7xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-6">
        More resources: Rates & Calculators
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {resources.map((item, index) => (
          <div
            key={index}
            className="bg-green-50 p-6 rounded-md shadow-sm flex flex-col justify-between h-full"
          >
            <div>
              <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
              <p className="text-sm text-gray-700 mb-4">{item.description}</p>
            </div>
            <a
              href={item.href}
              className="text-green-700 font-semibold inline-flex items-center gap-1 text-sm"
            >
              {item.link} <ArrowRight size={16} />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
