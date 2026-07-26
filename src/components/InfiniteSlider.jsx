import { useRef, useState } from "react";
import { motion } from "framer-motion";

export default function InfiniteSlider({ onContinue }) {
  const trackRef = useRef(null);
  const [revealed, setRevealed] = useState(false);

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-6 py-10">
      <p className="text-[#B08C6A] uppercase tracking-[6px] text-xs mb-2">be honest</p>
      <p style={{ fontFamily: "Cormorant Garamond" }} className="italic text-[#4A3A2E] text-2xl mb-12 text-center">
        how much do I love you?
      </p>

      <div ref={trackRef} className="relative w-full max-w-xs h-3 rounded-full bg-[#E3CBA3] mb-6">
        <motion.div
          drag="x"
          dragConstraints={trackRef}
          dragElastic={0.15}
          onDragEnd={() => setRevealed(true)}
          whileDrag={{ scale: 1.2 }}
          animate={revealed ? { x: "calc(100% - 0px)" } : {}}
          transition={{ type: "spring", stiffness: 200, damping: 18 }}
          className="absolute top-1/2 -translate-y-1/2 h-7 w-7 rounded-full bg-gradient-to-br from-[#C98FA0] to-[#B79FBF] shadow-md cursor-grab active:cursor-grabbing"
          style={{ left: 0 }}
        />
      </div>

      <motion.p
        animate={{ opacity: revealed ? 1 : 0.3 }}
        style={{ fontFamily: "Cormorant Garamond" }}
        className="text-4xl text-[#B67F8F] mb-2"
      >
        {revealed ? "∞" : "?"}
      </motion.p>
      <p className="text-[#8A7A6D] text-xs mb-12">
        {revealed ? "told you, no matter where you drag it" : "try dragging the slider"}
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