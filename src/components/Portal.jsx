import { motion } from "framer-motion";

export default function Portal() {
  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 20, opacity: 1 }}
      transition={{
        duration: 1.2,
        ease: "easeInOut",
      }}
      className="fixed left-1/2 top-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-500 blur-xl"
    />
  );
}