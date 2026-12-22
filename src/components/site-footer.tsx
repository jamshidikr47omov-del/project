import { Link } from "react-router-dom";
import { MapPin, ArrowUpRight, Compass } from "lucide-react";
import { activityGroups, company } from "@/lib/company";
import { useLocale } from "@/lib/i18n";
import { BrandLogo } from "@/components/site-header";
import { useWaveNavigate } from "@/components/wave-transition";

export function SiteFooter() {
  const { t, locale } = useLocale();
  const waveNavigate = useWaveNavigate();
  const address = company.address[locale];
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    company.address.uz
  )}`;

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#040b16] text-white">
      <div className="bg-engineering-grid pointer-events-none absolute inset-0 opacity-40" />
      <div className="pointer-events-none absolute -top-24 left-1/2 h-48 w-[640px] -translate-x-1/2 rounded-full bg-[#0095ff]/12 blur-[110px]" />

      <div className="container-shell relative py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.35fr_0.75fr_1fr_1.15fr]">
          <div>
            <Link to="/" className="inline-block" onClick={(e) => { e.preventDefault(); waveNavigate("/"); }}>
              <BrandLogo />
            </Link>
            <p className="mt-5 max-w-xs text-[13px] leading-relaxed text-[#8ea2b5]">
              {t("footerNote")}
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 font-mono-tech text-[11px] text-[#38bdf8]">
              <Compass size={13} />
              <span>{company.coordinates}</span>
            </div>
          </div>

          <div>
            <p className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.14em] text-[#38bdf8]">
              {t("footerPages")}
            </p>
            <ul className="mt-5 grid gap-3 text-[13px] text-[#b9c8d6]">
              <li>
                <button
                  type="button"
                  onClick={() => waveNavigate("/")}
                  className="cursor-pointer transition-colors hover:text-white"
                >
                  {t("home")}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => waveNavigate("/about")}
                  className="cursor-pointer transition-colors hover:text-white"
                >
                  {t("aboutNav")}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => waveNavigate("/activities")}
                  className="cursor-pointer transition-colors hover:text-white"
                >
                  {t("activitiesNav")}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => waveNavigate("/documents")}
                  className="cursor-pointer transition-colors hover:text-white"
                >
                  {t("documentsNav")}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => waveNavigate("/contact")}
                  className="cursor-pointer transition-colors hover:text-white"
                >
                  {t("contactNav")}
                </button>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.14em] text-[#38bdf8]">
              {t("ourAreas")}
            </p>
            <ul className="mt-5 grid gap-3 text-[13px] text-[#b9c8d6]">
              {activityGroups.slice(0, 4).map((group) => (
                <li key={group.slug}>
                  <Link
                    to={`/activities#${group.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      waveNavigate(`/activities#${group.slug}`);
                    }}
                    className="transition-colors hover:text-white"
                  >
                    {group.title[locale]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.14em] text-[#38bdf8]">
              {t("address")}
            </p>
            <div className="mt-5 flex items-start gap-2.5 text-[13px] leading-relaxed text-[#b9c8d6]">
              <MapPin size={16} className="mt-0.5 shrink-0 text-[#38bdf8]" />
              <span>{address}</span>
            </div>
            <a
              href={mapUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 font-mono-tech text-[12px] font-medium text-[#38bdf8] transition-colors hover:text-white"
            >
              {t("map")}
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-[12px] text-[#6d8296] sm:flex-row sm:items-center">
          <span>
            © {new Date().getFullYear()} {company.shortName[locale]}
          </span>
          <span>{t("footerSource")}</span>
        </div>
      </div>
    </footer>
  );
}
