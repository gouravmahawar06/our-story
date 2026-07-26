import { useState } from "react";
import { motion } from "framer-motion";
import { CONFIG } from "../data/config";

const CARDS = [
  {
    city: "Bharatpur",
    note: `Wish you were here, ${CONFIG.girlName}. This is where I count the days until I see you next.`,
  },
  {
    city: "Delhi",
    note: "This is where you are. Every route on my map somehow leads back here.",
  },
];

function Postcard({ data }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <div
      onClick={() => setFlipped((f) => !f)}
      className="relative w-full max-w-xs h-40 cursor-pointer"
      style={{ perspective: 1000 }}
    >
      <motion.div
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.7 }}
        style={{ transformStyle: "preserve-3d" }}
        className="relative w-full h-full"
      >
        <div
          style={{ backfaceVisibility: "hidden" }}
          className="absolute inset-0 rounded-xl bg-[#FBF4E9] border border-[#D9C7A8]/60 flex flex-col items-center justify-center shadow-md"
        >
          <p style={{ fontFamily: "Cormorant Garamond" }} className="text-2xl italic text-[#4A3A2E]">
            {data.city}
          </p>
          <p className="text-[10px] uppercase tracking-[3px] text-[#B08C6A] mt-2">tap to read</p>
        </div>
        <div
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
          className="absolute inset-0 rounded-xl bg-[#FBF4E9] border border-[#D9C7A8]/60 flex items-center justify-center p-5 shadow-md"
        >
          <p className="text-sm text-[#5C4A3D] italic leading-relaxed text-center">{data.note}</p>
        </div>
      </motion.div>
    </div>
  );
}

export default function Postcards({ onContinue }) {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-6 py-10">
      <p className="text-[#B08C6A] uppercase tracking-[6px] text-xs mb-2">two cities, one heart</p>
      <p style={{ fontFamily: "Cormorant Garamond" }} className="italic text-[#4A3A2E] text-lg mb-10">
        postcards from us
      </p>

      <div className="space-y-6 mb-10 w-full flex flex-col items-center">
        {CARDS.map((c) => (
          <Postcard key={c.city} data={c} />
        ))}
      </div>

      <button
        onClick={onContinue}
        className="w-full max-w-sm rounded-full bg-gradient-to-r from-[#C98FA0] to-[#B79FBF] py-4 text-white transition-all duration-300 hover:scale-105 active:scale-95"
      >
        Continue →
      </button>
    </div>
  );
}