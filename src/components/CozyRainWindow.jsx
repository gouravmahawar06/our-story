import { useMemo } from "react";
import { motion } from "framer-motion";
import { CONFIG } from "../data/config";

function generateDrops(count) {
  return Array.from({ length: count }).map((_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 4,
    duration: Math.random() * 1.2 + 1.4,
    size: Math.random() * 2 + 1,
  }));
}

export default function CozyRainWindow({ onContinue }) {
  const drops = useMemo(() => generateDrops(28), []);

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-6 py-10 overflow-hidden bg-[#2a2436]">
      <div className="absolute inset-0 overflow-hidden opacity-70">
        {drops.map((d) => (
          <motion.div
            key={d.id}
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: "110vh", opacity: [0, 0.6, 0.6, 0] }}
            transition={{ duration: d.duration, delay: d.delay, repeat: Infinity, ease: "linear" }}
            style={{ left: `${d.left}%`, width: d.size, height: d.size * 14 }}
            className="absolute rounded-full bg-gradient-to-b from-transparent via-[#C9D9E8]/60 to-transparent"
          />
        ))}
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-[#E8BF7A]/10 via-transparent to-transparent" />

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 text-center max-w-sm"
      >
        <p className="text-[#C9A8D9] uppercase tracking-[6px] text-xs mb-4">
          somewhere, it's raining
        </p>
        <p
          style={{ fontFamily: "Cormorant Garamond" }}
          className="text-2xl italic text-white/90 leading-relaxed mb-10"
        >
          On days like this, I just wish you were here,
          <br />
          <span className="text-[#E3A8B8]">warm, quiet, and close, {CONFIG.girlName}.</span>
        </p>

        <button
          onClick={onContinue}
          className="w-full rounded-full bg-gradient-to-r from-[#C98FA0] to-[#B79FBF] py-4 text-white transition-all duration-300 hover:scale-105 active:scale-95"
        >
          Continue →
        </button>
      </motion.div>
    </div>
  );
}