import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function SilkWipe({ active, onMid, onDone }) {
  useEffect(() => {
    if (!active) return;
    const t1 = setTimeout(() => onMid?.(), 450);
    const t2 = setTimeout(() => onDone?.(), 900);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [active, onMid, onDone]);

  return (
    <AnimatePresence>
      {active && (
        <div className="fixed inset-0 z-[200] pointer-events-none overflow-hidden">
          <motion.div
            initial={{ x: "-110%" }}
            animate={{ x: ["-110%", "0%", "110%"] }}
            transition={{ duration: 0.9, times: [0, 0.5, 1], ease: "easeInOut" }}
            style={{
              background: "linear-gradient(120deg, #F3E4D7 0%, #E3B9B0 100%)",
              transform: "skewX(-12deg)",
            }}
            className="absolute inset-y-0 -left-1/4 w-[150%]"
          />
        </div>
      )}
    </AnimatePresence>
  );
}