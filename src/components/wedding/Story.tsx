import { motion } from "framer-motion";
import { SectionHeader } from "./SectionHeader";

const events = [
  {
    title: "İlk Tanışma",
    date: "Bahar 2022",
    text: "Eski bir İstanbul kütüphanesinde, aynı şiir kitabına uzanan iki el.",
  },
  {
    title: "Söz",
    date: "Kasım 2024",
    text: "Aile büyüklerimizin huzurunda, kalplerimizi birleştirdiğimiz gece.",
  },
  {
    title: "Nişan",
    date: "Mart 2025",
    text: "Boğaz'a karşı bir yemekte, parmaklarımıza takılan o ilk halka.",
  },
  {
    title: "Düğün",
    date: "Eylül 2026",
    text: "Sizlerin duasıyla, bir ömür birlikte yürüyeceğimiz o özel gün.",
  },
];

export function Story() {
  return (
    <section id="hikayemiz" className="relative py-28 md:py-40 px-4">
      <div className="max-w-5xl mx-auto">
        <SectionHeader eyebrow="Hikâyemiz" title="Bir Aşkın Yolculuğu" />

        <div className="relative mt-20">
          {/* Vertical gold line */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 2, ease: "easeOut" }}
            className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px origin-top"
            style={{
              background:
                "linear-gradient(180deg, transparent, oklch(0.78 0.13 80), transparent)",
            }}
          />

          <div className="space-y-16 md:space-y-24">
            {events.map((e, i) => {
              const left = i % 2 === 0;
              return (
                <motion.div
                  key={e.title}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.9, ease: "easeOut" }}
                  className="relative grid grid-cols-[32px_1fr] md:grid-cols-2 gap-6 md:gap-16 items-center"
                >
                  {/* Dot */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-[oklch(0.78_0.13_80)] ring-4 ring-ivory shadow-[0_0_20px_oklch(0.78_0.13_80/0.7)]" />

                  <div className={`md:col-start-${left ? "1" : "2"} ${left ? "md:text-right" : "md:text-left"} col-start-2`}>
                    <p className="text-xs tracking-[0.4em] uppercase text-[oklch(0.55_0.1_70)] font-sans">
                      {e.date}
                    </p>
                    <h3 className="mt-2 font-script text-4xl md:text-5xl text-gold-foil">
                      {e.title}
                    </h3>
                    <p className="mt-3 font-serif italic text-muted-foreground text-lg leading-relaxed">
                      {e.text}
                    </p>
                  </div>
                  <div className="hidden md:block" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}