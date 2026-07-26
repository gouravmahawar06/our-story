import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const HUES = ["#D9A0A0", "#C9B896", "#B79FBF"];

export default function ShakeSnowGlobe() {
  const [active, setActive] = useState(false);
  const [needsPermission, setNeedsPermission] = useState(false);
  const lastRef = useRef({ x: 0, y: 0, z: 0 });
  const lastTimeRef = useRef(0);

  const particles = useMemo(() => {
    return Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: Math.random() * 7 + 5,
      delay: Math.random() * 0.6,
      duration: Math.random() * 1.5 + 1.8,
      hue: i % 3,
    }));
  }, [active]);

  useEffect(() => {
    const onMotion = (e) => {
      const acc = e.accelerationIncludingGravity;
      if (!acc) return;
      const now = Date.now();
      if (now - lastTimeRef.current < 700) return;

      const delta =
        Math.abs((acc.x || 0) - lastRef.current.x) +
        Math.abs((acc.y || 0) - lastRef.current.y) +
        Math.abs((acc.z || 0) - lastRef.current.z);

      if (delta > 28) {
        lastTimeRef.current = now;
        setActive(true);
        setTimeout(() => setActive(false), 2200);
      }

      lastRef.current = { x: acc.x || 0, y: acc.y || 0, z: acc.z || 0 };
    };

    if (
      typeof DeviceMotionEvent !== "undefined" &&
      typeof DeviceMotionEvent.requestPermission === "function"
    ) {
      setNeedsPermission(true);
    } else {
      window.addEventListener("devicemotion", onMotion);
    }

    return () => window.removeEventListener("devicemotion", onMotion);
  }, []);

  const enableShake = async () => {
    try {
      const res = await DeviceMotionEvent.requestPermission();
      if (res === "granted") {
        setNeedsPermission(false);
      }
    } catch (e) {}
  };

  return (
    <>
      {needsPermission && (
        <button
          onClick={enableShake}
          className="fixed bottom-6 left-6 z-50 rounded-full bg-white/50 backdrop-blur-xl border border-[#c9ab8f]/30 px-4 py-2 text-[10px] text-[#6b5544] tracking-wide shadow-sm"
        >
          enable shake ✨
        </button>
      )}

      <AnimatePresence>
        {active && (
          <div className="fixed inset-0 z-[90] pointer-events-none overflow-hidden">
            {particles.map((p) => (
              <motion.div
                key={p.id}
                initial={{ y: -20, x: `${p.left}vw`, opacity: 0, rotate: 0 }}
                animate={{ y: "110vh", opacity: [0, 0.8, 0.8, 0], rotate: 360 }}
                transition={{ duration: p.duration, delay: p.delay, ease: "easeIn" }}
                style={{
                  position: "absolute",
                  width: p.size,
                  height: p.size * 1.3,
                  background: HUES[p.hue],
                }}
                className="rounded-[60%_40%_60%_40%]"
              />
            ))}
          </div>
        )}
      </AnimatePresence>
    </>
  );
}