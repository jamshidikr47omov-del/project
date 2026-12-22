import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Droplets,
  Zap,
  Microscope,
  Factory,
  Wrench,
  Building2,
  Compass,
  MoveUpRight,
  CheckCircle2,
} from "lucide-react";

import {
  company,
  activityGroups,
  engineeringShowcase,
} from "@/lib/company";
import { useLocale } from "@/lib/i18n";
import { Reveal } from "@/components/motion-primitives";
import { SmartImage } from "@/components/smart-image";
import { useWaveNavigate } from "@/components/wave-transition";

const domainIcons = [Droplets, Zap, Microscope, Factory, Wrench, Building2];

export default function HomePage() {
  const { t, locale } = useLocale();
  const waveNavigate = useWaveNavigate();

  const linkProps = (to: string) => ({
    to,
    onClick: (e: { preventDefault: () => void }) => {
      e.preventDefault();
      waveNavigate(to);
    },
  });

  return (
    <>
      {/* 1. CINEMATIC HERO SECTION */}
      <section className="relative flex min-h-[calc(100vh-80px)] items-center overflow-hidden bg-[#040b16] text-white">
        <div className="pointer-events-none absolute inset-0">
          <img
            src="/images/hero-hydropower.jpg"
            alt="FERPI GIDRO PROJ Hydropower Engineering"
            className="h-full w-full object-cover object-center opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#040b16] via-[#040b16]/85 to-[#040b16]/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#040b16] via-transparent to-[#040b16]/50" />
          <div className="bg-engineering-grid absolute inset-0 opacity-45" />
          <div className="absolute -left-24 top-1/4 h-96 w-96 rounded-full bg-[#0095ff]/20 blur-[140px]" />
        </div>

        <div className="container-shell relative py-16 md:py-24 lg:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="inline-flex items-center gap-2.5 rounded-full border border-[#38bdf8]/30 bg-[#0095ff]/10 px-4 py-1.5 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.16em] text-[#38bdf8] backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-[#38bdf8] shadow-[0_0_10px_#38bdf8]" />
                {t("eyebrow")}
              </span>

              <h1 className="mt-7 font-display text-[clamp(38px,5.1vw,70px)] font-extrabold leading-[1.03] tracking-[-0.04em] text-white">
                {t("heroTitlePrefix")}
                <span className="bg-gradient-to-r from-[#38bdf8] via-[#00a8ff] to-[#60a5fa] bg-clip-text text-transparent">
                  {t("heroTitleAccent")}
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-[16px] leading-[1.75] text-[#b4c5d6] md:text-[17px]">
                {t("heroDesc")}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  {...linkProps("/activities")}
                  className="group inline-flex items-center gap-2.5 rounded-xl bg-[#0095ff] px-6 py-3.5 text-[14px] font-semibold text-white shadow-[0_0_30px_rgba(0,149,255,0.4)] transition-all hover:bg-[#0080e0] hover:shadow-[0_0_40px_rgba(0,149,255,0.6)]"
                >
                  {t("activitiesBtn")}
                  <ArrowUpRight
                    size={17}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>

                <Link
                  {...linkProps("/about")}
                  className="group inline-flex items-center gap-2.5 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-[14px] font-semibold text-white backdrop-blur-md transition-all hover:border-white/30 hover:bg-white/10"
                >
                  {t("aboutBtn")}
                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </div>

              <div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-white/12 pt-6 font-mono-tech text-[12px] text-[#8ea2b5]">
                <span className="inline-flex items-center gap-2">
                  <Compass size={14} className="text-[#38bdf8]" />
                  {t("location")}
                </span>
                <span className="hidden h-3.5 w-px bg-white/15 sm:inline-block" />
                <span>{t("spin")}</span>
                <span className="hidden h-3.5 w-px bg-white/15 sm:inline-block" />
                <span className="text-[#38bdf8]">{company.coordinates}</span>
              </div>
            </motion.div>

            {/* Hero Right Glassmorphic Engineering HUD */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 0.85,
                delay: 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative"
            >
              <div className="glass-dark relative overflow-hidden rounded-3xl p-7 shadow-[0_32px_90px_rgba(0,0,0,0.55)] md:p-9">
                <div className="flex items-center justify-between font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#8ea2b5]">
                  <span>{t("heroTelemetryTitle")}</span>
                  <span className="rounded-full border border-[#38bdf8]/30 bg-[#0095ff]/15 px-2.5 py-0.5 text-[#38bdf8]">
                    01 / 06
                  </span>
                </div>

                <div className="relative my-8 grid aspect-square max-h-[290px] w-full place-items-center mx-auto">
                  <div className="animate-orbit absolute inset-3 rounded-full border border-dashed border-[#38bdf8]/25" />
                  <div className="animate-orbit-reverse absolute inset-9 rounded-full border border-[#0095ff]/35" />
                  <div className="absolute inset-16 rounded-full bg-[#0095ff]/10 blur-xl" />

                  <div className="relative grid h-36 w-36 place-items-center rounded-full border border-[#38bdf8]/40 bg-gradient-to-br from-[#0f233d] to-[#040b16] shadow-[0_0_50px_rgba(0,149,255,0.3)]">
                    <div className="flex flex-col items-center gap-2">
                      <Droplets
                        size={46}
                        strokeWidth={1.35}
                        className="text-[#38bdf8]"
                      />
                      <span className="font-mono-tech text-[12px] font-semibold tracking-[0.3em] text-white">
                        FGP
                      </span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 border-t border-white/10 pt-5">
                  <div>
                    <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#7f95ab]">
                      {t("hudHydroLabel")}
                    </div>
                    <div className="mt-1 font-display text-[14px] font-bold text-white">
                      {t("hudHydroVal")}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#7f95ab]">
                      {t("hudSolarLabel")}
                    </div>
                    <div className="mt-1 font-display text-[14px] font-bold text-white">
                      {t("hudSolarVal")}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#7f95ab]">
                      {t("hudRdLabel")}
                    </div>
                    <div className="mt-1 font-display text-[14px] font-bold text-[#38bdf8]">
                      {t("hudRdVal")}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. STATS STRIP */}
      <section className="border-y border-white/10 bg-[#081426] text-white">
        <div className="container-shell grid grid-cols-2 divide-y divide-white/10 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
          <div className="py-7 pr-4 lg:px-6 lg:first:pl-0">
            <div className="font-display text-3xl font-extrabold tracking-tight text-white md:text-4xl">
              2025
            </div>
            <div className="mt-1.5 text-[12px] font-medium text-[#8ea2b5]">
              {t("statsYear")}
            </div>
          </div>
          <div className="py-7 pl-4 lg:px-6">
            <div className="font-display text-3xl font-extrabold tracking-tight text-[#38bdf8] md:text-4xl">
              06
            </div>
            <div className="mt-1.5 text-[12px] font-medium text-[#8ea2b5]">
              {t("statsGroups")}
            </div>
          </div>
          <div className="py-7 pr-4 lg:px-6">
            <div className="font-display text-3xl font-extrabold tracking-tight text-white md:text-4xl">
              5 mln
            </div>
            <div className="mt-1.5 text-[12px] font-medium text-[#8ea2b5]">
              {t("capital")}
            </div>
          </div>
          <div className="py-7 pl-4 lg:px-6 lg:last:pr-0">
            <div className="font-display text-3xl font-extrabold tracking-tight text-white md:text-4xl">
              FDTU
            </div>
            <div className="mt-1.5 text-[12px] font-medium text-[#8ea2b5]">
              {t("university")}
            </div>
          </div>
        </div>
      </section>

      {/* 3. CORE ENGINEERING CAPABILITIES */}
      <section className="surface-page water-texture relative py-20 md:py-28">
        <div className="container-shell">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <span className="inline-flex items-center gap-2 font-mono-tech text-[11px] font-bold uppercase tracking-[0.16em] text-[#38bdf8]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#38bdf8]" />
                  {t("ourAreas")}
                </span>
                <h2 className="mt-4 max-w-2xl font-display text-[clamp(30px,3.8vw,48px)] font-extrabold leading-[1.1] tracking-[-0.035em] text-[#f2f7fc]">
                  {t("sectionTitlePrefix")}
                  <span className="text-[#38bdf8]">
                    {t("sectionTitleAccent")}
                  </span>
                </h2>
              </div>

              <Link
                {...linkProps("/activities")}
                className="group inline-flex items-center gap-2 font-display text-[14px] font-bold text-[#cfe3f5] transition-colors hover:text-[#38bdf8]"
              >
                {t("allAreas")}
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {activityGroups.map((group, index) => {
              const Icon = domainIcons[index] ?? Droplets;

              return (
                <Reveal key={group.slug} delay={index * 0.05}>
                  <Link
                    {...linkProps(`/activities#${group.slug}`)}
                    className="surface-card surface-card-hover group relative flex h-full flex-col justify-between rounded-2xl p-7"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#0095ff]/15 text-[#38bdf8] transition-all duration-300 group-hover:bg-[#0095ff] group-hover:text-white group-hover:shadow-[0_0_24px_rgba(0,149,255,0.5)]">
                          <Icon size={22} strokeWidth={1.75} />
                        </span>
                        <span className="font-mono-tech text-[12px] font-semibold text-[#7f95ab] transition-colors group-hover:text-[#38bdf8]">
                          {group.code}
                        </span>
                      </div>

                      <h3 className="mt-6 font-display text-[20px] font-bold leading-snug tracking-[-0.02em] text-[#f2f7fc]">
                        {group.title[locale]}
                      </h3>

                      <p className="mt-3 text-[13.5px] leading-relaxed text-[#a9bccf]">
                        {group.summary[locale]}
                      </p>
                    </div>

                    <div className="mt-7 flex items-center justify-between border-t border-white/8 pt-4 text-[13px] font-semibold text-[#cfe3f5] transition-colors group-hover:text-[#38bdf8]">
                      <span>{t("exploreArea")}</span>
                      <ArrowUpRight
                        size={17}
                        className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. TECHNOLOGICAL & PROJECT SHOWCASE */}
      <section className="relative overflow-hidden bg-[#040b16] py-20 text-white md:py-28">
        <div className="bg-engineering-grid pointer-events-none absolute inset-0 opacity-40" />
        <div className="pointer-events-none absolute right-0 top-1/3 h-96 w-96 rounded-full bg-[#0095ff]/12 blur-[140px]" />

        <div className="container-shell relative">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <span className="inline-flex items-center gap-2 font-mono-tech text-[11px] font-bold uppercase tracking-[0.16em] text-[#38bdf8]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#38bdf8]" />
                  {t("showcaseEyebrow")}
                </span>
                <h2 className="mt-4 max-w-3xl font-display text-[clamp(30px,3.8vw,48px)] font-extrabold leading-[1.1] tracking-[-0.035em] text-white">
                  {t("showcaseTitlePrefix")}
                  <span className="text-[#38bdf8]">
                    {t("showcaseTitleAccent")}
                  </span>
                </h2>
              </div>
              <p className="max-w-md text-[14px] leading-relaxed text-[#9cb0c4]">
                {t("showcaseDesc")}
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {engineeringShowcase.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.08}>
                <Link
                  {...linkProps(item.href)}
                  className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#081426] transition-all duration-300 hover:-translate-y-1 hover:border-[#38bdf8]/40 hover:shadow-[0_24px_60px_rgba(0,149,255,0.16)]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0f233d]">
                    <SmartImage
                      src={item.image}
                      alt={item.title[locale]}
                      className="h-full w-full"
                      imgClassName="transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#081426] via-[#081426]/20 to-transparent" />
                    <div className="absolute left-4 top-4 rounded-lg border border-white/15 bg-[#040b16]/75 px-2.5 py-1 font-mono-tech text-[11px] font-semibold text-[#38bdf8] backdrop-blur-md">
                      {item.code}
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6 md:p-7">
                    <div>
                      <span className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.15em] text-[#38bdf8]">
                        {item.tag[locale]}
                      </span>
                      <h3 className="mt-2.5 font-display text-[20px] font-bold leading-snug text-white">
                        {item.title[locale]}
                      </h3>
                      <p className="mt-3 text-[13.5px] leading-relaxed text-[#9cb0c4]">
                        {item.description[locale]}
                      </p>
                    </div>

                    <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/10 pt-4">
                      {item.metrics.map((metric) => (
                        <div key={metric.value}>
                          <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#6f859b]">
                            {metric.label[locale]}
                          </div>
                          <div className="mt-0.5 font-display text-[13px] font-bold text-white">
                            {metric.value}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. UNIVERSITY SPIN-OFF & R&D BRIDGE */}
      <section className="surface-page relative py-20 md:py-28">
        <div className="container-shell">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <div className="surface-card relative overflow-hidden rounded-3xl shadow-[0_24px_70px_rgba(2,8,20,0.5)]">
                <div className="relative aspect-[16/11] w-full">
                  <img
                    src="/images/research-lab.jpg"
                    alt="Fergana State Technical University R&D Laboratory"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#040b16]/85 via-transparent to-transparent" />
                </div>
                <div className="glass-dark absolute bottom-5 left-5 right-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl p-4 text-white">
                  <div>
                    <div className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#38bdf8]">
                      {t("founder")}
                    </div>
                    <div className="mt-0.5 font-display text-[14px] font-bold">
                      {company.university[locale]}
                    </div>
                  </div>
                  <span className="rounded-lg bg-[#0095ff] px-3 py-1 font-mono-tech text-[11px] font-semibold">
                    2025
                  </span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <span className="inline-flex items-center gap-2 font-mono-tech text-[11px] font-bold uppercase tracking-[0.16em] text-[#38bdf8]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#38bdf8]" />
                {t("aboutEyebrow")}
              </span>

              <h2 className="mt-4 font-display text-[clamp(30px,3.6vw,44px)] font-extrabold leading-[1.12] tracking-[-0.035em] text-[#f2f7fc]">
                {t("aboutTitlePrefix")}
                <span className="text-[#38bdf8]">{t("aboutTitleAccent")}</span>
              </h2>

              <p className="mt-5 text-[15px] leading-[1.8] text-[#a9bccf]">
                {company.purpose[locale]}
              </p>

              <div className="mt-7 grid gap-3">
                {[
                  t("aboutBandPill1"),
                  t("aboutBandPill2"),
                  t("aboutBandPill3"),
                ].map((pill) => (
                  <div
                    key={pill}
                    className="surface-card flex items-center gap-3 rounded-xl px-4 py-3 text-[13.5px] font-semibold text-[#e4eef8]"
                  >
                    <CheckCircle2
                      size={18}
                      className="shrink-0 text-[#38bdf8]"
                    />
                    <span>{pill}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <Link
                  {...linkProps("/about")}
                  className="group inline-flex items-center gap-2.5 rounded-xl bg-[#0095ff] px-6 py-3.5 text-[14px] font-semibold text-white transition-all hover:bg-[#0080e0]"
                >
                  {t("more")}
                  <MoveUpRight
                    size={16}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 6. CONTACT CTA SECTION */}
      <section className="surface-page border-t border-white/5 py-20 md:py-24">
        <div className="container-shell">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#081426] via-[#0b1f38] to-[#040b16] p-8 text-white shadow-[0_30px_90px_rgba(8,20,38,0.22)] md:p-14">
              <div className="bg-engineering-grid pointer-events-none absolute inset-0 opacity-45" />
              <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#0095ff]/25 blur-[110px]" />

              <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
                <div className="max-w-2xl">
                  <span className="inline-flex items-center gap-2 font-mono-tech text-[11px] font-bold uppercase tracking-[0.16em] text-[#38bdf8]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#38bdf8]" />
                    {t("collab")}
                  </span>
                  <h2 className="mt-4 font-display text-[clamp(28px,3.6vw,44px)] font-extrabold leading-[1.1] tracking-[-0.03em] text-white">
                    {t("collabTitlePrefix")}
                    <span className="text-[#38bdf8]">
                      {t("collabTitleAccent")}
                    </span>
                  </h2>
                  <p className="mt-4 text-[15px] leading-relaxed text-[#b4c5d6]">
                    {t("collabDesc")}
                  </p>
                </div>

                <Link
                  {...linkProps("/contact")}
                  className="group inline-flex shrink-0 items-center justify-center gap-2.5 rounded-xl bg-[#0095ff] px-7 py-4 text-[14px] font-semibold text-white shadow-[0_0_30px_rgba(0,149,255,0.4)] transition-all hover:bg-[#0080e0] hover:shadow-[0_0_40px_rgba(0,149,255,0.6)]"
                >
                  {t("contactBtn")}
                  <ArrowUpRight
                    size={17}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
