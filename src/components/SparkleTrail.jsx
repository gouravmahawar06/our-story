import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const HUES = ["#D9A0A0", "#C9B896", "#B79FBF"];

export default function SparkleTrail() {
  const [sparkles, setSparkles] = useState([]);
  const id = useRef(0);
  const lastSpawn = useRef(0);

  useEffect(() => {
    const spawn = (x, y) => {
      const now = Date.now();
      if (now - lastSpawn.current < 90) return;
      lastSpawn.current = now;

      const sid = id.current++;
      setSparkles((s) => [...s.slice(-20), { id: sid, x, y, hue: sid % 3 }]);
      setTimeout(() => {
        setSparkles((s) => s.filter((sp) => sp.id !== sid));
      }, 700);
    };

    const onMove = (e) => spawn(e.clientX, e.clientY);
    const onTouch = (e) => {
      const t = e.touches[0];
      if (t) spawn(t.clientX, t.clientY);
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("touchmove", onTouch);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("touchmove", onTouch);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-[80] pointer-events-none overflow-hidden">
      <AnimatePresence>
        {sparkles.map((sp) => (
          <motion.span
            key={sp.id}
            initial={{ opacity: 0.9, scale: 0.4, x: sp.x, y: sp.y }}
            animate={{ opacity: 0, scale: 1.2, y: sp.y - 24 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            style={{ background: HUES[sp.hue], width: 6, height: 8 }}
            className="absolute rounded-[60%_40%_60%_40%] -translate-x-1/2 -translate-y-1/2"
          />
        ))}
      </AnimatePresence>
    </div>
  );
}