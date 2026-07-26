import { motion } from "framer-motion";

const STEPS = ["giftbox", "howwemet", "carousel", "constellation", "shayari", "main", "journey"];

export default function ProgressBar({ stage }) {
  const idx = STEPS.indexOf(stage);
  const pct = idx === -1 ? 4 : ((idx + 1) / STEPS.length) * 100;

  return (
    <div className="fixed top-0 left-0 w-full h-[3px] bg-black/5 z-[100]">
      <motion.div
        animate={{ width: `${pct}%` }}
        transition={{ duration: 0.7, ease: "easeInOut" }}
        className="h-full bg-gradient-to-r from-[#C98FA0] to-[#B79FBF]"
      />
    </div>
  );
}