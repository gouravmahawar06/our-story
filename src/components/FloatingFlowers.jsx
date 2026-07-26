import { useMemo } from "react";
import { motion } from "framer-motion";

function FlowerSVG({ hue }) {
  return (
    <svg viewBox="0 0 40 40" width="100%" height="100%">
      <g opacity="0.55">
        {[0, 72, 144, 216, 288].map((angle) => (
          <ellipse
            key={angle}
            cx="20"
            cy="12"
            rx="6"
            ry="9"
            fill={hue}
            transform={`rotate(${angle} 20 20)`}
          />
        ))}
        <circle cx="20" cy="20" r="4" fill="#F2D9A8" />
      </g>
    </svg>
  );
}

function generateFlowers(count) {
  const HUES = ["#D9A0A0", "#C9B896", "#B79FBF", "#E3A8B8"];
  const items = [];
  for (let i = 0; i < count; i++) {
    items.push({
      id: i,
      left: Math.random() * 100,
      size: Math.random() * 22 + 18,
      delay: Math.random() * 14,
      duration: Math.random() * 8 + 16,
      hue: HUES[i % HUES.length],
      rotate: Math.random() * 360,
    });
  }
  return items;
}

export default function FloatingFlowers({ count = 6 }) {
  const flowers = useMemo(() => generateFlowers(count), [count]);

  return (
    <div className="fixed inset-0 -z-40 overflow-hidden pointer-events-none">
      {flowers.map((f) => (
        <motion.div
          key={f.id}
          initial={{ y: "110vh", opacity: 0, rotate: f.rotate }}
          animate={{
            y: "-15vh",
            opacity: [0, 0.55, 0.55, 0],
            rotate: f.rotate + 180,
          }}
          transition={{
            duration: f.duration,
            delay: f.delay,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            left: `${f.left}%`,
            width: f.size,
            height: f.size,
            position: "absolute",
          }}
        >
          <FlowerSVG hue={f.hue} />
        </motion.div>
      ))}
    </div>
  );
}