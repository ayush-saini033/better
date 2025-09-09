import React from "react";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

interface CardProps {
  title: string;
  description?: string;
  image: string;
  hasArrow?: boolean;
  backgroundColor?: string;
  textColor?: string;
  isLarge?: boolean;
}

const Card: React.FC<CardProps> = ({
  title,
  description,
  image,
  hasArrow = true,
  backgroundColor = "bg-gray-50",
  textColor = "text-gray-800",
  isLarge = false,
}) => {
  return (
    <div
      className={`${backgroundColor} rounded-3xl p-6 ${
        isLarge ? "col-span-2" : ""
      } relative overflow-hidden`}
    >
      <div className="flex flex-col h-full">
        <div className="flex-1">
          <h3
            className={`text-xl font-semibold mb-4 ${textColor} leading-tight`}
          >
            {title}
          </h3>
          {description && (
            <p className={`text-sm ${textColor} mb-6 leading-relaxed`}>
              {description}
            </p>
          )}
        </div>

        {hasArrow && (
          <div className="flex justify-start mb-4">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm">
              <ArrowRight className="w-5 h-5 text-gray-600" />
            </div>
          </div>
        )}

        <div className="mt-auto">
          <Image
            src={image}
            height={300}
            width={300}
            alt={title}
            className="w-full h-48 object-cover rounded-2xl"
          />
        </div>
      </div>
    </div>
  );
};

const MortgageLendingCards: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto p-6 bg-white">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* AI Mortgage Lending Card */}
        <Card
          title="How AI Mortgage Lending is Transforming the Home Loan Process"
          image="https://media.better.com/better-com/homepage/learning-center/ai-mortgage.webp"
          backgroundColor="bg-gray-50"
        />

        {/* One Day Mortgage Card */}
        <Card
          title="One Day Mortgage¹"
          description="Kick your home loan into hyperdrive. Going from locked rate to Commitment Letter takes weeks for traditional lenders. We do it in a single day. Traditional lenders deliver a Commitment Letter in a few weeks.¹"
          image="https://media.better.com/better-com/homepage/learning-center/one-day-mortgage.webp"
          backgroundColor="bg-green-100"
        />

        {/* Better HELOC Card */}
        <Card
          title="Better HELOC"
          description="Introducing One Day HELOC²—your express lane to getting cash from your home with our Home Equity Line of Credit². Access up to 90% of your home equity as cash in as little as 7 days.³"
          image="https://media.better.com/better-com/homepage/learning-center/better-heloc.webp"
          backgroundColor="bg-gray-50"
        />

        {/* Insurance Card */}
        <Card
          title="Insurance"
          image="https://media.better.com/better-com/homepage/learning-center/insurance.webp"
          backgroundColor="bg-gray-50"
        />
      </div>

      {/* Additional branding section */}
      <div className="mt-8 flex justify-end">
        <div className="bg-green-100 rounded-2xl p-8 w-80">
          <div className="text-right">
            <h2 className="text-4xl font-bold text-green-800">
              <span className="text-6xl">1</span> One Day
              <br />
              Mortgage<sup className="text-sm">™</sup>
            </h2>
          </div>
        </div>
      </div>

      {/* Footer disclaimers */}
      <div className="mt-8 text-xs text-gray-500 space-y-1">
        <p>
          ¹ Commitment Letter issued within 24 hours of initial application for
          qualifying borrowers.
        </p>
        <p>² Subject to credit approval and home equity requirements.</p>
        <p>
          ³ Timeline may vary based on documentation requirements and
          verification processes.
        </p>
      </div>
    </div>
  );
};

export default MortgageLendingCards;
