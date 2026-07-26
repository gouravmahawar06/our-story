import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CONFIG } from "../data/config";
import { playWhoosh } from "./soundfx";
import FireworksFinale from "./FireworksFinale";

const COUPONS = [
  {
    title: "Handle With Care",
    desc: "Warning: known to heat up fast. Certified handler: me. Three years of field experience, zero regrets.",
    special: true,
  },
  {
    title: "Movie Night",
    desc: "Redeemable for one movie night — your pick, zero complaints from me.",
  },
  {
    title: "Breakfast In Bed",
    desc: "Redeemable for one lazy morning breakfast in bed, made by me.",
  },
  {
    title: "Unlimited Hug",
    desc: "Redeemable anytime, no questions asked, no explanations needed.",
  },
  {
    title: "Your Day",
    desc: "Redeemable for one full day where I do exactly what you want to do.",
  },
];

const REASONS = [
  "The way you say my name when you're half asleep.",
  "You remember the tiny things I forget I even said.",
  "You make long distance feel shorter than it actually is.",
  "Your laugh in random 2am voice notes.",
  "You choose me again, every single day, without making it a big deal.",
  "The way you get excited over the smallest good news.",
  "You never let a fight go to bed unresolved.",
  "You make ordinary days feel like plans worth looking forward to.",
  "The way you say 'reach safely' every single time.",
  "You still get shy sometimes, even after three years.",
  "You believe in us on the days I forget to.",
  "Your voice is the last thing I want to hear before sleeping.",
  "You make waiting feel like it's worth it.",
  "You're my favourite person to tell good news to first.",
  "Simply put — you're home.",
];

function FloralArt() {
  return (
    <svg viewBox="0 0 140 110" className="h-24 w-32">
      <path d="M70 105 C 68 80, 72 60, 70 30" stroke="#7C8F6E" strokeWidth="2" fill="none" />
      <ellipse cx="88" cy="55" rx="14" ry="6" fill="#8FA377" transform="rotate(-25 88 55)" opacity="0.9" />
      <ellipse cx="90" cy="72" rx="12" ry="5" fill="#96A87F" transform="rotate(-15 90 72)" opacity="0.9" />
      <circle cx="46" cy="60" r="4.5" fill="#4E436A" />
      <circle cx="54" cy="68" r="4" fill="#5B4A73" />
      <circle cx="44" cy="72" r="3.5" fill="#4E436A" />
      <path d="M50 62 C 48 55, 55 50, 60 48" stroke="#7C8F6E" strokeWidth="1.4" fill="none" />
      <g>
        <ellipse cx="70" cy="30" rx="7" ry="11" fill="#C9769A" opacity="0.9" />
        <ellipse cx="60" cy="38" rx="6" ry="9.5" fill="#D98BA5" opacity="0.9" transform="rotate(-18 60 38)" />
        <ellipse cx="80" cy="40" rx="6" ry="9.5" fill="#D98BA5" opacity="0.9" transform="rotate(18 80 40)" />
      </g>
    </svg>
  );
}

