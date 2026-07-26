import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CONFIG } from "../data/config";
import TiltPhoto from "./TiltPhoto";
import LazyImage from "./LazyImage";

const TITLES = [
  "The Beginning",
  "Worth Every Mile",
  "A Place Called Home",
  "The Days I Never Wanted To End",
  "Always You",
];

const SUBTITLES = [
  "Our first real meeting.",
  "Another goodbye. Another countdown.",
  "Some people become a place.",
  "Time wasn't enough.",
  "And I'd still choose you.",
];

const THEMES = [
  { colors: ["#8a5a1f", "#c98a2e", "#e8bf7a"], glow: "rgba(232,191,122,0.3)", icon: "spark" },
  { colors: ["#3f5d54", "#6b9080", "#a4c3b2"], glow: "rgba(164,195,178,0.3)", icon: "path" },
  { colors: ["#7c4a3d", "#b5651d", "#e0a878"], glow: "rgba(224,168,120,0.3)", icon: "house" },
  { colors: ["#6b3f4d", "#b5657a", "#e3a8b8"], glow: "rgba(227,168,184,0.3)", icon: "hourglass" },
  { colors: ["#5b4a73", "#8a6fa8", "#c9a8d9"], glow: "rgba(201,168,217,0.35)", icon: "infinity" },
];

function drawIcon(ctx, type, cx, cy) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.fillStyle = "rgba(255,255,255,0.4)";
  ctx.strokeStyle = "rgba(255,255,255,0.4)";
  ctx.lineWidth = 2;

  if (type === "spark") {
    ctx.beginPath();
    ctx.moveTo(0, -18); ctx.lineTo(4, -4); ctx.lineTo(18, 0);
    ctx.lineTo(4, 4); ctx.lineTo(0, 18); ctx.lineTo(-4, 4);
    ctx.lineTo(-18, 0); ctx.lineTo(-4, -4); ctx.closePath();
    ctx.fill();
  } else if (type === "path") {
    ctx.beginPath();
    ctx.setLineDash([4, 6]);
    ctx.moveTo(-20, 10);
    ctx.quadraticCurveTo(0, -20, 20, -10);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.save();
    ctx.translate(20, -10);
    ctx.rotate(-0.6);
    ctx.beginPath();
    ctx.moveTo(0, -6); ctx.lineTo(8, 4); ctx.lineTo(0, 1); ctx.lineTo(-8, 4);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  } else if (type === "house") {
    ctx.beginPath();
    ctx.moveTo(-16, 4); ctx.lineTo(0, -16); ctx.lineTo(16, 4);
    ctx.stroke();
    ctx.strokeRect(-11, 4, 22, 16);
    ctx.strokeRect(-3, 10, 6, 10);
  } else if (type === "hourglass") {
    ctx.beginPath();
    ctx.moveTo(-12, -16); ctx.lineTo(12, -16); ctx.lineTo(0, 0); ctx.closePath();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-12, 16); ctx.lineTo(12, 16); ctx.lineTo(0, 0); ctx.closePath();
    ctx.stroke();
  } else if (type === "infinity") {
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-10, -14, -26, -14, -26, 0);
    ctx.bezierCurveTo(-26, 14, -10, 14, 0, 0);
    ctx.bezierCurveTo(10, -14, 26, -14, 26, 0);
    ctx.bezierCurveTo(26, 14, 10, 14, 0, 0);
    ctx.stroke();
  }

  ctx.restore();
}

function FloralSprig({ color }) {
  return (
    <svg viewBox="0 0 60 40" className="h-6 w-10 mb-2">
      <path d="M30 38 C 29 26, 31 18, 30 6" stroke="#8FA377" strokeWidth="1.6" fill="none" />
      <ellipse cx="38" cy="18" rx="7" ry="3.2" fill="#8FA377" opacity="0.8" transform="rotate(-25 38 18)" />
      <ellipse cx="22" cy="24" rx="6" ry="2.8" fill="#94A87C" opacity="0.8" transform="rotate(20 22 24)" />
      <ellipse cx="30" cy="6" rx="4" ry="6" fill={color} opacity="0.85" />
      <ellipse cx="24" cy="10" rx="3.4" ry="5" fill={color} opacity="0.7" transform="rotate(-18 24 10)" />
      <ellipse cx="36" cy="10" rx="3.4" ry="5" fill={color} opacity="0.7" transform="rotate(18 36 10)" />
    </svg>
  );
}

