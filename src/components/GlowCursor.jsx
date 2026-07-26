import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function GlowCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [visible, setVisible] = useState(false);
  const [ripples, setRipples] = useState([]);
  const rippleId = useRef(0);
  const [isTouch, setIsTouch] = useState(true);

  useEffect(() => {
    const touch = !window.matchMedia("(pointer: fine)").matches;
    setIsTouch(touch);

    if (!touch) {
      const onMove = (e) => {
        setPos({ x: e.clientX, y: e.clientY });
        setVisible(true);
      };
      const onLeave = () => setVisible(false);
      window.addEventListener("mousemove", onMove);
      window.addEventListener("mouseleave", onLeave);
      return () => {
        window.removeEventListener("mousemove", onMove);
        window.removeEventListener("mouseleave", onLeave);
      };
    } else {
      const onTouch = (e) => {
        const t = e.touches[0];
        if (!t) return;
        const id = rippleId.current++;
        setRipples((r) => [...r.slice(-5), { id, x: t.clientX, y: t.clientY }]);
        setTimeout(() => {
          setRipples((r) => r.filter((rp) => rp.id !== id));
        }, 700);
      };
      window.addEventListener("touchstart", onTouch);
      return () => window.removeEventListener("touchstart", onTouch);
    }
  }, []);

  if (isTouch) {
    return (
      <div className="fixed inset-0 z-[150] pointer-events-none overflow-hidden">
        <AnimatePresence>
          {ripples.map((r) => (
            <motion.span
              key={r.id}
              initial={{ opacity: 0.5, scale: 0 }}
              animate={{ opacity: 0, scale: 3 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              style={{
                left: r.x,
                top: r.y,
                width: 36,
                height: 36,
                border: "1.5px solid #B67F8F",
              }}
              className="absolute rounded-full -translate-x-1/2 -translate-y-1/2"
            />
          ))}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <motion.div
      animate={{ x: pos.x - 12, y: pos.y - 12, opacity: visible ? 1 : 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 28, mass: 0.4 }}
      className="fixed top-0 left-0 z-[150] pointer-events-none h-6 w-6 rounded-full"
      style={{
        background:
          "radial-gradient(circle, rgba(182,127,143,0.5) 0%, transparent 70%)",
        boxShadow: "0 0 16px rgba(182,127,143,0.4)",
      }}
    />
  );
}