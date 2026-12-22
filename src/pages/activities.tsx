import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Droplets,
  Zap,
  Microscope,
  Factory,
  Wrench,
  Building2,
  Info,
} from "lucide-react";
import { PageIntro } from "@/components/page-intro";
import { activityGroups } from "@/lib/company";
import { useLocale } from "@/lib/i18n";

const icons = [Droplets, Zap, Microscope, Factory, Wrench, Building2];

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

function useRevealOnce<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || visible) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [visible]);

  return { ref, visible };
}

function ActivityCard({
  group,
  index,
  locale,
  areaLabel,
}: {
  group: (typeof activityGroups)[number];
  index: number;
  locale: "uz" | "ru" | "en";
  areaLabel: string;
}) {
  const { ref, visible } = useRevealOnce<HTMLElement>();
  const Icon = icons[index] ?? Droplets;

  return (
    <motion.article
      ref={ref}
      id={group.slug}
      initial={{ opacity: 0, y: 34, scale: 0.985 }}
      animate={
        visible
          ? { opacity: 1, y: 0, scale: 1 }
          : { opacity: 0, y: 34, scale: 0.985 }
      }
      transition={{
        duration: 0.6,
        delay: visible ? Math.min(index * 0.09, 0.45) : 0,
        ease: EASE_OUT_EXPO,
      }}
      className="group scroll-mt-28 rounded-2xl border border-white/8 bg-gradient-to-br from-[#0d1e36]/80 to-[#081426]/95 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#38bdf8]/50 hover:shadow-[0_24px_60px_rgba(0,149,255,0.16),0_8px_24px_rgba(2,8,20,0.5)]"
    >
      {/* Electric top edge glow on hover */}
      <span className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-px w-0 rounded-full bg-gradient-to-r from-transparent via-[#38bdf8] to-transparent opacity-0 transition-all duration-500 group-hover:w-4/5 group-hover:opacity-100" />

      <div className="grid gap-8 p-7 md:p-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
        <div>
          <div className="flex items-center gap-3.5">
            <motion.span
              whileHover={{ rotate: -8, scale: 1.08 }}
              transition={{ type: "spring", stiffness: 320, damping: 18 }}
              className="grid h-12 w-12 place-items-center rounded-xl bg-[#0095ff]/15 text-[#38bdf8] transition-all duration-300 group-hover:bg-[#0095ff] group-hover:text-white group-hover:shadow-[0_0_24px_rgba(0,149,255,0.5)]"
            >
              <motion.span
                initial={false}
                whileHover={{ y: -2 }}
                className="grid place-items-center"
              >
                <Icon size={22} />
              </motion.span>
            </motion.span>
            <span className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.16em] text-[#38bdf8]">
              {areaLabel} {group.code}
            </span>
          </div>

          <h2 className="mt-5 font-display text-[24px] font-extrabold leading-tight tracking-[-0.025em] text-[#f2f7fc] transition-colors duration-300 group-hover:text-[#7dd3fc] md:text-[28px]">
            {group.title[locale]}
          </h2>

          <p className="mt-3.5 max-w-md text-[14.5px] leading-relaxed text-[#a9bccf]">
            {group.summary[locale]}
          </p>
        </div>

        <ul className="divide-y divide-white/8 self-center">
          {group.items[locale].map((item) => (
            <li
              key={item}
              className="flex items-center justify-between gap-4 py-3.5 text-[14px] font-medium text-[#e4eef8] first:pt-0 last:pb-0"
            >
              <span>{item}</span>
              <ArrowUpRight
                size={16}
                className="shrink-0 text-[#38bdf8] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </li>
          ))}
        </ul>
      </div>
    </motion.article>
  );
}

export default function ActivitiesPage() {
  const { t, locale } = useLocale();
  const { hash } = useLocation();
  const headingReveal = useRevealOnce<HTMLDivElement>();

  useEffect(() => {
    if (!hash) return;
    const el = document.getElementById(hash.slice(1));
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [hash]);

  return (
    <>
      <PageIntro
        eyebrow={t("activitiesNav").toUpperCase()}
        title={t("activitiesTitle")}
        description={t("activitiesDesc")}
      />

      <section className="surface-page water-texture py-16 md:py-24">
        <div className="container-shell">
          {/* Section heading reveal */}
          <motion.div
            ref={headingReveal.ref}
            initial="hidden"
            animate={headingReveal.visible ? "visible" : "hidden"}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.12 } },
            }}
            className="mb-12 max-w-3xl"
          >
            <motion.span
              variants={{
                hidden: { opacity: 0, y: 14 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.5, ease: EASE_OUT_EXPO },
                },
              }}
              className="inline-flex items-center gap-2 font-mono-tech text-[11px] font-bold uppercase tracking-[0.16em] text-[#38bdf8]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#38bdf8]" />
              {t("ourAreas")}
            </motion.span>

            <motion.h2
              variants={{
                hidden: { opacity: 0, y: 22 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.65, ease: EASE_OUT_EXPO },
                },
              }}
              className="mt-4 font-display text-[clamp(28px,3.6vw,44px)] font-extrabold leading-[1.1] tracking-[-0.035em] text-[#f2f7fc]"
            >
              {t("sectionTitlePrefix")}
              <span className="text-[#38bdf8]">{t("sectionTitleAccent")}</span>
            </motion.h2>

            <motion.p
              variants={{
                hidden: { opacity: 0, y: 16 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.55, ease: EASE_OUT_EXPO },
                },
              }}
              className="mt-4 text-[15px] leading-relaxed text-[#a9bccf]"
            >
              {t("activitiesDesc")}
            </motion.p>
          </motion.div>

          <div className="grid gap-8">
            {activityGroups.map((group, index) => (
              <ActivityCard
                key={group.slug}
                group={group}
                index={index}
                locale={locale}
                areaLabel={t("areaLabel")}
              />
            ))}
          </div>

          {/* Legal note reveal */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: 0.1, ease: EASE_OUT_EXPO }}
            className="mt-12 flex items-start gap-4 rounded-2xl border border-[#38bdf8]/25 bg-[#0d1e36]/60 p-6 md:p-8"
          >
            <Info size={20} className="mt-0.5 shrink-0 text-[#38bdf8]" />
            <div>
              <strong className="font-display text-[14px] font-bold text-[#f2f7fc]">
                {t("legal")}
              </strong>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#a9bccf]">
                {t("legalActivitiesText")}
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
