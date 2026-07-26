import { useState } from "react";
import { motion } from "framer-motion";
import { playChime } from "./soundfx";

const FACES = ["Movie Night 🎬", "Home Cooked Date 🍝"];

export default function CoinFlip({ onContinue }) {
  const [flipping, setFlipping] = useState(false);
  const [result, setResult] = useState(null);
  const [rotations, setRotations] = useState(0);

  const flip = () => {
    if (flipping) return;
    setFlipping(true);
    setResult(null);
    const landHeads = Math.random() > 0.5;
    const spins = 6 + Math.floor(Math.random() * 3);
    const target = spins * 180 + (landHeads ? 0 : 180);
    setRotations((r) => r + target);
    setTimeout(() => {
      setFlipping(false);
      setResult(landHeads ? FACES[0] : FACES[1]);
      playChime();
    }, 1400);
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-6 py-10">
      <p className="text-[#B08C6A] uppercase tracking-[6px] text-xs mb-2">can't decide?</p>
      <p style={{ fontFamily: "Cormorant Garamond" }} className="italic text-[#4A3A2E] text-lg mb-10">
        let the coin decide our next date
      </p>

      <div style={{ perspective: 600 }} className="mb-8">
        <motion.div
          animate={{ rotateY: rotations }}
          transition={{ duration: 1.4, ease: "easeOut" }}
          onClick={flip}
          className="w-28 h-28 rounded-full bg-gradient-to-br from-[#E8BF7A] to-[#C9A876] shadow-[0_10px_30px_rgba(90,60,50,0.35)] flex items-center justify-center cursor-pointer text-2xl"
        >
          💫
        </motion.div>
      </div>

      <p className="text-[#5C4A3D] text-sm mb-10 h-6">
        {flipping ? "flipping..." : result ? result : "tap the coin"}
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