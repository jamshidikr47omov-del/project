import { useState } from "react";
import { useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { useLocale, type Locale } from "@/lib/i18n";
import { useWaveNavigate } from "@/components/wave-transition";

const LOCALES: Locale[] = ["uz", "ru", "en"];

export function BrandLogo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-2 sm:gap-3">
      <span className="relative grid h-9 w-9 shrink-0 place-items-center overflow-hidden rounded-xl border border-[#38bdf8]/30 bg-gradient-to-br from-[#0f233d] to-[#040b16] shadow-[0_0_24px_rgba(0,149,255,0.22)] sm:h-10 sm:w-10">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="text-[#38bdf8]"
        >
          <path
            d="M12 2.5L20 7V17L12 21.5L4 17V7L12 2.5Z"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M12 6.5C14.2 9.2 15.5 11.1 15.5 13.1C15.5 15.05 13.93 16.6 12 16.6C10.07 16.6 8.5 15.05 8.5 13.1C8.5 11.1 9.8 9.2 12 6.5Z"
            fill="#0095ff"
            fillOpacity="0.35"
            stroke="#ffffff"
            strokeWidth="1.35"
          />
        </svg>
      </span>
      <span className="grid gap-0.5">
        <strong className="font-display text-[12px] font-extrabold tracking-[0.08em] text-white sm:text-[13px] sm:tracking-[0.12em]">
          FERPI GIDRO PROJ
        </strong>
        {!compact && (
          <small className="hidden font-mono-tech text-[10px] tracking-[0.06em] text-[#8ea2b5] sm:block">
            ENGINEERING · HYDROPOWER
          </small>
        )}
      </span>
    </span>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const waveNavigate = useWaveNavigate();
  const { locale, setLocale, t } = useLocale();

  const links = [
    { href: "/", label: t("home") },
    { href: "/about", label: t("aboutNav") },
    { href: "/activities", label: t("activitiesNav") },
    { href: "/documents", label: t("documentsNav") },
    { href: "/contact", label: t("contactNav") },
  ];

  const go = (href: string) => {
    setOpen(false);
    waveNavigate(href);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#040b16]/88 text-white backdrop-blur-xl">
      <div className="container-shell flex h-20 items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => go("/")}
          className="shrink-0 cursor-pointer transition-opacity hover:opacity-90"
          aria-label="FERPI GIDRO PROJ"
        >
          <BrandLogo />
        </button>

        <nav
          className="hidden items-center gap-1 lg:flex"
          aria-label="Main navigation"
        >
          {links.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <button
                key={item.href}
                type="button"
                onClick={() => go(item.href)}
                className={`relative cursor-pointer rounded-lg px-3.5 py-2 text-[13px] font-medium transition-colors ${
                  active
                    ? "text-white"
                    : "text-[#9cb0c4] hover:bg-white/5 hover:text-white"
                }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="absolute inset-x-3 -bottom-[21px] h-[2px] rounded-full bg-gradient-to-r from-[#0095ff] to-[#38bdf8]"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <div
            role="group"
            aria-label="Select language"
            className="flex items-center rounded-lg border border-white/12 bg-white/5 p-1"
          >
            {LOCALES.map((loc) => (
              <button
                key={loc}
                type="button"
                onClick={() => setLocale(loc)}
                aria-pressed={locale === loc}
                className={`cursor-pointer rounded-md px-2.5 py-1 font-mono-tech text-[11px] font-semibold uppercase tracking-wider transition-all ${
                  locale === loc
                    ? "bg-[#0095ff] text-white shadow-[0_0_12px_rgba(0,149,255,0.45)]"
                    : "text-[#8ea2b5] hover:text-white"
                }`}
              >
                {loc}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => go("/contact")}
            className="group inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#0095ff] px-4 py-2.5 text-[13px] font-semibold text-white shadow-[0_0_24px_rgba(0,149,255,0.3)] transition-all hover:bg-[#0080e0] hover:shadow-[0_0_32px_rgba(0,149,255,0.5)]"
          >
            {t("contactBtn")}
            <ArrowUpRight
              size={15}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <div
            role="group"
            aria-label="Select language"
            className="flex items-center rounded-lg border border-white/12 bg-white/5 p-0.5"
          >
            {LOCALES.map((loc) => (
              <button
                key={loc}
                type="button"
                onClick={() => setLocale(loc)}
                aria-pressed={locale === loc}
                className={`cursor-pointer rounded-md px-1.5 py-1 font-mono-tech text-[10px] font-semibold uppercase transition-all ${
                  locale === loc
                    ? "bg-[#0095ff] text-white"
                    : "text-[#8ea2b5] hover:text-white"
                }`}
              >
                {loc}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="grid h-9 w-9 cursor-pointer place-items-center rounded-lg border border-white/12 bg-white/5 text-white transition-colors hover:bg-white/10"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((prev) => !prev)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="overflow-hidden border-t border-white/10 bg-[#071222] lg:hidden"
            aria-label="Mobile navigation"
          >
            <div className="container-shell grid gap-1 py-4">
              {links.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <button
                    key={item.href}
                    type="button"
                    onClick={() => go(item.href)}
                    className={`flex cursor-pointer items-center justify-between rounded-lg px-3.5 py-3 text-[14px] font-medium transition-colors ${
                      active
                        ? "bg-[#0095ff]/15 text-[#38bdf8]"
                        : "text-[#c4d3e0] hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    {item.label}
                    <ArrowUpRight size={15} className="opacity-60" />
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => go("/contact")}
                className="mt-3 inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#0095ff] px-4 py-3 text-[14px] font-semibold text-white"
              >
                {t("contactBtn")}
                <ArrowUpRight size={16} />
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
