import { motion } from "framer-motion";
import { SectionHeader } from "./SectionHeader";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import g5 from "@/assets/gallery-5.jpg";
import g6 from "@/assets/gallery-6.jpg";

const images = [
  { src: g1, span: "row-span-2", alt: "Gelin ve damat" },
  { src: g2, span: "", alt: "Düğün masası" },
  { src: g3, span: "", alt: "Gelin buketi" },
  { src: g4, span: "row-span-2", alt: "Düğün mekânı" },
  { src: g5, span: "", alt: "Nişan yüzükleri" },
  { src: g6, span: "", alt: "Saray dış görünüm" },
];

export function Gallery() {
  return (
    <section className="relative py-28 md:py-40 px-4">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          eyebrow="Anılarımız"
          title="Karelerimizden"
          subtitle="Birlikte yazdığımız hikâyenin sessiz tanıkları."
        />

        <div className="mt-16 grid grid-cols-2 md:grid-cols-3 grid-flow-dense gap-3 md:gap-5 auto-rows-[180px] md:auto-rows-[240px]">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 60, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.9, delay: (i % 3) * 0.15, ease: "easeOut" }}
              className={`group relative overflow-hidden rounded-sm ornament-frame ${img.span}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.2_0.03_60)]/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div
                className="absolute -inset-y-full -left-1/2 w-1/2 rotate-12 pointer-events-none opacity-0 group-hover:opacity-100 group-hover:translate-x-[400%] transition-all duration-[1400ms]"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, oklch(1 0 0 / 0.45), transparent)",
                }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}