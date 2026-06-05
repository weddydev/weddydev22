import { motion } from "framer-motion";
import { Ornament } from "./Ornament";

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="text-center">
      {eyebrow && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-[10px] md:text-xs tracking-[0.55em] uppercase text-[oklch(0.55_0.1_70)] font-sans"
        >
          {eyebrow}
        </motion.p>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9 }}
        className="mt-4 font-script text-5xl md:text-7xl text-gold-foil leading-none"
      >
        {title}
      </motion.h2>
      <Ornament className="mx-auto mt-5 w-56 text-[oklch(0.62_0.13_70)]" />
      {subtitle && (
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-5 max-w-xl mx-auto font-serif italic text-muted-foreground text-lg"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}