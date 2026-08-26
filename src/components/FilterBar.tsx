"use client";

import React from "react";
import { CONTINENTS } from "@/lib/timeData";

interface FilterBarProps {
  selectedContinent: string;
  onContinentChange: (continent: string) => void;
  sortBy: "default" | "timezone";
  onSortChange: (sort: "default" | "timezone") => void;
}

export default function FilterBar({
  selectedContinent,
  onContinentChange,
  sortBy,
  onSortChange,
}: FilterBarProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-4 items-center justify-between w-full">
      <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
        {CONTINENTS.map((continent) => (
          <button
            key={continent}
            onClick={() => onContinentChange(continent)}
            className={`px-4 py-2 rounded-full font-medium transition-all duration-300 ${
              selectedContinent === continent
                ? "bg-blue-600 dark:bg-blue-500 text-white shadow-lg"
                : "bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-white hover:bg-slate-300 dark:hover:bg-slate-700"
            }`}
          >
            {continent}
          </button>
        ))}
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => onSortChange("default")}
          className={`px-4 py-2 rounded-full font-medium transition-all duration-300 ${
            sortBy === "default"
              ? "bg-blue-600 dark:bg-blue-500 text-white shadow-lg"
              : "bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-white hover:bg-slate-300 dark:hover:bg-slate-700"
          }`}
        >
          Default
        </button>
        <button
          onClick={() => onSortChange("timezone")}
          className={`px-4 py-2 rounded-full font-medium transition-all duration-300 ${
            sortBy === "timezone"
              ? "bg-blue-600 dark:bg-blue-500 text-white shadow-lg"
              : "bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-white hover:bg-slate-300 dark:hover:bg-slate-700"
          }`}
        >
          Sort by UTC
        </button>
      </div>
    </div>
  );
}
