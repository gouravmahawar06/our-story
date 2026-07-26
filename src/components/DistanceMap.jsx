import { motion } from "framer-motion";

export default function DistanceMap({ onContinue }) {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-6 py-10 overflow-hidden">
      <motion.div
        animate={{ opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[380px] w-[380px] rounded-full bg-[#C9A8D9]/20 blur-[120px] -z-10"
      />

      <p className="text-[#B08C6A] uppercase tracking-[6px] text-xs mb-2">
        the distance between us
      </p>
      <p style={{ fontFamily: "Cormorant Garamond" }} className="italic text-[#4A3A2E] text-lg mb-10">
        and why it never mattered
      </p>

      <div className="relative w-full max-w-sm h-[220px] mb-8">
        <svg viewBox="0 0 300 160" className="w-full h-full">
          <path
            d="M40 120 Q150 20 260 60"
            stroke="#C9A876"
            strokeWidth="2"
            strokeDasharray="6 6"
            fill="none"
          />
          <circle cx="40" cy="120" r="6" fill="#B67F8F" />
          <circle cx="260" cy="60" r="6" fill="#8A6FA8" />

          <motion.circle
            r="6"
            fill="#E8BF7A"
            animate={{
              cx: [40, 95, 150, 205, 260],
              cy: [120, 78.75, 55, 48.75, 60],
            }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
          />
        </svg>

        <p style={{ fontFamily: "Cormorant Garamond" }} className="absolute left-0 bottom-0 text-sm text-[#4A3A2E]">
          Bharatpur
        </p>
        <p style={{ fontFamily: "Cormorant Garamond" }} className="absolute right-0 top-4 text-sm text-[#4A3A2E]">
          Delhi
        </p>
      </div>

      <p
        style={{ fontFamily: "Cormorant Garamond" }}
        className="text-2xl text-center italic text-[#4A3A2E] max-w-sm leading-relaxed mb-10"
      >
        ~180 kilometres apart.
        <br />
        <span className="text-[#B67F8F]">Every single one, worth it.</span>
      </p>

      <button
        onClick={onContinue}
        className="w-full max-w-sm rounded-full bg-gradient-to-r from-[#C98FA0] to-[#B79FBF] py-4 text-white transition-all duration-300 hover:scale-105 active:scale-95"
      >
        Continue →
      </button>
    </div>
  );
}