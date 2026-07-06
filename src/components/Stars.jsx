import { useMemo } from "react";

function generatePetals(count) {
  const petals = [];
  for (let i = 0; i < count; i++) {
    petals.push({
      id: i,
      left: Math.random() * 100,
      size: Math.random() * 8 + 6,
      delay: Math.random() * 12,
      duration: Math.random() * 6 + 9,
      hue: i % 3,
    });
  }
  return petals;
}

const HUES = ["#D9A0A0", "#C9B896", "#B79FBF"];

export default function Stars({ count = 14 }) {
  const petals = useMemo(() => generatePetals(count), [count]);

  return (
    <div className="fixed inset-0 -z-40 overflow-hidden pointer-events-none">
      {petals.map((p) => (
        <div
          key={p.id}
          className="absolute top-0 rounded-[60%_40%_60%_40%]"
          style={{
            left: `${p.left}%`,
            width: `${p.size}px`,
            height: `${p.size * 1.3}px`,
            background: HUES[p.hue],
            opacity: 0.5,
            animation: `petalDrift ${p.duration}s ease-in ${p.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}