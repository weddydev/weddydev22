import { motion } from "framer-motion";
import { useState } from "react";
import { SectionHeader } from "./SectionHeader";
import { Check, Send } from "lucide-react";

export function Rsvp() {
  const [sent, setSent] = useState(false);

  return (
    <section id="rsvp" className="relative py-28 md:py-40 px-4 bg-[oklch(0.96_0.02_85)]">
      <div className="max-w-2xl mx-auto">
        <SectionHeader
          eyebrow="LCV"
          title="Katılım Durumu"
          subtitle="Lütfen 1 Eylül 2026 tarihine kadar bildiriniz."
        />

        <motion.form
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
          className="mt-16 ornament-frame bg-ivory p-8 md:p-12 space-y-6"
        >
          {sent ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-10"
            >
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", duration: 1 }}
                className="mx-auto w-20 h-20 rounded-full flex items-center justify-center mb-6"
                style={{
                  background:
                    "radial-gradient(circle, oklch(0.85 0.13 85), oklch(0.62 0.13 70))",
                  boxShadow: "0 0 40px oklch(0.78 0.13 80 / 0.6)",
                }}
              >
                <Check className="w-10 h-10 text-ivory" strokeWidth={2.5} />
              </motion.div>
              <h3 className="font-script text-4xl text-gold-foil">Teşekkür Ederiz</h3>
              <p className="mt-3 font-serif italic text-muted-foreground">
                Cevabınız bizim için çok kıymetli.
              </p>
            </motion.div>
          ) : (
            <>
              <div>
                <label className="block text-[10px] tracking-[0.4em] uppercase text-[oklch(0.55_0.1_70)] mb-2">
                  Ad Soyad
                </label>
                <input
                  required
                  type="text"
                  className="w-full bg-transparent border-b border-[oklch(0.62_0.13_70)]/40 focus:border-[oklch(0.62_0.13_70)] outline-none py-3 font-serif text-lg transition-colors"
                />
              </div>

              <div>
                <label className="block text-[10px] tracking-[0.4em] uppercase text-[oklch(0.55_0.1_70)] mb-3">
                  Katılacak mısınız?
                </label>
                <div className="flex gap-3">
                  {["Evet, katılacağım", "Maalesef katılamıyorum"].map((opt) => (
                    <label
                      key={opt}
                      className="flex-1 cursor-pointer relative group"
                    >
                      <input type="radio" name="attend" className="peer sr-only" defaultChecked={opt.startsWith("Evet")} />
                      <div className="text-center py-3 px-4 border border-[oklch(0.62_0.13_70)]/40 font-sans text-xs tracking-wider uppercase transition-all peer-checked:bg-[oklch(0.62_0.13_70)] peer-checked:text-ivory peer-checked:border-[oklch(0.62_0.13_70)]">
                        {opt}
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[10px] tracking-[0.4em] uppercase text-[oklch(0.55_0.1_70)] mb-2">
                  Misafir Sayısı
                </label>
                <input
                  type="number"
                  min={1}
                  defaultValue={1}
                  className="w-full bg-transparent border-b border-[oklch(0.62_0.13_70)]/40 focus:border-[oklch(0.62_0.13_70)] outline-none py-3 font-serif text-lg transition-colors"
                />
              </div>

              <div>
                <label className="block text-[10px] tracking-[0.4em] uppercase text-[oklch(0.55_0.1_70)] mb-2">
                  Mesajınız
                </label>
                <textarea
                  rows={3}
                  placeholder="Çiftin için güzel dileklerinizi yazın..."
                  className="w-full bg-transparent border-b border-[oklch(0.62_0.13_70)]/40 focus:border-[oklch(0.62_0.13_70)] outline-none py-3 font-serif italic resize-none transition-colors"
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="group relative w-full overflow-hidden bg-[oklch(0.4_0.05_65)] text-ivory py-4 font-sans tracking-[0.3em] uppercase text-xs flex items-center justify-center gap-3"
              >
                <span
                  className="absolute inset-y-0 -left-1/3 w-1/3 group-hover:translate-x-[400%] transition-transform duration-1000"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent, oklch(0.78 0.13 80 / 0.5), transparent)",
                  }}
                />
                <Send className="w-4 h-4" />
                <span className="relative">Cevabımı Gönder</span>
              </motion.button>
            </>
          )}
        </motion.form>
      </div>
    </section>
  );
}