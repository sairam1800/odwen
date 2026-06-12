"use client";

import { useState } from "react";

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

interface MonthSelectorProps {
  onMonthChange: (month: string, year: number) => void;
  currentMonth?: string;
  currentYear?: number;
}

export default function MonthSelector({
  onMonthChange,
  currentMonth = new Date().toLocaleString("default", { month: "long" }),
  currentYear = new Date().getFullYear(),
}: MonthSelectorProps) {
  const [selectedMonth, setSelectedMonth] = useState(currentMonth);
  const [selectedYear, setSelectedYear] = useState(currentYear);

  const handleMonthChange = (month: string) => {
    setSelectedMonth(month);
    onMonthChange(month, selectedYear);
  };

  const handleYearChange = (year: number) => {
    setSelectedYear(year);
    onMonthChange(selectedMonth, year);
  };

  const currentYear_num = new Date().getFullYear();
  const years = Array.from({ length: 5 }, (_, i) => currentYear_num - 2 + i);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap gap-2">
        {MONTHS.map((month) => (
          <button
            key={month}
            onClick={() => handleMonthChange(month)}
            className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all transform ${
              selectedMonth === month
                ? "bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-md scale-105"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300 hover:shadow-md"
            }`}
          >
            {month.slice(0, 3)}
          </button>
        ))}
      </div>

      <select
        value={selectedYear}
        onChange={(e) => handleYearChange(parseInt(e.target.value))}
        className="px-4 py-3 border-2 border-gray-300 rounded-lg bg-white text-gray-900 text-sm font-semibold focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all max-w-xs"
      >
        {years.map((year) => (
          <option key={year} value={year}>
            {year}
          </option>
        ))}
      </select>
    </div>
  );
}
