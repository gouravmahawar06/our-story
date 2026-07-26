import { motion } from "framer-motion";
import { CONFIG } from "../data/config";

export default function VinylMoment({ onContinue }) {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-6 py-10">
      <p className="text-[#B08C6A] uppercase tracking-[6px] text-xs mb-2">our song</p>
      <p style={{ fontFamily: "Cormorant Garamond" }} className="italic text-[#4A3A2E] text-lg mb-10">
        playing, just for you
      </p>

      <div className="relative w-52 h-52 mb-10">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
          className="w-full h-full rounded-full bg-[#2a2016] shadow-[0_20px_50px_rgba(90,60,50,0.35)] flex items-center justify-center"
          style={{
            backgroundImage:
              "repeating-radial-gradient(circle, #2a2016 0px, #2a2016 2px, #1c1710 3px, #1c1710 4px)",
          }}
        >
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#C98FA0] to-[#B79FBF] flex items-center justify-center">
            <div className="w-3 h-3 rounded-full bg-[#FBF4E9]" />
          </div>
        </motion.div>

        <motion.div
          initial={{ rotate: -25 }}
          animate={{ rotate: -8 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="absolute -right-2 -top-4 w-2 h-24 bg-[#8A6B4A] rounded-full origin-top-right"
        />
      </div>

      <p className="text-[#5C4A3D] text-sm italic mb-10 text-center">
        some songs just remind me of you, {CONFIG.girlName}.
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