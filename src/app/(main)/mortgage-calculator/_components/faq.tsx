import { useState } from "react";
import { ChevronDown } from "lucide-react";

type FAQItem = {
  question: string;
  answer: string;
};

const faqData: FAQItem[] = [
  {
    question:
      "How to find your payments with a mortgage calculator for home loans",
    answer:
      "Use the calculator to estimate monthly payments based on loan amount, interest rate, and term.",
  },
  {
    question: "What you can do with this home payment calculator",
    answer:
      "You can compare loan options, estimate affordability, and understand how payments change with inputs.",
  },
  {
    question: "What does a mortgage payment include?",
    answer:
      "Typically includes principal, interest, taxes, and insurance (PITI).",
  },
  {
    question: "Mortgage payment formula",
    answer: "The formula is: M = P[r(1+r)^n]/[(1+r)^n – 1]",
  },
  {
    question: "How to lower monthly mortgage payments",
    answer: "Increase down payment, refinance, or extend the loan term.",
  },
  {
    question: "Types of mortgage loans",
    answer: "Fixed-rate, adjustable-rate, FHA, VA, USDA, and jumbo loans.",
  },
];

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div className="max-w-6xl mx-auto divide-y divide-gray-300 mt-22">
      {faqData.map((item, index) => (
        <div key={index}>
          <button
            onClick={() => toggle(index)}
            className="w-full flex justify-between items-center py-5 text-left"
          >
            <span className="font-medium text-gray-900 text-2xl">
              {item.question}
            </span>
            <ChevronDown
              className={`h-5 w-5 text-gray-500 transition-transform duration-300 ${
                openIndex === index ? "rotate-180" : ""
              }`}
            />
          </button>
          {openIndex === index && (
            <div className="pb-5 pr-8 text-2xl text-gray-700">{item.answer}</div>
          )}
        </div>
      ))}
    </div>
  );
}
