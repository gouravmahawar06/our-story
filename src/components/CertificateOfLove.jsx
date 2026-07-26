import { motion } from "framer-motion";
import { CONFIG } from "../data/config";

export default function CertificateOfLove({ onContinue }) {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-6 py-10">
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="relative w-full max-w-sm rounded-md bg-[#FBF4E9] border-[3px] border-[#C9A876]/60 p-8 shadow-[0_25px_60px_rgba(90,60,50,0.25)]"
      >
        <p className="text-center text-[10px] uppercase tracking-[5px] text-[#B08C6A] mb-2">
          Certificate of
        </p>
        <h1
          style={{ fontFamily: "Cormorant Garamond" }}
          className="text-center text-4xl italic text-[#4A3A2E] mb-6"
        >
          Forever
        </h1>

        <div className="flex items-center gap-3 mb-6">
          <div className="h-px flex-1 bg-[#D9C7A8]" />
          <div className="h-1.5 w-1.5 rounded-full bg-[#B67F8F]" />
          <div className="h-px flex-1 bg-[#D9C7A8]" />
        </div>

        <p className="text-center text-sm text-[#5C4A3D] leading-7 mb-6">
          This certifies that <span className="italic text-[#B67F8F]">{CONFIG.girlName}</span>{" "}
          has been, and remains, the one truly and completely loved —
          across every mile, every year, and every version of us.
        </p>

        <p className="text-center text-xs text-[#8A7A6D] mb-6">
          issued since 27 July 2023 · valid forever
        </p>

        <div className="flex justify-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#A98FBF] to-[#6E5A8A] text-white text-xs shadow-md">
            {CONFIG.girlName?.[0] ?? "P"}
          </div>
        </div>
      </motion.div>

      <button
        onClick={onContinue}
        className="mt-10 w-full max-w-sm rounded-full bg-gradient-to-r from-[#C98FA0] to-[#B79FBF] py-4 text-white transition-all duration-300 hover:scale-105 active:scale-95"
      >
        Continue →
      </button>
    </div>
  );
}