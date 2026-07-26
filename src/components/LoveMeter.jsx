import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CONFIG } from "../data/config";

export default function LoveMeter({ onContinue }) {
  const [charge, setCharge] = useState(0);

  useEffect(() => {
    const id = setTimeout(() => setCharge(100), 300);
    return () => clearTimeout(id);
  }, []);

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-6 py-10 text-center">
      <p className="text-[#B08C6A] uppercase tracking-[6px] text-xs mb-2">status update</p>
      <p style={{ fontFamily: "Cormorant Garamond" }} className="italic text-[#4A3A2E] text-lg mb-10">
        my love for {CONFIG.girlName}
      </p>

      <div className="w-full max-w-xs h-8 rounded-full bg-[#E3CBA3] overflow-hidden border border-[#C9A876]/50 mb-4">
        <motion.div
          initial={{ width: "0%" }}
          animate={{ width: `${charge}%` }}
          transition={{ duration: 2.2, ease: "easeOut" }}
          className="h-full bg-gradient-to-r from-[#C98FA0] to-[#B79FBF]"
        />
      </div>

      <motion.p
        animate={{ opacity: [1, 0.5, 1] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        style={{ fontFamily: "Cormorant Garamond" }}
        className="text-3xl text-[#4A3A2E] mb-2"
      >
        100%
      </motion.p>
      <p className="text-[#8A7A6D] text-xs mb-12">charging... forever, actually</p>

      <button
        onClick={onContinue}
        className="w-full max-w-sm rounded-full bg-gradient-to-r from-[#C98FA0] to-[#B79FBF] py-4 text-white transition-all duration-300 hover:scale-105 active:scale-95"
      >
        Continue →
      </button>
    </div>
  );
}