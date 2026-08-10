"use client";

import { useState, useEffect } from "react";
import stations from "@/public/content/stations.json";
import {PomodoroTimer} from "../components/timer/PomodoroTimer";

export default function Home() {
  const [currentStationIndex, setCurrentStationIndex] = useState(0);
  const [time, setTime] = useState<string>("");
  const [isPlaying, setIsPlaying] = useState(false);

  const activeStation = stations[currentStationIndex];

  // Update live clock
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        }),
      );
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <main className="relative h-screen w-screen overflow-hidden select-none bg-zinc-950 text-white font-sans">
      {/* Background Image Container */}
      <div
        key={activeStation.id}
        className="absolute inset-0 bg-cover bg-center transition-all duration-700 ease-in-out scale-105"
        style={{ backgroundImage: `url('${activeStation.image}')` }}
      >
        {/* Aesthetic Dark Vignette Overlay for Readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/60 backdrop-blur-[1px]" />
      </div>

      {/* Top Header Bar: Brand & Live Clock */}
      <header className="relative z-20 flex items-center justify-between p-6 md:p-10">
        <div>
          <h1 className="text-3xl font-extrabold tracking-wider text-amber-200 drop-shadow-md">
            yaad.fm
          </h1>
          <p className="text-xs text-amber-100/80 tracking-widest uppercase">
            sip • drift • focus
          </p>
        </div>

        {/* Live Clock Widget */}
        <div className="flex items-center space-x-3">
          <PomodoroTimer />
          <div className="bg-black/50 backdrop-blur-md px-5 py-2 rounded-full border border-white/10 shadow-xl hidden sm:block">
            <span className="text-lg font-mono text-amber-100 tracking-wider">
              {time || "00:00:00"}
            </span>
          </div>
        </div>
      </header>

      {/* Dead-Center Hero Layout: Title, Badge, Subtitle & Play Button */}
      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-4 pointer-events-none">
        <div className="pointer-events-auto flex flex-col items-center max-w-xl">
          {/* Pillar Badge */}
          <span className="px-4 py-1.5 bg-amber-500/20 text-amber-300 text-xs font-semibold rounded-full border border-amber-400/30 mb-4 tracking-widest uppercase shadow-sm">
            {activeStation.pillar}
          </span>

          {/* Centered Main Title */}
          <h2 className="text-5xl md:text-7xl font-black text-amber-50 tracking-tight drop-shadow-2xl mb-3">
            {activeStation.name}
          </h2>

          {/* Centered Subtitle */}
          <p className="text-lg md:text-xl text-amber-100/90 font-medium drop-shadow mb-8 max-w-md">
            {activeStation.subtitle}
          </p>

          {/* Main Play / Pause Button */}
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-20 h-20 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold rounded-full flex items-center justify-center shadow-2xl transition-all transform hover:scale-110 active:scale-95 border-2 border-amber-200"
          >
            {isPlaying ? (
              <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24">
                <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
              </svg>
            ) : (
              <svg className="w-8 h-8 fill-current ml-1" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Bottom Bar: Station Selector Carousel */}
      <footer className="absolute bottom-0 left-0 right-0 z-20 p-6 bg-gradient-to-t from-black/90 via-black/50 to-transparent">
        <div className="flex items-center justify-center space-x-3 overflow-x-auto pb-2">
          {stations.map((st, idx) => (
            <button
              key={st.id}
              onClick={() => setCurrentStationIndex(idx)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all backdrop-blur-md border ${
                idx === currentStationIndex
                  ? "bg-amber-400 border-amber-200 text-slate-950 font-bold shadow-lg scale-105"
                  : "bg-black/50 border-white/10 text-white/80 hover:bg-white/10"
              }`}
            >
              {st.name}
            </button>
          ))}
        </div>
      </footer>
    </main>
  );
}
