"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import dynamic from "next/dynamic";

// Load ClientOnlySelect without SSR to avoid hydration mismatch
const ClientOnlySelect = dynamic(() => import("./ClientOnlySelect"), {
  ssr: false,
});

// Sample Data
const mortgageData = [
  { month: "Sep", purchase: 5.8, refinance: 6.1 },
  { month: "Oct", purchase: 5.7, refinance: 6.0 },
  { month: "Nov", purchase: 6.45, refinance: 6.8 },
  { month: "Dec", purchase: 6.3, refinance: 6.7 },
  { month: "Jan, 2025", purchase: 6.55, refinance: 6.85 },
  { month: "Feb", purchase: 6.4, refinance: 6.75 },
  { month: "Mar", purchase: 6.2, refinance: 6.5 },
  { month: "Apr", purchase: 6.5, refinance: 6.7 },
  { month: "May", purchase: 6.4, refinance: 6.6 },
  { month: "Jun", purchase: 6.45, refinance: 6.62 },
  { month: "Jul", purchase: 6.2, refinance: 6.5 },
  { month: "Aug", purchase: 6.22, refinance: 6.52 },
];

// Filter options
const stateOptions = [
  { value: "all", label: "All (average)" },
  { value: "ny", label: "New York" },
  { value: "ca", label: "California" },
  { value: "tx", label: "Texas" },
];

const loanOptions = [
  { value: "all", label: "All (average)" },
  { value: "fixed", label: "30-year Fixed" },
  { value: "arm", label: "5/1 ARM" },
  { value: "jumbo", label: "Jumbo" },
];

export default function MortgageRateTrends() {
  const [selectedState, setSelectedState] = useState(stateOptions[0]);
  const [selectedLoan, setSelectedLoan] = useState(loanOptions[0]);

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-6">
        Historical mortgage rate trends
      </h2>

      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="w-full md:w-1/2">
          <ClientOnlySelect
            options={stateOptions}
            value={selectedState}
            onChange={(option) => setSelectedState(option)}
            className="text-black"
          />
        </div>
        <div className="w-full md:w-1/2">
          <ClientOnlySelect
            options={loanOptions}
            value={selectedLoan}
            onChange={(option) => setSelectedLoan(option)}
            className="text-black"
          />
        </div>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={mortgageData}>
          <XAxis dataKey="month" />
          <YAxis
            domain={[5, 8]}
            tickFormatter={(val) => `${val.toFixed(1)}%`}
          />
          <Tooltip formatter={(value: any) => `${value}%`} />
          <Legend />
          <Line
            type="monotone"
            dataKey="purchase"
            stroke="#10B981"
            strokeWidth={3}
            dot={{ stroke: "#10B981", strokeWidth: 2, r: 4 }}
            activeDot={{ r: 6 }}
            name="Purchase"
          />
          <Line
            type="monotone"
            dataKey="refinance"
            stroke="#6366F1"
            strokeWidth={3}
            strokeDasharray="4 2"
            dot={false}
            name="Refinance"
          />
        </LineChart>
      </ResponsiveContainer>

      <div className="flex gap-4 mt-4 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-emerald-500 rounded-sm"></div> Purchase
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-0.5 bg-indigo-500"></div> Refinance
        </div>
      </div>
    </div>
  );
}
