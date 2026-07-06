import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CONFIG } from "../data/config";

function FloralArt() {
  return (
    <svg viewBox="0 0 140 110" className="h-24 w-32">
      {/* Stem */}
      <path d="M70 105 C 68 80, 72 60, 70 30" stroke="#7C8F6E" strokeWidth="2" fill="none" />

      {/* Leaves (right) */}
      <ellipse cx="88" cy="55" rx="14" ry="6" fill="#8FA377" transform="rotate(-25 88 55)" opacity="0.9" />
      <ellipse cx="90" cy="72" rx="12" ry="5" fill="#96A87F" transform="rotate(-15 90 72)" opacity="0.9" />

      {/* Berries (left) */}
      <circle cx="46" cy="60" r="4.5" fill="#4E436A" />
      <circle cx="54" cy="68" r="4" fill="#5B4A73" />
      <circle cx="44" cy="72" r="3.5" fill="#4E436A" />
      <path d="M50 62 C 48 55, 55 50, 60 48" stroke="#7C8F6E" strokeWidth="1.4" fill="none" />

      {/* Bell flowers */}
      <g>
        <ellipse cx="70" cy="30" rx="7" ry="11" fill="#C9769A" opacity="0.9" />
        <ellipse cx="60" cy="38" rx="6" ry="9.5" fill="#D98BA5" opacity="0.9" transform="rotate(-18 60 38)" />
        <ellipse cx="80" cy="40" rx="6" ry="9.5" fill="#D98BA5" opacity="0.9" transform="rotate(18 80 40)" />
      </g>
    </svg>
  );
}

