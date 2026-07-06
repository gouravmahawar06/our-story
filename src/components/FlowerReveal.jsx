import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

function Stem({ x, delay, height, sway, curve }) {
  return (
    <motion.svg
      viewBox="0 0 40 160"
      width="40"
      height={height}
      style={{ position: "absolute", left: x, bottom: 0, overflow: "visible" }}
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        rotate: [0, sway, -sway, 0],
      }}
      transition={{
        opacity: { delay, duration: 0.6 },
        rotate: {
          delay: delay + 0.8,
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        },
      }}
    >
      {/* Stem grows upward */}
      <motion.path
        d={`M20 160 Q ${20 + curve} 90 20 20`}
        stroke="#8A9B77"
        strokeWidth="2.2"
        fill="none"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay, duration: 1.1, ease: "easeOut" }}
      />

      {/* Leaves */}
      <motion.ellipse
        cx={20 + curve * 0.4}
        cy="110"
        rx="10"
        ry="5"
        fill="#8FA377"
        transform={`rotate(-25 ${20 + curve * 0.4} 110)`}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.9 }}
        transition={{ delay: delay + 0.5, duration: 0.5 }}
      />
      <motion.ellipse
        cx={20 - curve * 0.3}
        cy="70"
        rx="9"
        ry="4.5"
        fill="#94A87C"
        transform={`rotate(20 ${20 - curve * 0.3} 70)`}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.9 }}
        transition={{ delay: delay + 0.7, duration: 0.5 }}
      />

      {/* Bell flower cluster */}
      <motion.g
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: delay + 0.9, duration: 0.6, type: "spring" }}
      >
        {[0, 1, 2].map((i) => (
          <ellipse
            key={i}
            cx={20 + (i - 1) * 6}
            cy={22 - i * 8}
            rx="6"
            ry="9"
            fill={i === 1 ? "#C98FA0" : "#D9A6B5"}
            opacity="0.9"
          />
        ))}
      </motion.g>
    </motion.svg>
  );
}

export default function FlowerReveal({ onComplete }) {
  const [stage, setStage] = useState("growing");

  const stems = [
    { x: "8%", delay: 0.1, height: 200, sway: 3, curve: 14 },
    { x: "22%", delay: 0.5, height: 260, sway: 2, curve: -10 },
    { x: "38%", delay: 0.2, height: 320, sway: 2.5, curve: 8 },
    { x: "55%", delay: 0.6, height: 280, sway: 3, curve: -12 },
    { x: "70%", delay: 0.3, height: 240, sway: 2, curve: 10 },
    { x: "84%", delay: 0.7, height: 200, sway: 2.5, curve: -8 },
  ];

  useEffect(() => {
    const t1 = setTimeout(() => setStage("message"), 2600);
    const t2 = setTimeout(() => setStage("fadeOut"), 4000);
    const t3 = setTimeout(() => onComplete?.(), 4800);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {stage !== "fadeOut" && (
        <motion.div
          key="flower-reveal"
          exit={{ opacity: 0, filter: "blur(14px)" }}
          transition={{ duration: 0.8 }}
          className="relative min-h-screen overflow-hidden"
        >
          <div className="absolute inset-0">
            {stems.map((s, i) => (
              <Stem key={i} {...s} />
            ))}
          </div>

          <AnimatePresence>
            {stage === "message" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                className="relative z-10 flex min-h-screen items-center justify-center px-6"
              >
                <p
                  style={{ fontFamily: "Cormorant Garamond" }}
                  className="text-4xl italic text-[#5C4A3D] text-center"
                >
                  this is for you
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}