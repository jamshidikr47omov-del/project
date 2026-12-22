import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Waves } from "lucide-react";
import { useLocale } from "@/lib/i18n";
import { playWaterTransition } from "@/lib/water-sound";
import { drawSplash, fitCanvas } from "@/lib/water-fx";

const FLOW_IMAGES = [
  "https://images.pexels.com/photos/9384849/pexels-photo-9384849.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
  "https://images.pexels.com/photos/29000120/pexels-photo-29000120.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
  "https://images.pexels.com/photos/15735510/pexels-photo-15735510.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
  "https://images.pexels.com/photos/29759329/pexels-photo-29759329.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
  "https://images.pexels.com/photos/8879025/pexels-photo-8879025.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
  "https://images.pexels.com/photos/6872528/pexels-photo-6872528.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
  "https://images.pexels.com/photos/39020798/pexels-photo-39020798.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
  "https://images.pexels.com/photos/15665563/pexels-photo-15665563.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
];

FLOW_IMAGES.push(
  "/images/hero-hydropower.jpg",
  "/images/industrial-turbine.jpg",
  "/images/solar-renewable.jpg",
  "/images/research-lab.jpg",
);

const INTERVAL_MS = 3600;
const SPLASH_MS = 900;

const copy = {
  eyebrow: { uz: "SUVOQ FONDI", ru: "ВОДНЫЙ ГОРИЗОНТ", en: "WATER HORIZON" },
  titleUz1: "Suv kuchi —",
  titleAccent: { uz: "muhandislik tartibi.", ru: "инженерный порядок.", en: "engineered order." },
  titleRu1: "Сила воды —",
  titleEn1: "The power of water,",
  desc: {
    uz: "Har bir tomchi hisoblangan tizimlarda: gidrotexnika, GES va suv infratuzilmasi bo‘yicha muhandislik yechimlarimiz aynan shu tartibga asoslanadi.",
    ru: "Каждая капля учтена в системе: наши инженерные решения в гидротехнике, ГЭС и водной инфраструктуре основаны именно на этом порядке.",
    en: "Every drop accounted for: our engineering for hydraulics, hydropower plants and water infrastructure is built on precisely this discipline.",
  },
};

/**
 * Signature full-width water-flow band. Cycles through hydropower photography
 * with a slow crossfade; pauses when the tab is hidden.
 */
export function ScrollFlowSection() {
  const { locale } = useLocale();
  const [{ active, previous }, setSlide] = useState({ active: 0, previous: 0 });
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const photo = useRef<(HTMLImageElement | null)[]>([]);
  const hovering = useRef(false);
  const last = useRef(0);
  const raf = useRef(0);

  const show = useCallback((index?: number, sound = false) => {
    if (performance.now() - last.current < SPLASH_MS) return;
    last.current = performance.now();
    setSlide(({ active }) => ({
      previous: active,
      active: index ?? (active + 1) % FLOW_IMAGES.length,
    }));
    if (sound) playWaterTransition(SPLASH_MS / 1000, 0.4);
  }, []);

  // Splash from the centre while the new photo opens through it
  useEffect(() => {
    const el = canvas.current;
    const box = stage.current;
    const img = photo.current[active];
    if (!el || !box || !img || active === previous) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const W = box.clientWidth;
    const H = box.clientHeight;
    const c = fitCanvas(el, W, H);
    if (!c) return;
    const R = Math.hypot(W, H) / 2;
    const start = performance.now();
    const step = (now: number) => {
      const p = Math.min(Math.max((now - start) / SPLASH_MS, 0), 1);
      img.style.clipPath = p < 1 ? `circle(${(1 - (1 - p) ** 2) * R}px at 50% 50%)` : "";
      drawSplash(c, W, H, p);
      if (p < 1) raf.current = requestAnimationFrame(step);
    };
    step(start);
    return () => {
      cancelAnimationFrame(raf.current);
      img.style.clipPath = "";
    };
  }, [active, previous]);

  // Auto-advance: silent unless the pointer is over the gallery
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) show(undefined, hovering.current);
    }, INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [show, active]);

  const c = copy;

  return (
    <section
      aria-label={c.eyebrow[locale]}
      className="relative overflow-hidden bg-[#040b16] text-white"
    >
      <div
        ref={stage}
        className="relative h-[68vh] min-h-[440px] w-full cursor-pointer md:h-[78vh]"
        onPointerEnter={(e) => {
          if (e.pointerType !== "mouse") return;
          hovering.current = true;
          show(undefined, true);
        }}
        onPointerLeave={() => (hovering.current = false)}
        onClick={(e) => {
          if (!(e.target as Element).closest("button")) show(undefined, true);
        }}
      >
        {FLOW_IMAGES.map((src, index) => (
          <img
            key={src}
            ref={(el) => (photo.current[index] = el) && undefined}
            src={src}
            alt=""
            aria-hidden={index !== active}
            loading={index <= active + 1 ? "eager" : "lazy"}
            decoding="async"
            className={`absolute inset-0 h-full w-full object-cover ${
              index === active ? "z-[1]" : index === previous ? "" : "invisible"
            }`}
          />
        ))}

        <div className="z-[2] absolute inset-0 bg-gradient-to-b from-[#040b16] via-[#040b16]/35 to-[#040b16]" />
        <div className="z-[2] absolute inset-0 bg-gradient-to-r from-[#040b16]/80 via-transparent to-[#040b16]/60" />
        <div className="z-[2] bg-engineering-grid absolute inset-0 opacity-40" />

        <canvas ref={canvas} aria-hidden="true" className="pointer-events-none absolute inset-0 z-[3] h-full w-full" />

        <div className="z-[2] container-shell absolute inset-0 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="inline-flex items-center gap-2.5 rounded-full border border-[#38bdf8]/30 bg-[#0095ff]/10 px-4 py-1.5 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.16em] text-[#38bdf8] backdrop-blur-md">
              <Waves size={14} />
              {c.eyebrow[locale]}
            </span>

            <h2 className="mt-6 max-w-3xl font-display text-[clamp(30px,4.6vw,58px)] font-extrabold leading-[1.06] tracking-[-0.035em] text-white">
              {locale === "uz" ? c.titleUz1 : locale === "ru" ? c.titleRu1 : c.titleEn1}{" "}
              <span className="bg-gradient-to-r from-[#38bdf8] via-[#00a8ff] to-[#60a5fa] bg-clip-text text-transparent">
                {c.titleAccent[locale]}
              </span>
            </h2>

            <p className="mt-5 max-w-xl text-[15px] leading-[1.75] text-[#c3d3e2] md:text-[16px]">
              {c.desc[locale]}
            </p>
          </motion.div>
        </div>

        <div className="z-[2] container-shell absolute inset-x-0 bottom-6">
          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Image progress"
          >
            {FLOW_IMAGES.map((src, index) => (
              <button
                key={src}
                type="button"
                aria-label={`Image ${index + 1}`}
                onClick={() => show(index, true)}
                className={`h-1 cursor-pointer rounded-full transition-all duration-500 ${
                  index === active
                    ? "w-9 bg-[#38bdf8]"
                    : "w-4 bg-white/25 hover:bg-white/50"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
