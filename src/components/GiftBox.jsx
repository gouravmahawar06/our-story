import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CONFIG } from "../data/config";
import { playChime } from "./soundfx";

function BurstParticles() {
  const particles = useMemo(() => {
    const HUES = ["#D9A0A0", "#C9B896", "#B79FBF", "#E3A8B8", "#F2D9A8"];
    return Array.from({ length: 30 }).map((_, i) => {
      const angle = (i / 30) * Math.PI * 2 + Math.random() * 0.3;
      const distance = 90 + Math.random() * 160;
      return {
        id: i,
        x: Math.cos(angle) * distance,
        y: Math.sin(angle) * distance - 40,
        delay: Math.random() * 0.2,
        size: Math.random() * 7 + 4,
        hue: HUES[i % HUES.length],
      };
    });
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
      {particles.map((p) => (
        <motion.span
          key={p.id}
          initial={{ x: 0, y: 0, opacity: 1, scale: 0.4 }}
          animate={{ x: p.x, y: p.y, opacity: 0, scale: 1.3, rotate: 180 }}
          transition={{ duration: 1.4, delay: p.delay, ease: "easeOut" }}
          style={{
            background: p.hue,
            width: p.size,
            height: p.size * 1.3,
          }}
          className="absolute rounded-[60%_40%_60%_40%]"
        />
      ))}
    </div>
  );
}

export default function GiftBox({ onOpen }) {
  const [stage, setStage] = useState("closed");
  // closed -> untying -> opening -> open

  const handleTap = () => {
    if (stage !== "closed") return;
    setStage("untying");
    playChime();

    setTimeout(() => setStage("opening"), 550);
    setTimeout(() => setStage("open"), 1350);
    setTimeout(() => onOpen?.(), 2350);
  };

  return (
    <div
      className="relative flex min-h-screen flex-col items-center justify-center px-6 overflow-hidden"
      style={{ perspective: 1200 }}
    >
      <AnimatePresence>
        {stage === "closed" && (
          <motion.p
            exit={{ opacity: 0, y: -6 }}
            style={{ fontFamily: "Cormorant Garamond" }}
            className="mb-12 text-center text-[#8A7A6D] uppercase tracking-[4px] text-xs"
          >
            a gift,{" "}
            <span className="italic text-lg text-[#4A3A2E] normal-case">
              for {CONFIG.girlName}
            </span>
          </motion.p>
        )}
      </AnimatePresence>

      {/* Ambient glow behind box */}
      <motion.div
        animate={{ opacity: [0.4, 0.7, 0.4], scale: [1, 1.08, 1] }}
        transition={{ duration: 3.5, repeat: Infinity }}
        className="absolute h-[280px] w-[280px] rounded-full bg-[#E8BF7A]/25 blur-[100px] -z-10"
      />

      <div
        onClick={handleTap}
        className="relative w-[220px] h-[190px] cursor-pointer"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Reveal glow burst */}
        <AnimatePresence>
          {(stage === "opening" || stage === "open") && (
            <motion.div
              initial={{ opacity: 0.95, scale: 0.2 }}
              animate={{ opacity: 0, scale: 4 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="absolute inset-0 rounded-full bg-[#F2D9A8] blur-2xl -z-10"
            />
          )}
        </AnimatePresence>

        {stage === "opening" && <BurstParticles />}

        {/* Box base with satin gradient + shine */}
        <div
          className="absolute bottom-0 w-full h-[135px] rounded-md overflow-hidden"
          style={{
            background:
              "linear-gradient(155deg, #D9A0AE 0%, #C98FA0 45%, #A9738A 100%)",
            boxShadow: "0 25px 60px rgba(90,60,50,0.35)",
          }}
        >
          {/* Glossy sheen */}
          <div
            className="absolute inset-0 opacity-40"
            style={{
              background:
                "linear-gradient(115deg, transparent 30%, rgba(255,255,255,0.5) 45%, transparent 60%)",
            }}
          />
          {/* Vertical ribbon */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-7 h-full bg-gradient-to-b from-[#F6EBD8] to-[#EBD8B8]" />
        </div>

        {/* Horizontal ribbon band across the box (fixed, doesn't open) */}
        <div className="absolute bottom-[54px] left-0 w-full h-7 bg-gradient-to-r from-[#F6EBD8] to-[#EBD8B8] z-10" />

        {/* Lid */}
        <motion.div
          animate={{
            rotateX:
              stage === "opening" || stage === "open" ? -155 : 0,
            y: stage === "opening" || stage === "open" ? -6 : 0,
          }}
          transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
          style={{
            transformOrigin: "top center",
            transformStyle: "preserve-3d",
          }}
          className="absolute top-0 w-full h-[46px] rounded-md z-20 overflow-hidden"
        >
          <div
            className="w-full h-full"
            style={{
              background:
                "linear-gradient(155deg, #E8B4C0 0%, #D9A0AE 50%, #C98FA0 100%)",
              boxShadow: "0 4px 12px rgba(90,60,50,0.2)",
            }}
          />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-7 h-full bg-gradient-to-b from-[#F6EBD8] to-[#EBD8B8]" />
        </motion.div>

        {/* Bow */}
        <AnimatePresence>
          {stage === "closed" && (
            <motion.svg
              exit={{ scale: 0, opacity: 0, y: -30, rotate: 40 }}
              transition={{ duration: 0.5 }}
              viewBox="0 0 80 56"
              className="absolute -top-8 left-1/2 -translate-x-1/2 w-20 z-30"
            >
              {/* tails */}
              <path d="M40 20 L28 50 L36 46 L40 30 Z" fill="#EBD8B8" />
              <path d="M40 20 L52 50 L44 46 L40 30 Z" fill="#F6EBD8" />
              {/* loops */}
              <ellipse cx="20" cy="24" rx="18" ry="13" fill="#F6EBD8" transform="rotate(-18 20 24)" />
              <ellipse cx="60" cy="24" rx="18" ry="13" fill="#EBD8B8" transform="rotate(18 60 24)" />
              <ellipse cx="20" cy="24" rx="11" ry="7" fill="#E8C9A8" transform="rotate(-18 20 24)" />
              <ellipse cx="60" cy="24" rx="11" ry="7" fill="#DCC49E" transform="rotate(18 60 24)" />
              {/* knot */}
              <circle cx="40" cy="24" r="9" fill="#F1E2C4" />
              <circle cx="40" cy="24" r="5" fill="#E8C9A8" />
            </motion.svg>
          )}
        </AnimatePresence>

        {/* Inner glow visible once lid opens */}
        {(stage === "opening" || stage === "open") && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-x-2 bottom-2 top-12 rounded-md bg-gradient-to-t from-[#F2D9A8] via-[#F2D9A8]/60 to-transparent"
          />
        )}
      </div>

      <AnimatePresence>
        {stage === "closed" && (
          <motion.p
            exit={{ opacity: 0 }}
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2.2, repeat: Infinity }}
            className="mt-12 text-[#8A7A6D] text-sm tracking-wide"
          >
            tap to untie the ribbon
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}