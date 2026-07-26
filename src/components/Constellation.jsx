import { useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CONFIG } from "../data/config";
import { playTick } from "./soundfx";

const HEART_POINTS = [
  { x: 50, y: 30 },
  { x: 40, y: 20 },
  { x: 28, y: 22 },
  { x: 20, y: 32 },
  { x: 22, y: 45 },
  { x: 35, y: 58 },
  { x: 50, y: 72 },
  { x: 65, y: 58 },
  { x: 78, y: 45 },
  { x: 80, y: 32 },
  { x: 72, y: 22 },
  { x: 60, y: 20 },
];

export default function Constellation({ onContinue }) {
  const [range, setRange] = useState(null); // { start, end }
  const [dragging, setDragging] = useState(false);
  const [complete, setComplete] = useState(false);
  const containerRef = useRef(null);

  const stars = HEART_POINTS;

  const connected = useMemo(() => {
    if (!range) return [];
    const arr = [];
    for (let i = range.start; i <= range.end; i++) arr.push(i);
    return arr;
  }, [range]);

  const getRelativePos = (clientX, clientY) => {
    const rect = containerRef.current.getBoundingClientRect();
    return {
      x: ((clientX - rect.left) / rect.width) * 100,
      y: ((clientY - rect.top) / rect.height) * 100,
    };
  };

  const nearestStarIndex = (pos) => {
    let minDist = Infinity;
    let idx = -1;
    stars.forEach((s, i) => {
      const d = Math.hypot(s.x - pos.x, s.y - pos.y);
      if (d < minDist) {
        minDist = d;
        idx = i;
      }
    });
    return minDist < 9 ? idx : -1;
  };

  const handleMove = (clientX, clientY) => {
    if (!dragging || complete) return;
    const pos = getRelativePos(clientX, clientY);
    const idx = nearestStarIndex(pos);
    if (idx === -1) return;

    if (!range) {
      setRange({ start: idx, end: idx });
      playTick();
      navigator.vibrate?.(25);
      return;
    }

    if (idx >= range.start && idx <= range.end) return;

    if (idx === range.start - 1) {
      const next = { start: idx, end: range.end };
      setRange(next);
      playTick();
      navigator.vibrate?.(25);
      if (next.start === 0 && next.end === stars.length - 1) {
        setTimeout(() => setComplete(true), 500);
      }
    } else if (idx === range.end + 1) {
      const next = { start: range.start, end: idx };
      setRange(next);
      playTick();
      navigator.vibrate?.(25);
      if (next.start === 0 && next.end === stars.length - 1) {
        setTimeout(() => setComplete(true), 500);
      }
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-6 py-10 overflow-hidden bg-[#1c1330]">
      <p className="text-[#C9A8D9] uppercase tracking-[6px] text-xs mb-2">
        trace the sky
      </p>
      <p
        style={{ fontFamily: "Cormorant Garamond" }}
        className="italic text-white/80 text-lg mb-8"
      >
        connect the stars, from either end
      </p>

      <div
        ref={containerRef}
        className="relative w-full max-w-sm aspect-square touch-none"
        onMouseDown={() => setDragging(true)}
        onMouseUp={() => setDragging(false)}
        onMouseMove={(e) => handleMove(e.clientX, e.clientY)}
        onTouchStart={(e) => {
          setDragging(true);
          handleMove(e.touches[0].clientX, e.touches[0].clientY);
        }}
        onTouchEnd={() => setDragging(false)}
        onTouchMove={(e) => handleMove(e.touches[0].clientX, e.touches[0].clientY)}
      >
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
          {connected.length > 1 &&
            connected.slice(1).map((idx, i) => {
              const a = stars[connected[i]];
              const b = stars[idx];
              return (
                <motion.line
                  key={`${connected[i]}-${idx}`}
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  stroke="#E3A8B8"
                  strokeWidth="0.6"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.3 }}
                />
              );
            })}

          {/* Closing line — auto connects last star back to first once heart is fully traced */}
          <AnimatePresence>
            {complete && (
              <motion.line
                x1={stars[stars.length - 1].x}
                y1={stars[stars.length - 1].y}
                x2={stars[0].x}
                y2={stars[0].y}
                stroke="#E3A8B8"
                strokeWidth="0.6"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
              />
            )}
          </AnimatePresence>
        </svg>

        {stars.map((s, i) => (
          <motion.div
            key={i}
            animate={{
              scale: connected.includes(i) ? [1, 1.4, 1] : [1, 1.15, 1],
              opacity: connected.includes(i) ? 1 : [0.5, 0.9, 0.5],
            }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute rounded-full"
            style={{
              left: `${s.x}%`,
              top: `${s.y}%`,
              width: connected.includes(i) ? 8 : 6,
              height: connected.includes(i) ? 8 : 6,
              marginLeft: -4,
              marginTop: -4,
              background: connected.includes(i) ? "#E3A8B8" : "#ffffff",
              boxShadow: connected.includes(i)
                ? "0 0 12px rgba(227,168,184,0.9)"
                : "0 0 6px rgba(255,255,255,0.6)",
            }}
          />
        ))}
      </div>

      <AnimatePresence>
        {complete && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5 }}
            className="mt-10 w-full max-w-sm text-center"
          >
            <p
              style={{ fontFamily: "Cormorant Garamond" }}
              className="text-2xl text-white italic leading-relaxed mb-8"
            >
              Even the stars know the shape
              <br />
              <span className="text-[#E3A8B8]">
                my heart takes for you, {CONFIG.girlName}.
              </span>
            </p>

            <button
              onClick={onContinue}
              className="w-full rounded-full bg-gradient-to-r from-[#C98FA0] to-[#B79FBF] py-4 text-white transition-all duration-300 hover:scale-105 active:scale-95"
            >
              Continue →
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {!complete && (
        <p className="mt-8 text-white/40 text-xs tracking-wide">
          {connected.length} / {stars.length} connected
        </p>
      )}
    </div>
  );
}