import { motion } from "framer-motion";
import { FaLock } from "react-icons/fa";

export default function Orb({ onClick }) {
  return (
    <motion.div
      onClick={onClick}
      whileTap={{ scale: 0.92 }}
      className="relative flex items-center justify-center cursor-pointer"
    >
      <motion.div
        animate={{
          scale: [1, 1.12, 1],
          opacity: [0.4, 0.15, 0.4],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute h-44 w-44 rounded-full border border-[#B79FBF]/30"
      />

      <motion.div
        animate={{
          scale: [1, 1.08, 1],
        }}
        transition={{
          duration: 2.5,
          repeat: Infinity,
        }}
        className="absolute h-32 w-32 rounded-full border border-[#C98FA0]/30"
      />

      <motion.div
        animate={{
          scale: [1, 1.04, 1],
          boxShadow: [
            "0 0 30px rgba(183,159,191,.35)",
            "0 0 70px rgba(201,143,160,.5)",
            "0 0 30px rgba(183,159,191,.35)",
          ],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
        }}
        className="relative flex h-28 w-28 items-center justify-center rounded-full
        bg-gradient-to-br
        from-[#EAD9C9]/80
        via-[#E3C4BB]/70
        to-[#D9B6C2]/80
        backdrop-blur-xl
        border border-white/40"
      >
        <FaLock className="text-[#5C4A3D] text-3xl" />
      </motion.div>
    </motion.div>
  );
}