import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const SECRET = "You are still the best decision I never planned.";

export default function InvisibleInk({ onContinue }) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const isRubbing = useRef(false);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    const rect = container.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;

    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#E3CBA3";
    ctx.fillRect(0, 0, rect.width, rect.height);
    for (let i = 0; i < 300; i++) {
      ctx.fillStyle = `rgba(139,107,74,${Math.random() * 0.08})`;
      ctx.fillRect(Math.random() * rect.width, Math.random() * rect.height, 2, 2);
    }
    ctx.fillStyle = "rgba(139,107,74,0.7)";
    ctx.font = "500 12px Inter, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("R U B   G E N T L Y   T O   R E V E A L", rect.width / 2, rect.height / 2);

    ctx.globalCompositeOperation = "destination-out";
  }, []);

  const getPos = (e, canvas) => {
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return { x: clientX - rect.left, y: clientY - rect.top };
  };

  const rub = (x, y) => {
    const ctx = canvasRef.current.getContext("2d");
    ctx.beginPath();
    ctx.arc(x, y, 26, 0, Math.PI * 2);
    ctx.fill();
    checkProgress();
  };

  const checkProgress = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let cleared = 0;
    let total = 0;
    for (let i = 3; i < data.length; i += 60) {
      total++;
      if (data[i] === 0) cleared++;
    }
    if (cleared / total > 0.5) setRevealed(true);
  };

  const start = (e) => {
    isRubbing.current = true;
    const pos = getPos(e, canvasRef.current);
    rub(pos.x, pos.y);
  };
  const move = (e) => {
    if (!isRubbing.current) return;
    e.preventDefault();
    const pos = getPos(e, canvasRef.current);
    rub(pos.x, pos.y);
  };
  const end = () => (isRubbing.current = false);

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-6 py-10">
      <p className="text-[#B08C6A] uppercase tracking-[6px] text-xs mb-2">a secret note</p>
      <p style={{ fontFamily: "Cormorant Garamond" }} className="italic text-[#4A3A2E] text-lg mb-8">
        rub the parchment
      </p>

      <div
        ref={containerRef}
        className="relative w-full max-w-sm h-40 rounded-xl overflow-hidden border border-[#C9A876]/50 shadow-md mb-10"
      >
        <div className="absolute inset-0 flex items-center justify-center px-6">
          <p
            style={{ fontFamily: "Cormorant Garamond" }}
            className="text-center text-xl italic text-[#4A3A2E] leading-relaxed"
          >
            {SECRET}
          </p>
        </div>
        <canvas
          ref={canvasRef}
          onMouseDown={start}
          onMouseMove={move}
          onMouseUp={end}
          onMouseLeave={end}
          onTouchStart={start}
          onTouchMove={move}
          onTouchEnd={end}
          className="absolute inset-0 w-full h-full touch-none cursor-pointer"
        />
      </div>

      <motion.button
        animate={{ opacity: revealed ? 1 : 0.4 }}
        disabled={!revealed}
        onClick={onContinue}
        className="w-full max-w-sm rounded-full bg-gradient-to-r from-[#C98FA0] to-[#B79FBF] py-4 text-white transition-all duration-300 hover:scale-105 active:scale-95 disabled:cursor-not-allowed"
      >
        {revealed ? "Continue →" : "keep rubbing..."}
      </motion.button>
    </div>
  );
}