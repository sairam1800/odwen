"use client";

import { useState } from "react";

interface PeriodFilterProps {
  onFilterChange: (period: string) => void;
  currentPeriod?: string;
}

export default function PeriodFilter({
  onFilterChange,
  currentPeriod = "monthly",
}: PeriodFilterProps) {
  const [selectedPeriod, setSelectedPeriod] = useState(currentPeriod);

  const periods = [
    { id: "monthly", label: "Monthly" },
    { id: "quarterly", label: "Quarterly" },
    { id: "halfyearly", label: "Half-Yearly" },
    { id: "yearly", label: "Yearly" },
  ];

  const handlePeriodChange = (period: string) => {
    setSelectedPeriod(period);
    onFilterChange(period);
  };

  return (
    <div className="flex flex-wrap gap-2">
      {periods.map((period) => (
        <button
          key={period.id}
          onClick={() => handlePeriodChange(period.id)}
          className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all transform ${
            selectedPeriod === period.id
              ? "bg-gradient-to-r from-indigo-600 to-indigo-700 text-white shadow-md scale-105"
              : "bg-gray-200 text-gray-700 hover:bg-gray-300 hover:shadow-md"
          }`}
        >
          {period.label}
        </button>
      ))}
    </div>
  );
}
