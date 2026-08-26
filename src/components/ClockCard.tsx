"use client";

import React, { useState, useEffect } from "react";
import { Clock } from "@/lib/timeData";
import { getTimeByTimezone, format12Hour, formatDate } from "@/lib/timeUtils";
import { Heart } from "lucide-react";

interface ClockCardProps {
  clock: Clock;
  isFavorite: boolean;
  onToggleFavorite: (clockId: string) => void;
  analogClock?: boolean;
}

export default function ClockCard({
  clock,
  isFavorite,
  onToggleFavorite,
  analogClock = false,
}: ClockCardProps) {
  const [time, setTime] = useState<Date | null>(null);
  const [dateStr, setDateStr] = useState<string>("");

  useEffect(() => {
    // Initial update
    const updateTime = () => {
      const newTime = getTimeByTimezone(clock.timezone);
      setTime(newTime);
      setDateStr(formatDate(newTime));
    };

    updateTime();

    // Update every second
    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, [clock.timezone]);

  if (!time) return null;

  const timeStr = format12Hour(time);
  const dateDisplay = dateStr.split(",")[0]; // Day
  const dateInfo = dateStr.split(",").slice(1).join(",").trim(); // Month, Date, Year

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-lg dark:shadow-xl dark:border dark:border-slate-800 hover:shadow-xl dark:hover:shadow-2xl transition-all duration-300 group relative overflow-hidden">
      {/* Background gradient effect */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-400/10 to-purple-400/10 dark:from-blue-600/10 dark:to-purple-600/10 rounded-full blur-3xl -z-0"></div>

      <div className="relative z-10">
        {/* Header with country info and favorite button */}
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center gap-3">
            <span className="text-4xl">{clock.flag}</span>
            <div>
              <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                {clock.country}
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {clock.city}
              </p>
            </div>
          </div>
          <button
            onClick={() => onToggleFavorite(clock.id)}
            className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title={isFavorite ? "Remove from favorites" : "Add to favorites"}
          >
            <Heart
              size={20}
              className={`transition-all duration-300 ${
                isFavorite
                  ? "fill-red-500 text-red-500"
                  : "text-slate-400 hover:text-red-500"
              }`}
            />
          </button>
        </div>

        {/* Timezone and UTC offset */}
        <div className="flex gap-4 mb-4">
          <div className="px-3 py-1 bg-blue-100 dark:bg-blue-900/40 rounded-full">
            <span className="text-sm font-semibold text-blue-700 dark:text-blue-300">
              {clock.timezone}
            </span>
          </div>
          <div className="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-full">
            <span className="text-sm font-semibold text-slate-600 dark:text-slate-300">
              {clock.utcOffset}
            </span>
          </div>
        </div>

        {/* Time display */}
        <div className="mb-4">
          <p className="text-5xl font-bold text-slate-900 dark:text-white font-mono tracking-tight">
            {timeStr}
          </p>
        </div>

        {/* Analog clock */}
        {analogClock && (
          <div className="flex justify-center mb-4">
            <AnalogClock time={time} />
          </div>
        )}

        {/* Date display */}
        <div className="flex justify-between items-center pt-4 border-t border-slate-200 dark:border-slate-800">
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Date
            </p>
            <p className="text-sm font-semibold text-slate-900 dark:text-white">
              {dateDisplay}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {dateInfo}
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Continent
            </p>
            <p className="text-sm font-semibold text-slate-900 dark:text-white">
              {clock.continent}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function AnalogClock({ time }: { time: Date }) {
  const seconds = time.getSeconds();
  const minutes = time.getMinutes();
  const hours = time.getHours() % 12;

  const secondDegrees = (seconds / 60) * 360;
  const minuteDegrees = (minutes / 60) * 360 + (seconds / 60) * 6;
  const hourDegrees = (hours / 12) * 360 + (minutes / 60) * 30;

  return (
    <div className="relative w-24 h-24 rounded-full border-4 border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-md">
      {/* Center dot */}
      <div className="absolute top-1/2 left-1/2 w-2 h-2 bg-slate-900 dark:bg-white rounded-full transform -translate-x-1/2 -translate-y-1/2 z-20"></div>

      {/* Hour hand */}
      <div
        className="absolute top-1/2 left-1/2 w-1 h-6 bg-slate-900 dark:bg-white rounded-full origin-bottom transform -translate-x-1/2"
        style={{
          transform: `translate(-50%, -100%) rotate(${hourDegrees}deg)`,
        }}
      ></div>

      {/* Minute hand */}
      <div
        className="absolute top-1/2 left-1/2 w-0.5 h-8 bg-slate-700 dark:bg-slate-300 rounded-full origin-bottom transform -translate-x-1/2"
        style={{
          transform: `translate(-50%, -100%) rotate(${minuteDegrees}deg)`,
        }}
      ></div>

      {/* Second hand */}
      <div
        className="absolute top-1/2 left-1/2 w-0.5 h-8 bg-red-500 rounded-full origin-bottom transform -translate-x-1/2"
        style={{
          transform: `translate(-50%, -100%) rotate(${secondDegrees}deg)`,
        }}
      ></div>

      {/* Hour markers */}
      {[...Array(12)].map((_, i) => (
        <div
          key={i}
          className="absolute w-0.5 h-2 bg-slate-900 dark:bg-white left-1/2 top-1 transform -translate-x-1/2"
          style={{
            transform: `translateX(-50%) rotate(${(i + 1) * 30}deg) translateY(0)`,
            transformOrigin: "center 44px",
          }}
        ></div>
      ))}
    </div>
  );
}
