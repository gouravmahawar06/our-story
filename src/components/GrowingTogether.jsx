import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const AREAS = [
  {
    title: "Communication",
    prompt: "What's one thing I could do differently when we're upset with each other?",
  },
  {
    title: "Trust",
    prompt: "Is there anything I do that makes trust harder for you, even in small ways?",
  },
  {
    title: "Patience",
    prompt: "When my temper or your temper spikes — what actually helps in that moment?",
  },
  {
    title: "Quality Time",
    prompt: "What's a small thing we could do more often, even from a distance?",
  },
  {
    title: "Appreciation",
    prompt: "Do you feel appreciated enough? What would make that better?",
  },
];

export default function GrowingTogether({ onContinue }) {
  const [index, setIndex] = useState(0);
  const area = AREAS[index];
  const isLast = index === AREAS.length - 1;

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-6 py-10">
      <p className="text-[#B08C6A] uppercase tracking-[6px] text-xs mb-2">
        us, getting better
      </p>
      <p
        style={{ fontFamily: "Cormorant Garamond" }}
        className="italic text-[#4A3A2E] text-lg mb-10 text-center max-w-sm"
      >
        not a checklist for you — a conversation for us. Talk through these together, whenever you're ready.
      </p>

      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-sm rounded-[24px] bg-[#FBF4E9] border border-[#D9C7A8]/60 p-8 shadow-[0_20px_50px_rgba(90,60,50,0.18)] text-center"
        >
          <p className="text-[10px] uppercase tracking-[4px] text-[#B08C6A] mb-4">
            Area {index + 1} of {AREAS.length}
          </p>
          <h2
            style={{ fontFamily: "Cormorant Garamond" }}
            className="text-3xl italic text-[#4A3A2E] mb-6"
          >
            {area.title}
          </h2>
          <p className="text-[#5C4A3D] leading-7">{area.prompt}</p>
        </motion.div>
      </AnimatePresence>

      <div className="mt-6 flex justify-center gap-2">
        {AREAS.map((_, i) => (
          <div
            key={i}
            className={`h-[3px] rounded-full transition-all duration-500 ${
              i === index ? "w-8 bg-[#B67F8F]" : "w-4 bg-[#D9C7A8]/60"
            }`}
          />
        ))}
      </div>

      <button
        onClick={() => (isLast ? onContinue?.() : setIndex((i) => i + 1))}
        className="petal-btn mt-8 w-full max-w-sm rounded-full bg-gradient-to-r from-[#C98FA0] to-[#B79FBF] py-4 text-white hover:scale-105 active:scale-95"
      >
        {isLast ? "Continue →" : "Next →"}
      </button>
    </div>
  );
}