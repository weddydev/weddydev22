import { motion } from "framer-motion";

export function Ornament({ className = "" }: { className?: string }) {
  return (
    <motion.svg
      viewBox="0 0 240 40"
      className={className}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
    >
      <motion.path
        d="M10 20 H90 M150 20 H230"
        stroke="currentColor"
        strokeWidth="0.8"
        fill="none"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.6, ease: "easeInOut" }}
      />
      <motion.path
        d="M90 20 C100 10 110 30 120 20 C130 10 140 30 150 20"
        stroke="currentColor"
        strokeWidth="0.8"
        fill="none"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.6, delay: 0.4, ease: "easeInOut" }}
      />
      <motion.circle
        cx="120" cy="20" r="2.4" fill="currentColor"
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 1.2 }}
      />
    </motion.svg>
  );
}

export function CornerOrnament({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" className={className} fill="none" stroke="currentColor" strokeWidth="0.7">
      <path d="M5 5 C 25 5, 35 15, 35 35 M5 5 C 5 25, 15 35, 35 35" />
      <path d="M10 10 C 22 10, 30 18, 30 30" opacity="0.6" />
      <circle cx="35" cy="35" r="2" fill="currentColor" />
      <path d="M40 8 Q 50 18 40 28 Q 32 18 40 8" opacity="0.7" />
    </svg>
  );
}