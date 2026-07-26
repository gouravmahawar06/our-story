import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { CONFIG } from "../data/config";

function nextAnniversary(start) {
  const now = new Date();
  const target = new Date(now.getFullYear(), start.getMonth(), start.getDate());
  if (target < now) target.setFullYear(target.getFullYear() + 1);
  return target;
}

function getCountdown(target) {
  const diff = target - new Date();
  const days = Math.max(0, Math.floor(diff / 86400000));
  return days;
}

export default function TimeCapsule({ onContinue }) {
  const start = useMemo(() => new Date(CONFIG.relationshipStart), []);
  const target = useMemo(() => nextAnniversary(start), [start]);
  const [days, setDays] = useState(() => getCountdown(target));

  useEffect(() => {
    const id = setInterval(() => setDays(getCountdown(target)), 60000);
    return () => clearInterval(id);
  }, [target]);

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-6 py-10 text-center">
      <p className="text-[#B08C6A] uppercase tracking-[6px] text-xs mb-2">a sealed message</p>

      <motion.div
        animate={{ scale: [1, 1.04, 1] }}
        transition={{ duration: 2.5, repeat: Infinity }}
        className="relative w-28 h-28 rounded-2xl bg-gradient-to-br from-[#A98FBF] to-[#6E5A8A] shadow-[0_20px_50px_rgba(90,60,50,0.3)] flex items-center justify-center my-8 text-4xl"
      >
        🔒
      </motion.div>

      <p style={{ fontFamily: "Cormorant Garamond" }} className="italic text-[#4A3A2E] text-2xl mb-2">
        This one isn't for today.
      </p>
      <p className="text-[#5C4A3D] text-sm mb-8 max-w-xs">
        There's another letter, but it only opens on our next anniversary.
        Come back then, {CONFIG.girlName}.
      </p>

      <p className="text-[#B67F8F] text-sm mb-12">{days} days until it unlocks</p>

      <button
        onClick={onContinue}
        className="w-full max-w-sm rounded-full bg-gradient-to-r from-[#C98FA0] to-[#B79FBF] py-4 text-white transition-all duration-300 hover:scale-105 active:scale-95"
      >
        Continue →
      </button>
    </div>
  );
}