import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CONFIG } from "../data/config";

export default function GalleryEntrance({ onComplete }) {
  const [opening, setOpening] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setOpening(true), 2200);
    const t2 = setTimeout(() => onComplete?.(), 3400);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden">

      <motion.div
        animate={{ x: opening ? "-100%" : 0 }}
        transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
        className="absolute left-0 top-0 h-full w-1/2"
        style={{
          background: "linear-gradient(160deg, #F3E4D7 0%, #E3C4BB 100%)",
          borderRight: "1px solid rgba(201,168,118,0.25)",
        }}
      />

      <motion.div
        animate={{ x: opening ? "100%" : 0 }}
        transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
        className="absolute right-0 top-0 h-full w-1/2"
        style={{
          background: "linear-gradient(200deg, #F3E4D7 0%, #E3C4BB 100%)",
          borderLeft: "1px solid rgba(201,168,118,0.25)",
        }}
      />

      <motion.div
        animate={{ opacity: opening ? 1 : 0, scaleY: opening ? 1 : 0.3 }}
        transition={{ duration: 1 }}
        className="absolute h-full w-[2px] bg-gradient-to-b from-transparent via-[#C9A876]/70 to-transparent blur-[2px]"
      />

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: opening ? 0 : 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 max-w-sm text-center px-6"
      >
        <p className="text-[#B08C6A] uppercase tracking-[6px] text-xs mb-5">
          Private exhibition
        </p>
        <h1
          style={{ fontFamily: "Cormorant Garamond" }}
          className="text-4xl text-[#4A3A2E] leading-tight"
        >
          Only one person is
          <br />
          allowed in here —
          <br />
          <span className="text-[#B67F8F] italic">you, {CONFIG.girlName}.</span>
        </h1>
      </motion.div>

    </div>
  );
}