import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CONFIG } from "../data/config";
import WishLanterns from "./WishLanterns";
import GrowingTree from "./GrowingTree";

function getElapsed(start) {
  const now = new Date();
  const totalSeconds = Math.floor((now - start) / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds };
}

function ordinal(n) {
  const s = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

function getAnniversaryInfo(start) {
  const now = new Date();
  const month = start.getMonth();
  const day = start.getDate();

  const thisYearAnniv = new Date(now.getFullYear(), month, day, 0, 0, 0);
  const msInDay = 86400000;
  const diffDays = Math.round((thisYearAnniv - now) / msInDay);
  const years = now.getFullYear() - start.getFullYear();

  if (diffDays === 0) {
    return { status: "today", years };
  } else if (diffDays > 0) {
    return { status: "upcoming", daysLeft: diffDays, years };
  } else {
    return { status: "passed", daysSince: Math.abs(diffDays), years };
  }
}

function WishBurst() {
  const particles = useMemo(() => {
    return Array.from({ length: 26 }).map((_, i) => {
      const angle = (i / 26) * Math.PI * 2 + Math.random() * 0.3;
      const distance = 120 + Math.random() * 140;
      return {
        id: i,
        x: Math.cos(angle) * distance,
        y: Math.sin(angle) * distance,
        delay: Math.random() * 0.15,
        size: Math.random() * 6 + 4,
        hue: i % 3,
      };
    });
  }, []);

  const HUES = ["#D9A0A0", "#C9B896", "#B79FBF"];

  return (
    <div className="fixed inset-0 z-50 pointer-events-none flex items-center justify-center">
      {particles.map((p) => (
        <motion.span
          key={p.id}
          initial={{ x: 0, y: 0, opacity: 1, scale: 0.5 }}
          animate={{ x: p.x, y: p.y, opacity: 0, scale: 1.2, rotate: 180 }}
          transition={{ duration: 1.3, delay: p.delay, ease: "easeOut" }}
          style={{
            background: HUES[p.hue],
            width: p.size,
            height: p.size * 1.3,
          }}
          className="absolute rounded-[60%_40%_60%_40%]"
        />
      ))}
    </div>
  );
}

function Candle({ lit, onBlow, delay, height }) {
  return (
    <button
      onClick={onBlow}
      className="flex flex-col items-center focus:outline-none"
      style={{ width: 30 }}
    >
      <div className="h-7 flex items-end justify-center mb-[-2px] relative z-10">
        <AnimatePresence mode="wait">
          {lit ? (
            <motion.svg
              key="flame"
              width="18"
              height="26"
              viewBox="0 0 18 26"
              initial={{ opacity: 0, scale: 0.3 }}
              animate={{ opacity: 1, scale: [1, 1.12, 0.95, 1.08, 1] }}
              exit={{ opacity: 0, scale: 0, y: -10 }}
              transition={{
                opacity: { delay, duration: 0.4 },
                scale: {
                  delay: delay + 0.4,
                  duration: 1.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
                exit: { duration: 0.35 },
              }}
            >
              <ellipse cx="9" cy="10" rx="6" ry="10" fill="#F2A65A" opacity="0.9" />
              <ellipse cx="9" cy="12" rx="3.4" ry="6" fill="#FCD98A" opacity="0.95" />
            </motion.svg>
          ) : (
            <motion.svg
              key="smoke"
              width="18"
              height="26"
              viewBox="0 0 18 26"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0.5, 0], y: [-2, -14] }}
              transition={{ duration: 1.2 }}
            >
              <path
                d="M9 20 Q12 14 8 10 Q5 6 9 2"
                stroke="#B0A99E"
                strokeWidth="1.2"
                fill="none"
                opacity="0.6"
              />
            </motion.svg>
          )}
        </AnimatePresence>
      </div>
      <div
        style={{ height }}
        className="w-6 rounded-t-sm bg-gradient-to-b from-[#F1E2C4] to-[#E3CBA3] border border-[#C9A876]/40"
      />
    </button>
  );
}

