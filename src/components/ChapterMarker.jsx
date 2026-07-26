import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function ChapterMarker({ number, title }) {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setShow(false), 1400);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-[95] flex flex-col items-center justify-center bg-[#F3E4D7] pointer-events-none"
        >
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="text-[#B08C6A] uppercase tracking-[6px] text-xs mb-3"
          >
            Chapter {number}
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.6 }}
            style={{ fontFamily: "Cormorant Garamond" }}
            className="text-3xl sm:text-4xl italic text-[#4A3A2E]"
          >
            {title}
          </motion.h2>
        </motion.div>
      )}
    </AnimatePresence>
  );
}