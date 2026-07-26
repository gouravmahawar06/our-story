import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { CONFIG } from "../data/config";
import ConfettiButton from "./ConfettiButton";

const MEETING_DATE = "2026-08-12T00:00:00";

function getCountdown(target) {
  const now = new Date();
  const diff = target - now;
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, passed: true };
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds, passed: false };
}

const PROMISES = [
  "This meeting — twelfth of August, your birthday, and us together.",
  "Meeting each other's families, properly, without a countdown after.",
  "No more goodbyes at a station or airport.",
  "A home with one address, not two cities.",
  "Growing old still choosing each other, every single day.",
];

export default function NextMeeting({ onContinue }) {
  const target = useMemo(() => new Date(MEETING_DATE), []);
  const [time, setTime] = useState(() => getCountdown(target));

  useEffect(() => {
    const id = setInterval(() => setTime(getCountdown(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-6 py-10 overflow-hidden">
      <ConfettiButton />

      <motion.div
        animate={{ opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[400px] w-[400px] rounded-full bg-[#E8BF7A]/25 blur-[130px] -z-10"
      />

      <p className="text-[#B08C6A] uppercase tracking-[6px] text-xs mb-3">
        counting down to
      </p>
      <p style={{ fontFamily: "Cormorant Garamond" }} className="text-3xl italic text-[#4A3A2E] text-center mb-1">
        12th August
      </p>
      <p className="text-[#B67F8F] text-sm mb-8 text-center">
        our next meeting — and your birthday too 🎂
      </p>

      {time.passed ? (
        <p style={{ fontFamily: "Cormorant Garamond" }} className="text-2xl italic text-[#4A3A2E] mb-10">
          The day is here. Happy Birthday, {CONFIG.girlName}. ❤️
        </p>
      ) : (
        <div className="flex gap-4 mb-12">
          {[
            { label: "days", value: time.days },
            { label: "hrs", value: time.hours },
            { label: "min", value: time.minutes },
            { label: "sec", value: time.seconds },
          ].map((u) => (
            <div key={u.label} className="flex flex-col items-center">
              <span style={{ fontFamily: "Cormorant Garamond" }} className="text-3xl text-[#4A3A2E] tabular-nums">
                {String(u.value).padStart(2, "0")}
              </span>
              <span className="text-[10px] uppercase tracking-[3px] text-[#B08C6A] mt-1">
                {u.label}
              </span>
            </div>
          ))}
        </div>
      )}

      <p className="text-[#B08C6A] uppercase tracking-[6px] text-xs mb-6">
        what's still ahead of us
      </p>

      <div className="w-full max-w-sm space-y-4 mb-10">
        {PROMISES.map((p, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15, duration: 0.5 }}
            className="flex items-start gap-3"
          >
            <div className="mt-1 h-2 w-2 rounded-full bg-[#B67F8F] shrink-0" />
            <p className="text-[#5C4A3D] text-sm leading-relaxed">{p}</p>
          </motion.div>
        ))}
      </div>

      <button
        onClick={onContinue}
        className="w-full max-w-sm rounded-full bg-gradient-to-r from-[#C98FA0] to-[#B79FBF] py-4 text-white transition-all duration-300 hover:scale-105 active:scale-95"
      >
        Continue →
      </button>
    </div>
  );
}