export default function ThreeYears({ onContinue }) {
  const start = useMemo(() => new Date(CONFIG.relationshipStart), []);
  const [elapsed, setElapsed] = useState(() => getElapsed(start));
  const anniv = useMemo(() => getAnniversaryInfo(start), [start]);

  const [candles, setCandles] = useState([true, true, true]);
  const [wishMade, setWishMade] = useState(false);
  const [showBurst, setShowBurst] = useState(false);

  useEffect(() => {
    const id = setInterval(() => setElapsed(getElapsed(start)), 1000);
    return () => clearInterval(id);
  }, [start]);

  const blowCandle = (i) => {
    if (!candles[i]) return;
    navigator.vibrate?.(40);
    const updated = [...candles];
    updated[i] = false;
    setCandles(updated);

    if (updated.every((c) => !c)) {
      setTimeout(() => {
        setWishMade(true);
        setShowBurst(true);
        setTimeout(() => setShowBurst(false), 1600);
      }, 400);
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-6 py-12 text-center overflow-hidden">

      {showBurst && <WishBurst />}

      <motion.div
        animate={{ opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[420px] w-[420px] rounded-full bg-[#E8BF7A]/25 blur-[130px] -z-10"
      />

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
      >
        <p className="text-[#B08C6A] uppercase tracking-[6px] text-xs mb-4">
          A little milestone
        </p>

        <WishLanterns />

        <div className="flex justify-center gap-4 mb-3">
          <Candle lit={candles[0]} onBlow={() => blowCandle(0)} delay={0.2} height={46} />
          <Candle lit={candles[1]} onBlow={() => blowCandle(1)} delay={0.6} height={58} />
          <Candle lit={candles[2]} onBlow={() => blowCandle(2)} delay={1.0} height={46} />
        </div>

        <AnimatePresence mode="wait">
          {!wishMade ? (
            <motion.p
              key="hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-[#8A7A6D] text-xs tracking-wide mb-8"
            >
              tap each candle to make a wish
            </motion.p>
          ) : (
            <motion.p
              key="wish"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-[#B67F8F] italic text-sm tracking-wide mb-8"
            >
              ✨ your wish has been made ✨
            </motion.p>
          )}
        </AnimatePresence>

        <h1
          style={{ fontFamily: "Cormorant Garamond" }}
          className="text-4xl sm:text-5xl text-[#4A3A2E] leading-tight max-w-md mx-auto mb-6"
        >
          {anniv.status === "today" && (
            <>
              Happy {ordinal(anniv.years)} Anniversary,
              <br />
              <span className="text-[#B67F8F] italic">{CONFIG.girlName}.</span>
            </>
          )}
          {anniv.status === "upcoming" && (
            <>
              {anniv.daysLeft} days until our
              <br />
              <span className="text-[#B67F8F] italic">
                {ordinal(anniv.years)} year together.
              </span>
            </>
          )}
          {anniv.status === "passed" && (
            <>
              {anniv.daysSince} days since we
              <br />
              <span className="text-[#B67F8F] italic">
                completed {anniv.years} beautiful years.
              </span>
            </>
          )}
        </h1>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.9 }}
        className="mb-4"
      >
        <p className="text-[#8A7A6D] text-sm mb-2 tracking-wide">
          and we're still counting...
        </p>
        <div className="flex items-end justify-center gap-3">
          {[
            { label: "days", value: elapsed.days },
            { label: "hrs", value: elapsed.hours },
            { label: "min", value: elapsed.minutes },
            { label: "sec", value: elapsed.seconds },
          ].map((u) => (
            <div key={u.label} className="flex flex-col items-center">
              <span
                style={{ fontFamily: "Cormorant Garamond" }}
                className="text-3xl sm:text-4xl text-[#4A3A2E] tabular-nums"
              >
                {String(u.value).padStart(2, "0")}
              </span>
              <span className="text-[10px] uppercase tracking-[3px] text-[#B08C6A] mt-1">
                {u.label}
              </span>
            </div>
          ))}
        </div>
      </motion.div>

      <GrowingTree />

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.9 }}
        className="grid grid-cols-2 gap-3 w-full max-w-sm mb-10"
      >
        {[
          { label: "Years", value: "3" },
          { label: "Real Meetings", value: "4" },
          { label: "Days Together", value: `${elapsed.days}+` },
          { label: "Reasons To Smile", value: "∞" },
        ].map((s) => (
          <div
            key={s.label}
            className="rounded-2xl bg-white/40 border border-[#D9C7A8]/50 py-4 px-3 backdrop-blur-sm"
          >
            <p
              style={{ fontFamily: "Cormorant Garamond" }}
              className="text-2xl text-[#4A3A2E]"
            >
              {s.value}
            </p>
            <p className="text-[10px] uppercase tracking-[2px] text-[#B08C6A] mt-1">
              {s.label}
            </p>
          </div>
        ))}
      </motion.div>

      <motion.button
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.9 }}
        onClick={onContinue}
        className="w-full max-w-sm rounded-full bg-gradient-to-r from-[#C98FA0] to-[#B79FBF] py-4 text-white transition-all duration-300 hover:scale-105 active:scale-95"
      >
        Continue →
      </motion.button>

    </div>
  );
}