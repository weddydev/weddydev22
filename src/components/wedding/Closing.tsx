import { motion, useScroll, useTransform } from "framer-motion";
import { useMemo, useRef } from "react";
import { Ornament } from "./Ornament";

export function Closing() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });

  // As the user scrolls into the closing section, curtains slide back in.
  const leftX = useTransform(scrollYProgress, [0.4, 1], ["-100%", "0%"]);
  const rightX = useTransform(scrollYProgress, [0.4, 1], ["100%", "0%"]);

  const stars = useMemo(
    () =>
      Array.from({ length: 40 }).map((_, i) => ({
        x: Math.random() * 100,
        y: Math.random() * 100,
        d: 2 + Math.random() * 4,
        delay: Math.random() * 4,
        key: i,
      })),
    [],
  );

  return (
    <section
      ref={ref}
      className="relative min-h-[120svh] overflow-hidden flex items-center justify-center px-4 py-32 text-ivory"
      style={{
        background:
          "radial-gradient(ellipse at center, oklch(0.22 0.04 60), oklch(0.08 0.02 60))",
      }}
    >
      {/* Stars */}
      <div className="absolute inset-0">
        {stars.map((s) => (
          <div
            key={s.key}
            className="absolute rounded-full bg-[oklch(0.95_0.08_85)]"
            style={{
              left: `${s.x}%`,
              top: `${s.y}%`,
              width: s.d,
              height: s.d,
              boxShadow: "0 0 8px oklch(0.85 0.13 85 / 0.9)",
              animation: `twinkle ${3 + Math.random() * 4}s ease-in-out ${s.delay}s infinite`,
            }}
          />
        ))}
      </div>

      {/* Soft golden glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% 40%, oklch(0.78 0.13 80 / 0.25), transparent 60%)",
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.4 }}
        className="relative z-10 max-w-3xl text-center"
      >
        <Ornament className="mx-auto w-64 text-[oklch(0.78_0.13_80)]" />
        <h2 className="mt-8 font-script text-5xl md:text-7xl text-gold-foil leading-tight">
          Sizleri Aramızda Görmek
          <br /> En Büyük Mutluluğumuz Olacak
        </h2>
        <p className="mt-8 font-serif italic text-lg md:text-2xl text-ivory/85 leading-relaxed">
          "Bu özel günümüzde sizleri aramızda görmekten mutluluk duyarız."
        </p>
        <div className="mt-10 font-script text-5xl md:text-6xl text-gold-foil">
          Zeynep &amp; Mehmet
        </div>
        <Ornament className="mx-auto mt-8 w-64 text-[oklch(0.78_0.13_80)] rotate-180" />
      </motion.div>

      {/* Closing curtains driven by scroll */}
      <motion.div
        style={{
          x: leftX,
          background: `repeating-linear-gradient(90deg, oklch(0.22 0.04 60) 0px, oklch(0.32 0.06 65) 14px, oklch(0.18 0.03 55) 28px, oklch(0.28 0.05 60) 42px)`,
          boxShadow: "inset -40px 0 80px oklch(0 0 0 / 0.55)",
        }}
        className="absolute inset-y-0 left-0 w-1/2 z-20 pointer-events-none"
      />
      <motion.div
        style={{
          x: rightX,
          background: `repeating-linear-gradient(90deg, oklch(0.22 0.04 60) 0px, oklch(0.32 0.06 65) 14px, oklch(0.18 0.03 55) 28px, oklch(0.28 0.05 60) 42px)`,
          boxShadow: "inset 40px 0 80px oklch(0 0 0 / 0.55)",
        }}
        className="absolute inset-y-0 right-0 w-1/2 z-20 pointer-events-none"
      />
    </section>
  );
}