function LetterPages({ onDone }) {
  const pages = [
    <div key="p1">
      <div className="flex justify-center mb-2">
        <FloralArt />
      </div>
      <p className="text-center text-xs uppercase tracking-[6px] text-[#B08C6A] mb-8">
        For {CONFIG.girlName}
      </p>
      <p className="text-[19px] leading-8">
        <span className="float-left text-[56px] leading-[42px] pr-2 pt-1 text-[#B67F8F]">
          M
        </span>
        y {CONFIG.nickname}, I don't think I ever told you this properly, so
        let me try now, in a way that stays.
      </p>
    </div>,

    <p key="p2" className="text-[19px] leading-8">
      Three years ago, you were a voice on a screen and somehow that was
      already enough to change my life. We learned to love someone we
      couldn't hold, to say goodnight across time zones, to turn waiting
      into its own strange kind of closeness. I never once thought it was
      hard. I thought it was us.
    </p>,

    <p key="p3" className="text-[19px] leading-8">
      Then came the day the screen finally stepped aside and you were just
      there — real, warm, laughing at something I said badly. I remember
      thinking the distance had been lying to us the whole time, because
      the moment you stood in front of me, it was like no time had passed
      at all.
    </p>,

    <p key="p4" className="text-[19px] leading-8">
      Every few months after that, we did it again. Counted days, packed
      bags, held on a little tighter each time we said goodbye at some
      station or airport, already missing each other before the goodbye
      was even finished. Four meetings. Five photographs. And somehow they
      hold three years of a love most people would have given up on.
    </p>,

    <div key="p5" className="space-y-5">
      <p className="text-[19px] leading-8">
        I don't need a hundred pictures of us, {CONFIG.girlName}. I just
        needed those five, because each one is a whole season of my life
        where you were the only thing that made sense.
      </p>
      <p className="text-[19px] leading-8">
        Thank you for staying through the parts that weren't easy. Thank
        you for turning every reunion into the best days of my year.
      </p>
    </div>,

    <div key="p6">
      <p className="text-[19px] leading-8 mb-8">
        If I had to choose you again, knowing every hard night and every
        long wait — I would. Without hesitation. Every single time.
      </p>

      <div className="flex flex-col items-center">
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
    </div>,
  ];

  const [page, setPage] = useState(0);
  const [dir, setDir] = useState(1);
  const isLast = page === pages.length - 1;

  const next = () => {
    if (isLast) {
      onDone?.();
      return;
    }
    setDir(1);
    setPage((p) => p + 1);
  };

  const prev = () => {
    if (page === 0) return;
    setDir(-1);
    setPage((p) => p - 1);
  };

  return (
    <div className="w-full max-w-md">
      <div
        className="relative h-[64vh] max-h-[540px] min-h-[380px]"
        style={{ perspective: 1400 }}
      >
        <div className="absolute inset-0 rounded-sm bg-[#FBF4E9] shadow-[0_30px_80px_rgba(90,60,50,0.35)]" />

        <AnimatePresence mode="wait" custom={dir}>
          <motion.div
            key={page}
            custom={dir}
            initial={{ rotateY: dir > 0 ? 85 : -85, opacity: 0 }}
            animate={{ rotateY: 0, opacity: 1 }}
            exit={{ rotateY: dir > 0 ? -85 : 85, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.45, 0, 0.55, 1] }}
            style={{
              transformOrigin: dir > 0 ? "left center" : "right center",
              transformStyle: "preserve-3d",
              fontFamily: "Cormorant Garamond",
              backgroundImage:
                "radial-gradient(#e8dcc8 0.6px, transparent 0.6px)",
              backgroundSize: "10px 10px",
            }}
            className="no-scrollbar absolute inset-0 rounded-sm bg-[#FBF4E9] text-[#3A2E28] p-7 sm:p-9 overflow-y-auto"
          >
            {pages[page]}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-6 flex items-center justify-between">
        <button
          onClick={prev}
          disabled={page === 0}
          className="text-xs tracking-wide text-[#8A7A6D] disabled:opacity-0 transition"
        >
          ‹ back
        </button>

        <div className="flex gap-1.5">
          {pages.map((_, i) => (
            <div
              key={i}
              className={`h-1.5 w-1.5 rounded-full transition-all ${
                i === page ? "bg-[#B67F8F] w-4" : "bg-[#D9C7A8]/60"
              }`}
            />
          ))}
        </div>

        <button
          onClick={next}
          className="text-xs tracking-wide text-[#4A3A2E] font-medium"
        >
          {isLast ? "continue" : "next ›"}
        </button>
      </div>
    </div>
  );
}

