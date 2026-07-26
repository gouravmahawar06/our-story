import { motion } from "framer-motion";
import Stars from "./Stars";
import FloatingFlowers from "./FloatingFlowers";
import useParallax from "./useParallax";

function AuroraBlob({ className, hue, duration, depth, parallax }) {
  return (
    <div
      className={className}
      style={{
        transform: `translate(${parallax.x * depth}px, ${parallax.y * depth}px)`,
        transition: "transform 0.3s ease-out",
      }}
    >
      <motion.div
        animate={{
          borderRadius: [
            "42% 58% 65% 35% / 45% 45% 55% 55%",
            "60% 40% 30% 70% / 55% 65% 35% 45%",
            "35% 65% 55% 45% / 40% 50% 50% 60%",
            "42% 58% 65% 35% / 45% 45% 55% 55%",
          ],
          x: [0, 30, -20, 0],
          y: [0, -25, 15, 0],
        }}
        transition={{ duration, repeat: Infinity, ease: "easeInOut" }}
        className="h-full w-full"
        style={{ background: hue, filter: "blur(70px)" }}
      />
    </div>
  );
}

function DeepStars({ count = 40 }) {
  const specks = Array.from({ length: count }).map((_, i) => ({
    id: i,
    top: Math.random() * 100,
    left: Math.random() * 100,
    size: Math.random() * 1.6 + 0.6,
    delay: Math.random() * 5,
    duration: Math.random() * 3 + 2.5,
  }));

  return (
    <div className="fixed inset-0 -z-40 overflow-hidden pointer-events-none">
      {specks.map((s) => (
        <motion.div
          key={s.id}
          animate={{ opacity: [0.1, 0.7, 0.1] }}
          transition={{ duration: s.duration, repeat: Infinity, delay: s.delay }}
          className="absolute rounded-full bg-[#6E5A8A]"
          style={{
            top: `${s.top}%`,
            left: `${s.left}%`,
            width: s.size,
            height: s.size,
          }}
        />
      ))}
    </div>
  );
}

export default function Background() {
  const parallax = useParallax();

  return (
    <>
      <div
        className="fixed inset-0 -z-50"
        style={{
          background:
            "radial-gradient(circle at 50% 40%, #F6E9DD 0%, #F0DCCB 30%, #E3C4BB 55%, #C9A8D9 78%, #6E5A8A 100%)",
        }}
      />

      {/* subtle vignette for depth, doesn't affect center readability */}
      <div
        className="fixed inset-0 -z-45"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, transparent 40%, rgba(30,20,45,0.35) 100%)",
        }}
      />

      <Stars />
      <DeepStars />
      <FloatingFlowers />

      <AuroraBlob
        className="fixed -top-32 left-1/4 -z-40 h-[420px] w-[420px]"
        hue="rgba(183,159,191,0.35)"
        duration={18}
        depth={-14}
        parallax={parallax}
      />

      <AuroraBlob
        className="fixed bottom-[-160px] right-1/4 -z-40 h-[400px] w-[400px]"
        hue="rgba(138,111,168,0.3)"
        duration={22}
        depth={-10}
        parallax={parallax}
      />

      <AuroraBlob
        className="fixed top-1/3 right-[-100px] -z-40 h-[320px] w-[320px]"
        hue="rgba(201,168,217,0.28)"
        duration={26}
        depth={-18}
        parallax={parallax}
      />

      <AuroraBlob
        className="fixed bottom-1/4 left-[-80px] -z-40 h-[260px] w-[260px]"
        hue="rgba(110,90,138,0.22)"
        duration={20}
        depth={-12}
        parallax={parallax}
      />

      <div
        className="fixed inset-0 -z-30 opacity-[0.05]"
        style={{
          backgroundImage: `radial-gradient(circle, #6b5544 1px, transparent 1px)`,
          backgroundSize: "22px 22px",
        }}
      />
    </>
  );
}