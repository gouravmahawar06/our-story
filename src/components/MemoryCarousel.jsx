import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { CONFIG } from "../data/config";

export default function MemoryCarousel({ onContinue }) {
  const [rotation, setRotation] = useState(0);
  const dragStart = useRef(0);
  const rotStart = useRef(0);
  const isDragging = useRef(false);

  const photos = CONFIG.memories;
  const count = photos.length;
  const angleStep = 360 / count;
  const radius = 220;

  const handleStart = (clientX) => {
    isDragging.current = true;
    dragStart.current = clientX;
    rotStart.current = rotation;
  };

  const handleMove = (clientX) => {
    if (!isDragging.current) return;
    const delta = clientX - dragStart.current;
    setRotation(rotStart.current + delta * 0.4);
  };

  const handleEnd = () => {
    isDragging.current = false;
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-6 py-10 overflow-hidden">

      <motion.div
        animate={{ opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[420px] w-[420px] rounded-full bg-[#C9A8D9]/25 blur-[130px] -z-10"
      />

      <p className="text-[#B08C6A] uppercase tracking-[6px] text-xs mb-2">
        every angle, a memory
      </p>
      <p
        style={{ fontFamily: "Cormorant Garamond" }}
        className="italic text-[#4A3A2E] text-lg mb-10"
      >
        drag to look around
      </p>

      <div
        className="relative w-full flex items-center justify-center select-none"
        style={{ height: 280, perspective: 1000 }}
        onMouseDown={(e) => handleStart(e.clientX)}
        onMouseMove={(e) => handleMove(e.clientX)}
        onMouseUp={handleEnd}
        onMouseLeave={handleEnd}
        onTouchStart={(e) => handleStart(e.touches[0].clientX)}
        onTouchMove={(e) => handleMove(e.touches[0].clientX)}
        onTouchEnd={handleEnd}
      >
        <div
          className="relative w-full h-full"
          style={{
            transformStyle: "preserve-3d",
            transform: `rotateY(${rotation}deg)`,
            transition: isDragging.current ? "none" : "transform 0.6s cubic-bezier(0.22,1,0.36,1)",
          }}
        >
          {photos.map((m, i) => {
            const angle = angleStep * i;
            return (
              <div
                key={i}
                className="absolute top-1/2 left-1/2 w-32 h-44 -mt-22 -ml-16 rounded-xl overflow-hidden border-2 border-[#F1E2C4] shadow-[0_20px_40px_rgba(90,60,50,0.4)]"
                style={{
                  transform: `rotateY(${angle}deg) translateZ(${radius}px)`,
                  backfaceVisibility: "hidden",
                }}
              >
                <img
                  src={m.image}
                  className="w-full h-full object-cover pointer-events-none"
                  draggable={false}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              </div>
            );
          })}
        </div>
      </div>

      <motion.button
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        onClick={onContinue}
        className="mt-14 w-full max-w-sm rounded-full bg-gradient-to-r from-[#C98FA0] to-[#B79FBF] py-4 text-white transition-all duration-300 hover:scale-105 active:scale-95"
      >
        Continue →
      </motion.button>
    </div>
  );
}