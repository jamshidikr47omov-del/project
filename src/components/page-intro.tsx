import { motion } from "framer-motion";

export function PageIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-[#040b16] py-20 text-white md:py-28">
      <div className="bg-engineering-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -top-28 right-0 h-80 w-80 rounded-full bg-[#0095ff]/18 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 left-1/4 h-56 w-56 rounded-full bg-[#38bdf8]/10 blur-[100px]" />

      <div className="container-shell relative">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="inline-flex items-center gap-2.5 rounded-full border border-[#38bdf8]/25 bg-[#0095ff]/10 px-3.5 py-1.5 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.16em] text-[#38bdf8]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#38bdf8] shadow-[0_0_8px_#38bdf8]" />
            {eyebrow}
          </span>

          <h1 className="mt-6 max-w-4xl font-display text-[clamp(36px,5vw,64px)] font-extrabold leading-[1.05] tracking-[-0.035em] text-white">
            {title}
          </h1>

          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-[#9cb0c4] md:text-[17px]">
            {description}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
