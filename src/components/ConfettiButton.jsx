import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { playChime } from "./soundfx";

function Burst() {
  const particles = useMemo(() => {
    const HUES = ["#D9A0A0", "#C9B896", "#B79FBF", "#E3A8B8", "#F2D9A8"];
    return Array.from({ length: 34 }).map((_, i) => {
      const angle = (i / 34) * Math.PI * 2 + Math.random() * 0.3;
      const distance = 100 + Math.random() * 220;
      return {
        id: i,
        x: Math.cos(angle) * distance,
        y: Math.sin(angle) * distance,
        delay: Math.random() * 0.15,
        size: Math.random() * 7 + 4,
        hue: HUES[i % HUES.length],
      };
    });
  }, []);

  return (
    <div className="fixed inset-0 z-[110] pointer-events-none flex items-center justify-center">
      {particles.map((p) => (
        <motion.span
          key={p.id}
          initial={{ x: 0, y: 0, opacity: 1, scale: 0.4 }}
          animate={{ x: p.x, y: p.y, opacity: 0, scale: 1.3, rotate: 180 }}
          transition={{ duration: 1.3, delay: p.delay, ease: "easeOut" }}
          style={{ background: p.hue, width: p.size, height: p.size * 1.3 }}
          className="absolute rounded-[60%_40%_60%_40%]"
        />
      ))}
    </div>
  );
}

export default function ConfettiButton() {
  const [burst, setBurst] = useState(false);

  const trigger = () => {
    playChime();
    setBurst(true);
    setTimeout(() => setBurst(false), 1400);
  };

  return (
    <>
      <motion.button
        onClick={trigger}
        whileTap={{ scale: 0.85 }}
        className="fixed bottom-6 left-6 z-[100] flex h-11 w-11 items-center justify-center rounded-full bg-white/50 backdrop-blur-xl border border-[#c9ab8f]/30 shadow-sm text-lg"
      >
        🎉
      </motion.button>
      <AnimatePresence>{burst && <Burst />}</AnimatePresence>
    </>
  );
}