function ScratchLayer({ theme, onRevealed }) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const isScratching = useRef(false);
  const revealedRef = useRef(false);
  const lastPos = useRef(null);
  const moveCount = useRef(0);
  const [faded, setFaded] = useState(false);
  const [sparkles, setSparkles] = useState([]);
  const sparkleId = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const rect = container.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;

    const ctx = canvas.getContext("2d");
    const w = rect.width;
    const h = rect.height;

    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, theme.colors[0]);
    grad.addColorStop(0.5, theme.colors[1]);
    grad.addColorStop(1, theme.colors[2]);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.save();
    ctx.globalAlpha = 0.12;
    for (let i = -h; i < w + h; i += 26) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + h, h);
      ctx.lineTo(i + h + 10, h);
      ctx.lineTo(i + 10, 0);
      ctx.closePath();
      ctx.fillStyle = "#ffffff";
      ctx.fill();
    }
    ctx.restore();

    for (let i = 0; i < 600; i++) {
      ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.05})`;
      ctx.fillRect(Math.random() * w, Math.random() * h, 2, 2);
    }

    drawIcon(ctx, theme.icon, w / 2, h / 2 - 24);

    ctx.fillStyle = "rgba(255,255,255,0.85)";
    ctx.font = "500 12px Inter, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("S C R A T C H   T O   R E V E A L", w / 2, h / 2 + 24);

    ctx.globalCompositeOperation = "destination-out";
  }, [theme]);

  const getPos = (e, canvas) => {
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return { x: clientX - rect.left, y: clientY - rect.top };
  };

  const spawnSparkle = (x, y) => {
    const id = sparkleId.current++;
    setSparkles((s) => [...s.slice(-12), { id, x, y }]);
    setTimeout(() => {
      setSparkles((s) => s.filter((sp) => sp.id !== id));
    }, 500);
  };

  const stampLine = (from, to) => {
    const ctx = canvasRef.current.getContext("2d");
    const dist = Math.hypot(to.x - from.x, to.y - from.y);
    const steps = Math.max(1, Math.floor(dist / 6));
    for (let i = 0; i <= steps; i++) {
      const x = from.x + ((to.x - from.x) * i) / steps;
      const y = from.y + ((to.y - from.y) * i) / steps;
      ctx.beginPath();
      ctx.arc(x, y, 30, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  const checkProgress = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const { width, height } = canvas;
    const data = ctx.getImageData(0, 0, width, height).data;

    let cleared = 0;
    let total = 0;
    for (let i = 3; i < data.length; i += 40) {
      total++;
      if (data[i] === 0) cleared++;
    }
    const pct = cleared / total;

    if (pct > 0.55 && !revealedRef.current) {
      revealedRef.current = true;
      setFaded(true);
      setTimeout(() => onRevealed?.(), 550);
    }
  };

  const handleMove = (e) => {
    if (!isScratching.current) return;
    e.preventDefault();
    const pos = getPos(e, canvasRef.current);
    if (lastPos.current) stampLine(lastPos.current, pos);
    lastPos.current = pos;

    moveCount.current += 1;
    if (moveCount.current % 2 === 0) spawnSparkle(pos.x, pos.y);
    if (moveCount.current % 3 === 0) checkProgress();
  };

  const start = (e) => {
    isScratching.current = true;
    const pos = getPos(e, canvasRef.current);
    lastPos.current = pos;
    stampLine(pos, pos);
    checkProgress();
  };

  const end = () => {
    isScratching.current = false;
    lastPos.current = null;
  };

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 rounded-[20px] overflow-hidden z-10"
    >
      <canvas
        ref={canvasRef}
        onMouseDown={start}
        onMouseMove={handleMove}
        onMouseUp={end}
        onMouseLeave={end}
        onTouchStart={start}
        onTouchMove={handleMove}
        onTouchEnd={end}
        className="absolute inset-0 h-full w-full touch-none cursor-pointer transition-opacity duration-500"
        style={{ opacity: faded ? 0 : 1 }}
      />

      {!faded && <div className="scratch-shimmer" />}

      <AnimatePresence>
        {sparkles.map((sp) => (
          <motion.span
            key={sp.id}
            initial={{ opacity: 1, scale: 0.4 }}
            animate={{ opacity: 0, scale: 1.4, y: -10 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            style={{ left: sp.x, top: sp.y, background: theme.colors[2] }}
            className="pointer-events-none absolute h-1.5 w-1.5 rounded-full -translate-x-1/2 -translate-y-1/2 z-20"
          />
        ))}
      </AnimatePresence>
    </div>
  );
}

export default function Gallery({ onFinish }) {
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    setRevealed(false);
    setFlipped(false);
  }, [index]);

  const memory = CONFIG.memories[index];
  const theme = THEMES[index];
  const isLast = index === CONFIG.memories.length - 1;

  const next = () => {
    if (isLast) {
      onFinish?.();
      return;
    }
    setIndex((i) => i + 1);
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-6 py-10 overflow-hidden">

      <motion.div
        animate={{ opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 4, repeat: Infinity }}
        style={{ backgroundColor: theme.glow }}
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[420px] w-[420px] rounded-full blur-[120px] -z-10 transition-colors duration-700"
      />

      <p className="mb-6 text-center text-[#B08C6A] tracking-[6px] uppercase text-[11px]">
        Exhibit {String(index + 1).padStart(2, "0")} / {String(CONFIG.memories.length).padStart(2, "0")}
      </p>

      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -60 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md"
        >

          <motion.div
            animate={{ rotateY: flipped ? 180 : 0 }}
            transition={{ duration: 0.8 }}
            style={{ transformStyle: "preserve-3d" }}
            className="relative h-[68vh] max-h-[560px] min-h-[420px]"
          >

            {/* FRONT — framed photograph */}
            <div
              style={{ backfaceVisibility: "hidden" }}
              className="absolute inset-0 rounded-[24px] bg-[#FBF4E9] border border-[#D9C7A8]/60 overflow-hidden shadow-[0_20px_50px_rgba(90,60,50,0.18)]"
            >
              <TiltPhoto className="absolute inset-3 rounded-[16px] overflow-hidden border border-[#C9A876]/50">
                <motion.div
                  animate={
                    revealed
                      ? { y: -4, boxShadow: "0 20px 40px rgba(90,60,50,.25)" }
                      : { y: 0, boxShadow: "0 0 0 rgba(0,0,0,0)" }
                  }
                  transition={{ duration: 0.7 }}
                  className="h-full w-full overflow-hidden"
                  onClick={() => revealed && setFlipped(true)}
                >
                  <LazyImage src={memory.image} className="h-full w-full cursor-pointer" />
                </motion.div>
              </TiltPhoto>

              {!revealed && (
                <ScratchLayer theme={theme} onRevealed={() => setRevealed(true)} />
              )}

              <AnimatePresence>
                {revealed && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="absolute bottom-6 left-0 w-full text-center text-[#4A3A2E]/70 uppercase tracking-[5px] text-xs"
                  >
                    Touch the photograph
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            {/* BACK — letter-style card */}
            <div
              style={{
                backfaceVisibility: "hidden",
                transform: "rotateY(180deg)",
              }}
              className="no-scrollbar absolute inset-0 rounded-[24px] bg-[#FBF4E9] border border-[#D9C7A8]/60 p-8 flex flex-col overflow-y-auto shadow-[0_20px_50px_rgba(90,60,50,0.18)]"
            >
              <div className="mb-6 shrink-0">
                <FloralSprig color={theme.colors[1]} />
                <p className="uppercase tracking-[8px] text-xs text-[#B08C6A] mb-3">
                  {SUBTITLES[index]}
                </p>
                <h2
                  style={{ fontFamily: "Cormorant Garamond" }}
                  className="text-4xl sm:text-5xl text-[#4A3A2E] leading-tight"
                >
                  {TITLES[index]}
                </h2>
              </div>

              <p className="leading-8 text-[#5C4A3D] whitespace-pre-line text-[15px] pb-4">
                {memory.message}
              </p>
            </div>

          </motion.div>

          <div className="mt-8 flex justify-center gap-2">
            {CONFIG.memories.map((_, i) => (
              <div
                key={i}
                className={`h-[3px] rounded-full transition-all duration-500 ${
                  i === index ? "w-8 bg-[#B67F8F]" : "w-4 bg-[#D9C7A8]/60"
                }`}
              />
            ))}
          </div>

          {flipped && (
            <motion.button
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              onClick={next}
              className="petal-btn mt-8 w-full rounded-full bg-gradient-to-r from-[#C98FA0] to-[#B79FBF] py-4 text-white hover:scale-105 active:scale-95"
            >
              Continue →
            </motion.button>
          )}

        </motion.div>
      </AnimatePresence>

    </div>
  );
}