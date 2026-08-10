"use client";

import { useRef, useState, useEffect } from "react";
import { Howl } from "howler";
import { AnimatePresence, motion } from "framer-motion";
type TimerMode = "work" | "shortBreak" | "longBreak";

const MODE_TIMES: Record<TimerMode, number> = {
  work: 25 * 60,
  shortBreak: 5 * 60,
  longBreak: 15 * 60,
};

const MODE_LABELS: Record<TimerMode, string> = {
  work: "Focus",
  shortBreak: "Short Break",
  longBreak: "Long Break",
};
export const PomodoroTimer = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<TimerMode>("work");
  const [timeLeft, setTimeLeft] = useState<number>(MODE_TIMES.work);
  const [isRunning, setIsRunning] = useState(false);

  const chimeRef = useRef<Howl | null>(null);

  // initialise soft chime sound on finish
  useEffect(() => {
    chimeRef.current = new Howl({
      src: ["https://odgfrwtkxsvjqlexoldj.supabase.co/storage/v1/object/public/yaad-audio/ui/pomodoro-chime.mp3"],
      volume: 0.6,
      html5: false,
    });
    return () => {
      chimeRef.current?.unload();
      chimeRef.current = null;
    };
  }, []);

  // Timer Countdown Logic
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((time) => time - 1);
      }, 1000);
    } else if (timeLeft === 0 && isRunning) {
      setIsRunning(false);
      chimeRef.current?.play();

      // auto switch mode on finish
      if (mode === "work") {
        setMode("shortBreak");
        setTimeLeft(MODE_TIMES.shortBreak);
      } else {
        setMode("work");
        setTimeLeft(MODE_TIMES.longBreak);
      }
    }
    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [isRunning, timeLeft, mode]);

  // Sync time to browser tab title
  useEffect(() => {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    const formattedTime = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

    if (isRunning) {
      document.title = `${formattedTime} - ${MODE_LABELS[mode]} | yaad.fm`;
    } else {
      document.title = "yaad.fm - sip • drift • focus";
    }
  }, [timeLeft, isRunning, mode]);

  const switchMode = (newMode: TimerMode) => {
    setMode(newMode);
    setTimeLeft(MODE_TIMES[newMode]);
    setIsRunning(false);
  };

  const toggleTimer = () => setIsRunning(!isRunning);

  const resetTimer = () => {
    setIsRunning(false);
    setTimeLeft(MODE_TIMES.work);
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const formattedTime = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  return (
    <div className="realtive z-30">
      {/* floating timer toggle button in header area */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 bg-black/40 hover:bg-black/60 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 shadow-lg text-xs font-semibold text-amber-200 tracking-wider uppercase transition-all"
      >
        <svg
          className="w-4 h-4 fill-current text-amber-400"
          viewBox="0 0 24 24"
        >
          <path d="M12 20c4.41 0 8-3.59 8-8s-3.59-8-8-8-8 3.59-8 8 3.59 8 8 8zm0-18c5.52 0 10 4.48 10 10s-4.48 10-10 10S2 17.52 2 12 6.48 2 12 2zm1 5h-2v6l5.2 3.12.8-1.28-4-2.37V7z" />
        </svg>

        <span>{isRunning ? formattedTime : "Focus Timer"} </span>
      </button>

      {/* floating timer modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="absolute right-0 mt-3 w-80 bg-slate-950/80 backdrop-blur-xl border border-white/15 rounded-3xl p-5 shadow-2xl text-center text-white"
            initial={{ opacity: 0, scale: 0.9, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: -10 }}
          >
            {/* mode switch */}
            <div className="flex bg-white/5 p-1 rounded-2xl mb-5 border border-white/5">
              {(["work", "shortBreak", "longBreak"] as TimerMode[]).map((m) => (
                <button
                  key={m}
                  onClick={() => switchMode(m)}
                  className={`flex-1 py-1.5 text-xs font-medium rounded-xl transition-all ${
                    mode === m
                      ? "bg-amber-400 text-slate-950 font-bold shadow-md"
                      : "text-amber-100/70 hover:text-white"
                  }`}
                >
                  {m === "work"
                    ? "Focus"
                    : m === "shortBreak"
                      ? "Short Break"
                      : "Long Break"}
                </button>
              ))}
            </div>

            {/* countdown digits */}
            <div className="font-mono text-5xl font-black tracking-tight text-amber-100 my-2 drop-shadow-md">
              {formattedTime}
            </div>

            <p className="text-xs text-amber-200/60 uppercase tracking-widest mb-6">
              {MODE_LABELS[mode]} Mode
            </p>

            {/* Controls */}
            <div className="flex items-center justify-center space-x-3">
              <button
                className="px-6 py-2.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold rounded-xl text-sm shadow-lg transition-all active:scale-95"
                onClick={toggleTimer}
              >
                {isRunning ? "Pause" : "Start"}
              </button>

              <button
                onClick={resetTimer}
                className="p-2.5 bg-white/10 hover:bg-white/20 text-white rounded-xl transition-all"
                title="Reset"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M17.65 6.35C16.2 4.9 14.21 4 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08c-.82 2.33-3.04 4-5.65 4-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z" />
                </svg>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
