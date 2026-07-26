import { motion } from "framer-motion";

export default function MusicVisualizer({ active }) {
  const bars = [0.4, 0.9, 0.6, 1, 0.5];

  return (
    <div className="flex items-end gap-[2.5px] h-4">
      {bars.map((b, i) => (
        <motion.span
          key={i}
          animate={
            active
              ? { scaleY: [b * 0.3, b, b * 0.4, b * 0.9, b * 0.3] }
              : { scaleY: 0.2 }
          }
          transition={{
            duration: 1 + i * 0.15,
            repeat: active ? Infinity : 0,
            ease: "easeInOut",
          }}
          style={{ originY: 1 }}
          className="w-[2.5px] h-4 rounded-full bg-[#B67F8F]"
        />
      ))}
    </div>
  );
}