export default function Envelope() {
  const [stage, setStage] = useState("closed");
  // closed -> cracking -> opening -> unfolded -> ending

  const handleTap = () => {
    if (stage !== "closed") return;
    setStage("cracking");

    setTimeout(() => setStage("opening"), 650);
    setTimeout(() => setStage("unfolded"), 1550);
  };

  if (stage === "ending") {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
        className="flex min-h-screen flex-col items-center justify-center px-6 text-center"
      >
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 1 }}
          className="text-[#B67F8F] uppercase tracking-[6px] text-xs mb-6"
        >
          End of chapter one
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 1 }}
          style={{ fontFamily: "Cormorant Garamond" }}
          className="text-4xl sm:text-5xl text-[#4A3A2E] leading-tight max-w-lg"
        >
          Every story needs an author.
          <br />
          <span className="text-[#B67F8F] italic">
            I'm glad mine has you, {CONFIG.girlName}.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 1 }}
          className="mt-10 text-[#8A7A6D] text-sm"
        >
          — yours, always ❤️
        </motion.p>
      </motion.div>
    );
  }

  if (stage === "unfolded") {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="flex min-h-screen items-center justify-center px-6 py-10"
      >
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative w-full max-w-md max-h-[85vh] overflow-y-auto no-scrollbar rounded-sm bg-[#FBF4E9] text-[#3A2E28] p-8 sm:p-10 shadow-[0_30px_80px_rgba(90,60,50,0.35)]"
          style={{
            fontFamily: "Cormorant Garamond",
            backgroundImage:
              "radial-gradient(#e8dcc8 0.6px, transparent 0.6px)",
            backgroundSize: "10px 10px",
          }}
        >
          <div className="flex justify-center mb-2">
            <FloralArt />
          </div>

          <p className="text-center text-xs uppercase tracking-[6px] text-[#B08C6A] mb-8">
            For {CONFIG.girlName}
          </p>

          <div className="space-y-5 text-[19px] leading-8">
            <p>
              <span className="float-left text-[56px] leading-[42px] pr-2 pt-1 text-[#B67F8F]">
                M
              </span>
              y {CONFIG.nickname}, I don't think I ever told you this
              properly, so let me try now, in a way that stays.
            </p>

            <p>
              Three years ago, you were a voice on a screen and somehow that
              was already enough to change my life. We learned to love
              someone we couldn't hold, to say goodnight across time zones,
              to turn waiting into its own strange kind of closeness. I
              never once thought it was hard. I thought it was us.
            </p>

            <p>
              Then came the day the screen finally stepped aside and you
              were just there — real, warm, laughing at something I said
              badly. I remember thinking the distance had been lying to us
              the whole time, because the moment you stood in front of me,
              it was like no time had passed at all.
            </p>

            <p>
              Every few months after that, we did it again. Counted days,
              packed bags, held on a little tighter each time we said
              goodbye at some station or airport, already missing each
              other before the goodbye was even finished. Five meetings.
              Five photographs. And somehow they hold three years of a love
              most people would have given up on.
            </p>

            <p>
              I don't need a hundred pictures of us, {CONFIG.girlName}. I
              just needed those five, because each one is a whole season of
              my life where you were the only thing that made sense.
            </p>

            <p>
              So here's what I actually want to say: thank you for staying
              through the parts that weren't easy. Thank you for turning
              every reunion into the best days of my year. And thank you
              for still being the first person I want to tell anything to,
              good or bad, three years and thousands of miles later.
            </p>

            <p>
              If I had to choose you again, knowing every hard night and
              every long wait — I would. Without hesitation. Every single
              time.
            </p>
          </div>

          <div className="mt-8 flex flex-col items-center">
            <div className="flex items-center gap-3 w-full mb-6">
              <div className="h-px flex-1 bg-[#D9C7A8]" />
              <div className="h-1.5 w-1.5 rounded-full bg-[#B67F8F]" />
              <div className="h-px flex-1 bg-[#D9C7A8]" />
            </div>

            <p className="italic text-[#5C4A3D] mb-1">Always yours,</p>

            <div className="mt-2 flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#A98FBF] to-[#7A6A9A] text-white text-xs shadow-md">
              {CONFIG.girlName?.[0] ?? "P"}
            </div>
          </div>

          <button
            onClick={() => setStage("ending")}
            className="mt-10 w-full rounded-full bg-[#4A3A2E] py-4 text-[#FBF4E9] tracking-wide transition hover:scale-[1.02] active:scale-95"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            Close the letter
          </button>
        </motion.div>
      </motion.div>
    );
  }

  return (
    <div
      className="relative flex min-h-screen flex-col items-center justify-center px-6"
      style={{ perspective: 1200 }}
    >
      <AnimatePresence>
        {stage === "closed" && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ fontFamily: "Cormorant Garamond" }}
            className="mb-10 text-center text-[#8A7A6D] uppercase tracking-[4px] text-xs"
          >
            a little something,{" "}
            <span className="italic text-lg text-[#4A3A2E] normal-case tracking-normal">
              for {CONFIG.girlName}
            </span>
          </motion.p>
        )}
      </AnimatePresence>

      <div
        onClick={handleTap}
        className="relative w-[260px] h-[180px] cursor-pointer"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Envelope body */}
        <div
          className="absolute inset-0 rounded-sm"
          style={{
            background: "linear-gradient(160deg, #E9D8B8 0%, #DCC49E 100%)",
            boxShadow: "0 20px 50px rgba(90,60,50,0.25)",
          }}
        />

        {/* Side shading pockets */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: "polygon(0 0, 50% 55%, 100% 0, 100% 100%, 0 100%)" }}
        >
          <div
            className="absolute inset-0"
            style={{
              background: "linear-gradient(160deg, #DBC49E 0%, #CDAE84 100%)",
            }}
          />
        </div>

        {/* Flap with floral illustration */}
        <motion.div
          animate={{
            rotateX: stage === "opening" || stage === "unfolded" ? -170 : 0,
          }}
          transition={{ duration: 0.9 }}
          style={{
            transformOrigin: "top center",
            transformStyle: "preserve-3d",
            clipPath: "polygon(0 0, 100% 0, 50% 62%)",
            background: "linear-gradient(160deg, #F1E2C4 0%, #E3CBA3 100%)",
          }}
          className="absolute inset-0 rounded-t-sm z-20 flex items-start justify-center pt-2"
        >
          <FloralArt />
        </motion.div>

        {/* Wax seal */}
        <AnimatePresence>
          {(stage === "closed" || stage === "cracking") && (
            <motion.div
              initial={{ scale: 1 }}
              animate={
                stage === "cracking"
                  ? { scale: [1, 1.15, 0], opacity: [1, 1, 0] }
                  : { scale: [1, 1.05, 1] }
              }
              transition={
                stage === "cracking"
                  ? { duration: 0.6 }
                  : { duration: 2.4, repeat: Infinity }
              }
              className="absolute left-1/2 top-[55%] -translate-x-1/2 -translate-y-1/2 z-30 flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#A98FBF] to-[#6E5A8A] shadow-[0_4px_14px_rgba(110,90,138,0.5)]"
            >
              <span
                style={{ fontFamily: "Cormorant Garamond" }}
                className="text-white text-base"
              >
                {CONFIG.girlName?.[0] ?? "P"}
              </span>

              {stage === "cracking" && (
                <svg viewBox="0 0 48 48" className="absolute inset-0 h-full w-full">
                  <motion.path
                    d="M10 8 L22 20 L14 26 L28 34 L20 44"
                    stroke="rgba(0,0,0,0.45)"
                    strokeWidth="1.4"
                    fill="none"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 0.4 }}
                  />
                </svg>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Letter peeking out */}
        <AnimatePresence>
          {(stage === "opening" || stage === "unfolded") && (
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: -60, opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 z-10 h-[130px] w-[220px] rounded-sm bg-[#FBF4E9] shadow-xl"
            />
          )}
        </AnimatePresence>
      </div>

      {stage === "closed" && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2.2, repeat: Infinity }}
          className="absolute bottom-24 text-[#8A7A6D] text-sm tracking-wide"
        >
          tap to open
        </motion.p>
      )}
    </div>
  );
}