export default function Envelope({ onFinish }) {
  const [stage, setStage] = useState("closed");
  // closed -> cracking -> opening -> unfolded -> coupons -> ending

  const [couponIndex, setCouponIndex] = useState(0);
  const [reason, setReason] = useState(null);

  const showReason = () => {
    let idx = Math.floor(Math.random() * REASONS.length);
    if (REASONS.length > 1) {
      while (REASONS[idx] === reason) {
        idx = Math.floor(Math.random() * REASONS.length);
      }
    }
    setReason(REASONS[idx]);
  };

  const handleTap = () => {
    if (stage !== "closed") return;
    setStage("cracking");
    playWhoosh();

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
        <FireworksFinale />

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
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 1 }}
          style={{ fontFamily: "Cormorant Garamond" }}
          className="mt-8 text-xl italic text-[#5C4A3D] leading-relaxed max-w-sm"
        >
          "Agar mohabbat ko kisi ek naam se pukarna hota,
          <br />
          To main har baar sirf 'Pari' kehta."
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.2, duration: 1 }}
          className="mt-6 text-[#8A7A6D] text-sm"
        >
          — yours, always ❤️
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.6, duration: 1 }}
          className="mt-2 text-[#B08C6A] text-xs italic"
        >
          P.S. — still radhe radhe, still you.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.1, duration: 1 }}
          className="mt-14 w-full max-w-sm"
        >
          <button
            onClick={showReason}
            className="w-full rounded-full border border-[#B67F8F]/40 bg-white/40 backdrop-blur-sm py-3 text-[#4A3A2E] text-sm tracking-wide transition hover:bg-white/60 active:scale-95"
          >
            Give me a reason ✨
          </button>

          <AnimatePresence mode="wait">
            {reason && (
              <motion.p
                key={reason}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                style={{ fontFamily: "Cormorant Garamond" }}
                className="mt-5 text-xl italic text-[#5C4A3D] leading-relaxed"
              >
                "{reason}"
              </motion.p>
            )}
          </AnimatePresence>
        </motion.div>

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.6, duration: 1 }}
          onClick={() => onFinish?.()}
          className="mt-10 text-[#8A7A6D] text-xs tracking-wide underline underline-offset-4"
        >
          roll the credits →
        </motion.button>
      </motion.div>
    );
  }

  if (stage === "coupons") {
    const coupon = COUPONS[couponIndex];
    const isLast = couponIndex === COUPONS.length - 1;

    return (
      <div className="flex min-h-screen items-center justify-center px-6">
        <div className="w-full max-w-sm">
          <p className="text-center text-[#B08C6A] uppercase tracking-[6px] text-xs mb-8">
            A few little promises
          </p>

          <AnimatePresence mode="wait">
            <motion.div
              key={couponIndex}
              initial={{ opacity: 0, y: 30, rotate: -1 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="relative rounded-2xl bg-[#FBF4E9] p-8 shadow-[0_20px_50px_rgba(90,60,50,0.2)]"
              style={{
                border: `2px dashed ${coupon.special ? "#B67F8F" : "#C9A876"}`,
              }}
            >
              {coupon.special && (
                <p className="text-center text-[9px] tracking-[3px] uppercase text-[#B67F8F] mb-2">
                  ⚠ handle with care ⚠
                </p>
              )}
              <p className="text-center text-[10px] uppercase tracking-[4px] text-[#B08C6A] mb-3">
                Love Coupon No. {String(couponIndex + 1).padStart(2, "0")}
              </p>
              <h2
                style={{ fontFamily: "Cormorant Garamond" }}
                className="text-center text-3xl text-[#4A3A2E] mb-4"
              >
                {coupon.title}
              </h2>
              <p className="text-center text-[#5C4A3D] leading-7">
                {coupon.desc}
              </p>
              <p className="text-center text-[#B67F8F] italic text-xs mt-6">
                valid forever ❤️
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="mt-6 flex justify-center gap-2">
            {COUPONS.map((_, i) => (
              <div
                key={i}
                className={`h-[3px] rounded-full transition-all duration-500 ${
                  i === couponIndex ? "w-8 bg-[#B67F8F]" : "w-4 bg-[#D9C7A8]/60"
                }`}
              />
            ))}
          </div>

          <button
            onClick={() =>
              isLast ? setStage("ending") : setCouponIndex((i) => i + 1)
            }
            className="mt-8 w-full rounded-full bg-gradient-to-r from-[#C98FA0] to-[#B79FBF] py-4 text-white transition-all duration-300 hover:scale-105 active:scale-95"
          >
            {isLast ? "Continue →" : "Next coupon →"}
          </button>
        </div>
      </div>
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
        <LetterPages onDone={() => setStage("coupons")} />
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
        <div
          className="absolute inset-0 rounded-sm"
          style={{
            background: "linear-gradient(160deg, #E9D8B8 0%, #DCC49E 100%)",
            boxShadow: "0 20px 50px rgba(90,60,50,0.25)",
          }}
        />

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