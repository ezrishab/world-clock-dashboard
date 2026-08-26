"use client";

import React, { useState, useEffect } from "react";
import { Clock } from "@/lib/timeData";
import { CLOCKS_DATA } from "@/lib/timeData";
import {
  searchClocks,
  sortClocksByContinent,
  sortClocksByTimezone,
} from "@/lib/timeUtils";
import ClockCard from "./ClockCard";
import SearchBar from "./SearchBar";
import FilterBar from "./FilterBar";
import ThemeToggle from "./ThemeToggle";
import { Globe, Heart, Settings2, Plus } from "lucide-react";

export default function Dashboard() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedContinent, setSelectedContinent] = useState("All");
  const [sortBy, setSortBy] = useState<"default" | "timezone">("default");
  const [favorites, setFavorites] = useState<string[]>([]);
  const [filteredClocks, setFilteredClocks] = useState<Clock[]>(CLOCKS_DATA);
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [showAnalogClock, setShowAnalogClock] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Load favorites from localStorage
  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem("favorites");
    if (saved) {
      setFavorites(JSON.parse(saved));
    }
  }, []);

  // Save favorites to localStorage
  useEffect(() => {
    if (mounted) {
      localStorage.setItem("favorites", JSON.stringify(favorites));
    }
  }, [favorites, mounted]);

  // Filter and sort clocks
  useEffect(() => {
    let result = [...CLOCKS_DATA];

    // Apply search
    if (searchQuery) {
      result = searchClocks(result, searchQuery);
    }

    // Apply continent filter
    result = sortClocksByContinent(result, selectedContinent);

    // Apply sorting
    if (sortBy === "timezone") {
      result = sortClocksByTimezone(result);
    }

    // Apply favorites filter
    if (showFavoritesOnly) {
      result = result.filter((clock) => favorites.includes(clock.id));
    }

    setFilteredClocks(result);
  }, [searchQuery, selectedContinent, sortBy, favorites, showFavoritesOnly]);

  const toggleFavorite = (clockId: string) => {
    setFavorites((prev) =>
      prev.includes(clockId)
        ? prev.filter((id) => id !== clockId)
        : [...prev, clockId]
    );
  };

  if (!mounted) return null;

  const favoriteCount = filteredClocks.filter((c) => favorites.includes(c.id))
    .length;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 backdrop-blur-sm bg-opacity-80 dark:bg-opacity-80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl text-white shadow-lg">
                <Globe size={24} />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                  World Clock
                </h1>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Track time across all major cities
                </p>
              </div>
            </div>
            <ThemeToggle />
          </div>

          {/* Search Bar */}
          <div className="flex justify-center mb-4">
            <SearchBar
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
            />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filter and Controls */}
        <div className="mb-8 flex flex-col gap-4">
          <FilterBar
            selectedContinent={selectedContinent}
            onContinentChange={setSelectedContinent}
            sortBy={sortBy}
            onSortChange={setSortBy}
          />

          {/* Additional Controls */}
          <div className="flex flex-wrap gap-2 items-center justify-center sm:justify-start">
            <button
              onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full font-medium transition-all duration-300 ${
                showFavoritesOnly
                  ? "bg-red-600 dark:bg-red-500 text-white shadow-lg"
                  : "bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-white hover:bg-slate-300 dark:hover:bg-slate-700"
              }`}
            >
              <Heart size={18} />
              Favorites ({favoriteCount})
            </button>

            <button
              onClick={() => setShowAnalogClock(!showAnalogClock)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full font-medium transition-all duration-300 ${
                showAnalogClock
                  ? "bg-green-600 dark:bg-green-500 text-white shadow-lg"
                  : "bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-white hover:bg-slate-300 dark:hover:bg-slate-700"
              }`}
            >
              <Settings2 size={18} />
              Analog {showAnalogClock ? "ON" : "OFF"}
            </button>
          </div>
        </div>

        {/* Clocks Grid */}
        {filteredClocks.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fadeIn">
            {filteredClocks.map((clock) => (
              <ClockCard
                key={clock.id}
                clock={clock}
                isFavorite={favorites.includes(clock.id)}
                onToggleFavorite={toggleFavorite}
                analogClock={showAnalogClock}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
            <Globe size={64} className="text-slate-300 dark:text-slate-700 mb-4" />
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
              No clocks found
            </h3>
            <p className="text-slate-500 dark:text-slate-400">
              Try adjusting your search or filters
            </p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 mt-16 py-8 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-slate-500 dark:text-slate-400">
          <p>
            ✨ World Clock Dashboard • Displaying live time across{" "}
            {new Set(CLOCKS_DATA.map((c) => c.country)).size} countries and{" "}
            {CLOCKS_DATA.length} cities
          </p>
        </div>
      </footer>
    </div>
  );
}
