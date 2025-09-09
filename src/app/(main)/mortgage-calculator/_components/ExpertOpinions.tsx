import Image from "next/image";
import React from "react";

type Expert = {
  title: string;
  excerpt: string;
  name: string;
  role: string;
  nmls: string;
  avatarUrl: string;
};

const experts: Expert[] = [
  {
    title: "Should I wait for a better market?",
    excerpt:
      "If you’re buying a home, focus on what works for your budget and lifestyle right now instead of waiting for the ‘perfect’ market...",
    name: "River Robertson",
    role: "Loan Consultant",
    nmls: "#1698258",
    avatarUrl:
      "https://cdn.builder.io/api/v1/image/assets%2Fea37b90b89334a2ab1714e2159c75418%2Fe94ec6ef07b742ce9fcd987420e494e7",
  },
  {
    title: "Is it true rates will drop?",
    excerpt:
      "We’ve been hearing that for 3+ years, and many buyers have missed out on their dream home waiting for that ‘magic moment’. Nobody has ...",
    name: "David Schultz",
    role: "Loan Consultant",
    nmls: "#1952787",
    avatarUrl:
      "https://cdn.builder.io/api/v1/image/assets%2Fea37b90b89334a2ab1714e2159c75418%2Fe84f32b50c564f6b8d2fe9fb9aa01d6a",
  },
  {
    title: "How should buyers handle scary market headlines?",
    excerpt:
      "Often, the media headlines are inaccurate and sensationalized. Connect with a licensed loan officer who can help you sort through the noise...",
    name: "Libby Owens",
    role: "Senior Loan Consultant",
    nmls: "#2089666",
    avatarUrl:
      "https://cdn.builder.io/api/v1/image/assets%2Fea37b90b89334a2ab1714e2159c75418%2F5a3a349acdc640158bed98c296d8dfa5",
  },
];

export default function ExpertOpinions() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8 mt-22">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold text-gray-900">
          Expert opinions
        </h2>
        <span className="text-sm text-gray-500">1/1</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {experts.map((expert, idx) => (
          <div
            key={idx}
            className="bg-emerald-50 p-6 rounded-2xl flex flex-col justify-between"
          >
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {expert.title}
              </h3>
              <p className="text-sm text-gray-700 mb-4">{expert.excerpt}</p>
            </div>
            <div className="flex items-center gap-3 mt-auto">
              <Image
                src={expert.avatarUrl}
                alt={expert.name}
                width={100}
                height={100}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <p className="text-sm font-medium text-gray-900">
                  {expert.name}
                </p>
                <p className="text-xs text-gray-700">{expert.role}</p>
                <p className="text-xs text-gray-500">NMLS {expert.nmls}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
