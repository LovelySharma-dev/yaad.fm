"use client";

import { useEffect, useRef, useState } from "react";
import { Howl } from "howler";
import { AnimatePresence, motion } from "framer-motion";
import stations from "@/public/content/stations.json";
import { PomodoroTimer } from "@/components/timer/PomodoroTimer";

type Pillar = "Beats" | "Waves";

export default function Home() {
  const [currentStationIndex, setCurrentStationIndex] = useState(0);
  const [openPillar, setOpenPillar] = useState<Pillar>("Beats");
  const [isPlaying, setIsPlaying] = useState(false);
  const [time, setTime] = useState("");
  const shouldResumeRef = useRef(false);

  const audioRef = useRef<Howl | null>(null);

  const activeStation = stations[currentStationIndex];

  const beats = stations.filter((station) => station.pillar === "Beats");

  const waves = stations.filter((station) => station.pillar === "Waves");

  /* =========================================================
     CLOCK
  ========================================================= */

  useEffect(() => {
    const updateTime = () => {
      setTime(
        new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        }),
      );
    };

    updateTime();

    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  /* =========================================================
     AUDIO
  ========================================================= */

  /* =========================================================
   AUDIO
========================================================= */

  useEffect(() => {
    const previous = audioRef.current;

    if (previous) {
      previous.stop();
      previous.unload();
      audioRef.current = null;
    }

    const sound = new Howl({
      src: [activeStation.audioUrl],
      html5: true,
      loop: true,
      volume: 0.65,

      onload: () => {
        console.log("Audio loaded:", activeStation.audioUrl);

        if (shouldResumeRef.current) {
          sound.play();
          shouldResumeRef.current = false;
        }
      },

      onplay: () => {
        setIsPlaying(true);
      },

      onpause: () => {
        setIsPlaying(false);
      },

      onstop: () => {
        setIsPlaying(false);
      },

      onend: () => {
        sound.play();
      },

      onloaderror: (id, error) => {
        console.error("Audio load error:", {
          id,
          error,
          url: activeStation.audioUrl,
        });

        setIsPlaying(false);
      },

      onplayerror: (id, error) => {
        console.error("Audio play error:", {
          id,
          error,
        });

        setIsPlaying(false);
      },
    });

    audioRef.current = sound;

    return () => {
      sound.stop();
      sound.unload();

      if (audioRef.current === sound) {
        audioRef.current = null;
      }
    };
  }, [activeStation.audioUrl]);
  /* =========================================================
     PLAY / PAUSE
  ========================================================= */

  const togglePlayback = () => {
    const sound = audioRef.current;

    if (!sound) return;

    if (sound.playing()) {
      sound.pause();
    } else {
      sound.play();
    }
  };

  /* =========================================================
     STATION SELECT
  ========================================================= */

  const selectStation = (stationId: string) => {
    const index = stations.findIndex((station) => station.id === stationId);

    if (index === -1) return;

    shouldResumeRef.current = audioRef.current?.playing() ?? false;

    setCurrentStationIndex(index);
  };

  /* =========================================================
     PILLAR TOGGLE
  ========================================================= */

  const togglePillar = (pillar: Pillar) => {
    setOpenPillar((current) => (current === pillar ? ("" as Pillar) : pillar));
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-black text-white">
      {/* =====================================================
          LIVING BACKGROUND
      ====================================================== */}

      <AnimatePresence mode="sync">
        <motion.div
          key={activeStation.id}
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url("${activeStation.image}")`,
          }}
          initial={{
            opacity: 0,
            scale: 1.08,
          }}
          animate={{
            opacity: 1,
            scale: 1.03,
          }}
          exit={{
            opacity: 0,
            scale: 1.08,
          }}
          transition={{
            opacity: {
              duration: 1.2,
              ease: "easeInOut",
            },
            scale: {
              duration: 10,
              ease: "linear",
            },
          }}
        />
      </AnimatePresence>

      {/* Warm breathing layer */}
      <motion.div
        className="
          absolute
          inset-0
          bg-[radial-gradient(circle_at_center,rgba(251,191,36,0.08),transparent_55%)]
        "
        animate={{
          opacity: [0.4, 0.7, 0.4],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Dark readability */}
      <div className="absolute inset-0 bg-black/35" />

      {/* Center vignette */}
      <div
        className="
          absolute
          inset-0
          bg-[radial-gradient(circle_at_center,transparent_10%,rgba(0,0,0,0.5)_100%)]
        "
      />

      {/* Bottom gradient */}
      <div
        className="
          absolute
          inset-x-0
          bottom-0
          h-[60%]
          bg-gradient-to-t
          from-black
          via-black/70
          to-transparent
        "
      />

      {/* =====================================================
          CONTENT
      ====================================================== */}

      <div className="relative z-10 flex min-h-screen flex-col">
        {/* ===================================================
            HEADER
        ==================================================== */}

        <header className="shrink-0 px-4 py-4 sm:px-6 sm:py-6">
          <div className="mx-auto flex max-w-7xl items-start justify-between">
            <div>
              <h1
                className="
                  text-2xl
                  font-black
                  tracking-[0.08em]
                  text-amber-100
                  sm:text-3xl
                "
              >
                yaad.fm
              </h1>

              <p
                className="
                  mt-1
                  text-[9px]
                  uppercase
                  tracking-[0.25em]
                  text-amber-100/60
                "
              >
                sip • drift • focus
              </p>
              <a
                href="https://github.com/LovelySharma-dev"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 w-fit text-[9px] text-amber-100/35 transition-colors hover:text-amber-300/70"
              >
                made with ☕ by Lovely
              </a>
            </div>

            <div className="flex items-center gap-2">
              <PomodoroTimer />

              <div
                className="
                  flex
                  h-10
                  items-center
                  rounded-full
                  border
                  border-white/10
                  bg-black/40
                  px-3
                  backdrop-blur-xl
                  sm:px-4
                "
              >
                <span className="font-mono text-xs tracking-wider text-amber-100 sm:text-sm">
                  {time || "00:00:00"}
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* ===================================================
            HERO
        ==================================================== */}

        <section className="flex flex-1 items-center justify-center px-4">
          <div className="flex w-full max-w-2xl flex-col items-center text-center">
            {/* Pillar */}
            <motion.div
              key={activeStation.pillar}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <span
                className="
                  rounded-full
                  border
                  border-amber-300/25
                  bg-amber-400/10
                  px-3.5
                  py-1.5
                  text-[10px]
                  font-semibold
                  uppercase
                  tracking-[0.2em]
                  text-amber-300
                  backdrop-blur-md
                "
              >
                {activeStation.pillar}
              </span>
            </motion.div>

            {/* Station */}
            <div className="mt-4 flex h-[90px] items-center justify-center sm:h-[110px]">
              <AnimatePresence mode="wait">
                <motion.h2
                  key={activeStation.id}
                  initial={{
                    opacity: 0,
                    y: 15,
                    filter: "blur(8px)",
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    filter: "blur(0px)",
                  }}
                  exit={{
                    opacity: 0,
                    y: -15,
                    filter: "blur(8px)",
                  }}
                  transition={{
                    duration: 0.45,
                  }}
                  className="
                    text-4xl
                    font-black
                    leading-none
                    tracking-tight
                    text-amber-50
                    drop-shadow-2xl
                    sm:text-5xl
                    md:text-6xl
                  "
                >
                  {activeStation.name}
                </motion.h2>
              </AnimatePresence>
            </div>

            {/* Subtitle */}
            <div className="flex h-10 items-center">
              <AnimatePresence mode="wait">
                <motion.p
                  key={`${activeStation.id}-subtitle`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="
                    text-sm
                    font-medium
                    text-amber-100/75
                    drop-shadow-lg
                    sm:text-base
                  "
                >
                  {activeStation.subtitle}
                </motion.p>
              </AnimatePresence>
            </div>

            {/* Play button */}
            <motion.button
              type="button"
              onClick={togglePlayback}
              aria-label={isPlaying ? "Pause" : "Play"}
              animate={
                isPlaying
                  ? {
                      scale: [1, 1.04, 1],
                      boxShadow: [
                        "0 0 0 rgba(251,191,36,0)",
                        "0 0 45px rgba(251,191,36,0.35)",
                        "0 0 0 rgba(251,191,36,0)",
                      ],
                    }
                  : {
                      scale: 1,
                    }
              }
              transition={
                isPlaying
                  ? {
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }
                  : {
                      duration: 0.2,
                    }
              }
              className="
                mt-7
                flex
                h-16
                w-16
                items-center
                justify-center
                rounded-full
                border-2
                border-amber-200
                bg-amber-400
                text-slate-950
                shadow-2xl
                transition-colors
                hover:bg-amber-300
                active:scale-95
                sm:h-20
                sm:w-20
              "
            >
              {isPlaying ? (
                <svg
                  className="h-6 w-6 fill-current sm:h-8 sm:w-8"
                  viewBox="0 0 24 24"
                >
                  <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                </svg>
              ) : (
                <svg
                  className="ml-1 h-6 w-6 fill-current sm:h-8 sm:w-8"
                  viewBox="0 0 24 24"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              )}
            </motion.button>
          </div>
        </section>

        {/* ===================================================
            STATION DOCK
        ==================================================== */}

        <section className="shrink-0 px-4 pb-5 sm:px-6 sm:pb-7">
          <div className="mx-auto max-w-5xl">
            {/* Pillar buttons */}
            <div className="flex justify-center gap-2">
              <PillarButton
                label="Beats"
                count={beats.length}
                active={openPillar === "Beats"}
                onClick={() => togglePillar("Beats")}
              />

              <PillarButton
                label="Waves"
                count={waves.length}
                active={openPillar === "Waves"}
                onClick={() => togglePillar("Waves")}
              />
            </div>

            {/* Expanded stations */}
            <AnimatePresence initial={false}>
              {openPillar && (
                <motion.div
                  key={openPillar}
                  initial={{
                    opacity: 0,
                    height: 0,
                    y: 8,
                  }}
                  animate={{
                    opacity: 1,
                    height: "auto",
                    y: 0,
                  }}
                  exit={{
                    opacity: 0,
                    height: 0,
                    y: 8,
                  }}
                  transition={{
                    duration: 0.3,
                    ease: "easeOut",
                  }}
                  className="overflow-hidden"
                >
                  <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
                    {(openPillar === "Beats" ? beats : waves).map((station) => (
                      <StationCard
                        key={station.id}
                        station={station}
                        active={station.id === activeStation.id}
                        isPlaying={station.id === activeStation.id && isPlaying}
                        onClick={() => selectStation(station.id)}
                      />
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>
      </div>
    </main>
  );
}

/* ============================================================
   PILLAR BUTTON
============================================================ */

function PillarButton({
  label,
  count,
  active,
  onClick,
}: {
  label: string;
  count: number;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileTap={{ scale: 0.96 }}
      className={`
        flex
        items-center
        gap-2
        rounded-full
        border
        px-5
        py-2
        text-xs
        font-semibold
        uppercase
        tracking-[0.15em]
        backdrop-blur-xl
        transition-all
        ${
          active
            ? "border-amber-300/40 bg-amber-400 text-slate-950 shadow-lg"
            : "border-white/10 bg-black/40 text-white/60 hover:bg-white/10 hover:text-white"
        }
      `}
    >
      {label}

      <span
        className={`
          rounded-full
          px-1.5
          py-0.5
          text-[9px]
          ${active ? "bg-black/10" : "bg-white/10"}
        `}
      >
        {count}
      </span>

      <motion.span
        animate={{
          rotate: active ? 180 : 0,
        }}
        transition={{ duration: 0.2 }}
      >
        ↓
      </motion.span>
    </motion.button>
  );
}

/* ============================================================
   STATION CARD
============================================================ */

type Station = (typeof stations)[number];

function StationCard({
  station,
  active,
  onClick,
  isPlaying,
}: {
  station: Station;
  active: boolean;
  isPlaying: boolean;
  onClick: () => void;
}) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      initial={{
        opacity: 0,
        y: 10,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      whileHover={{
        y: -2,
      }}
      whileTap={{
        scale: 0.98,
      }}
      transition={{
        duration: 0.25,
      }}
      className={`
        group
        relative
        h-16
        overflow-hidden
        rounded-xl
        border
        text-left
        shadow-xl
        sm:h-20
        ${
          active
            ? "border-amber-300/80 ring-1 ring-amber-300/30"
            : "border-white/10"
        }
      `}
    >
      {/* Thumbnail */}
      <div
        className="
          absolute
          inset-0
          bg-cover
          bg-center
          transition-transform
          duration-700
          group-hover:scale-110
        "
        style={{
          backgroundImage: `url("${station.image}")`,
        }}
      />

      {/* Overlay */}
      <div
        className={`
          absolute
          inset-0
          transition-colors
          ${active ? "bg-black/25" : "bg-black/55 group-hover:bg-black/40"}
        `}
      />

      {/* Card content */}
      <div className="relative flex h-full flex-col justify-end p-3">
        <span className="truncate text-xs font-bold text-white drop-shadow-lg sm:text-sm">
          {station.name}
        </span>

        <span className="mt-0.5 truncate text-[9px] text-white/60 sm:text-[10px]">
          {station.subtitle}
        </span>
      </div>

      {/* Playing indicator */}
      {active && (
        <motion.div
          className="
            absolute
            right-2
            top-2
            flex
            h-5
            w-5
            items-center
            justify-center
            rounded-full
            bg-amber-400
            text-[9px]
            font-black
            text-slate-950
          "
          animate={{
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
          }}
        >
          {[1, 2, 3].map((bar) => (
            <motion.span
              key={bar}
              className="w-[2px] rounded-full bg-slate-950"
              animate={{
                height: ["30%", "100%", "50%", "80%", "30%"],
              }}
              transition={{
                duration: 0.8,
                repeat: Infinity,
                delay: bar * 0.12,
                ease: "easeInOut",
              }}
            />
          ))}
        </motion.div>
      )}
    </motion.button>
  );
}
