import { useMemo } from "react";
import { motion } from "framer-motion";
import { CONFIG } from "../data/config";

export default function GrowingTree() {
  const progress = useMemo(() => {
    const start = new Date(CONFIG.relationshipStart);
    const days = Math.floor((new Date() - start) / 86400000);
    return Math.min(1, days / 1500);
  }, []);

  const scale = 0.5 + progress * 0.6;

  return (
    <div className="flex flex-col items-center mt-2 mb-6">
      <motion.svg
        viewBox="0 0 100 100"
        width="80"
        height="80"
        animate={{ scale }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      >
        <line x1="50" y1="95" x2="50" y2="55" stroke="#8A6B4A" strokeWidth="4" strokeLinecap="round" />
        <circle cx="50" cy="40" r="26" fill="#8FA377" opacity="0.85" />
        <circle cx="32" cy="52" r="16" fill="#96A87F" opacity="0.85" />
        <circle cx="68" cy="52" r="16" fill="#96A87F" opacity="0.85" />
      </motion.svg>
      <p className="text-[10px] uppercase tracking-[3px] text-[#B08C6A] mt-2">
        growing, one day at a time
      </p>
    </div>
  );
}