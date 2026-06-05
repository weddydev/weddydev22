import { motion } from "framer-motion";
import { SectionHeader } from "./SectionHeader";
import { CornerOrnament } from "./Ornament";

const families = [
  {
    label: "Gelin Ailesi",
    name: "Yılmaz Ailesi",
    parents: ["Ayşe & Hasan Yılmaz"],
    note: "Kızımız Zeynep'i en güzel günlerinde bağrına basan herkese sonsuz minnetle.",
  },
  {
    label: "Damat Ailesi",
    name: "Demir Ailesi",
    parents: ["Fatma & Ahmet Demir"],
    note: "Oğlumuz Mehmet'in bu mutlu gününde yanımızda olduğunuz için teşekkür ederiz.",
  },
];

export function Family() {
  return (
    <section className="relative py-28 md:py-40 px-4">
      <div className="max-w-6xl mx-auto">
        <SectionHeader eyebrow="Aileler" title="Saygıyla Davet Ediyoruz" />

        <div className="mt-16 grid md:grid-cols-2 gap-8">
          {families.map((f, i) => (
            <motion.div
              key={f.label}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: i * 0.15 }}
              className="relative bg-ivory p-10 md:p-14 text-center ornament-frame"
            >
              <CornerOrnament className="absolute top-3 left-3 w-12 h-12 text-[oklch(0.62_0.13_70)]" />
              <CornerOrnament className="absolute top-3 right-3 w-12 h-12 text-[oklch(0.62_0.13_70)] -scale-x-100" />
              <CornerOrnament className="absolute bottom-3 left-3 w-12 h-12 text-[oklch(0.62_0.13_70)] -scale-y-100" />
              <CornerOrnament className="absolute bottom-3 right-3 w-12 h-12 text-[oklch(0.62_0.13_70)] -scale-100" />

              <p className="text-[10px] tracking-[0.55em] uppercase text-[oklch(0.55_0.1_70)]">
                {f.label}
              </p>
              <h3 className="mt-4 font-script text-5xl md:text-6xl text-gold-foil">
                {f.name}
              </h3>
              <div className="mx-auto mt-4 h-px w-24 gold-line" />
              <p className="mt-5 font-display text-lg text-foreground">
                {f.parents[0]}
              </p>
              <p className="mt-4 font-serif italic text-muted-foreground leading-relaxed">
                {f.note}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}