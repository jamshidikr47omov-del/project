import { MapPin, ArrowUpRight, Mail, Compass, Clock } from "lucide-react";
import { PageIntro } from "@/components/page-intro";
import { Reveal } from "@/components/motion-primitives";
import { company } from "@/lib/company";
import { useLocale } from "@/lib/i18n";

export default function ContactPage() {
  const { t, locale } = useLocale();
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    company.address.uz
  )}`;

  return (
    <>
      <PageIntro
        eyebrow={t("contactNav").toUpperCase()}
        title={t("contactTitle")}
        description={t("contactDesc")}
      />

      <section className="surface-page water-texture py-16 md:py-24">
        <div className="container-shell">
          <div className="grid gap-6 lg:grid-cols-2">
            <Reveal>
              <div className="surface-card flex h-full flex-col justify-between rounded-2xl p-8 md:p-10">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[#0095ff]/15 text-[#38bdf8]">
                      <MapPin size={24} />
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono-tech text-[11px] text-[#a9bccf]">
                      <Compass size={13} className="text-[#38bdf8]" />
                      {company.coordinates}
                    </span>
                  </div>

                  <span className="mt-7 block font-mono-tech text-[11px] font-bold uppercase tracking-[0.15em] text-[#38bdf8]">
                    {t("address")}
                  </span>
                  <h2 className="mt-2 font-display text-[26px] font-extrabold tracking-[-0.025em] text-[#f2f7fc] md:text-[30px]">
                    {t("city")}
                  </h2>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#a9bccf]">
                    {company.address[locale]}
                  </p>
                </div>

                <div className="mt-8">
                  <a
                    href={mapUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-2.5 rounded-xl bg-[#0095ff] px-6 py-3.5 text-[14px] font-semibold text-white shadow-[0_0_24px_rgba(0,149,255,0.28)] transition-all hover:bg-[#0080e0]"
                  >
                    {t("map")}
                    <ArrowUpRight
                      size={17}
                      className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#081426] p-8 text-white shadow-[0_24px_70px_rgba(8,20,38,0.16)] md:p-10">
                <div>
                  <span className="grid h-14 w-14 place-items-center rounded-2xl border border-[#38bdf8]/25 bg-[#0095ff]/15 text-[#38bdf8]">
                    <Mail size={24} />
                  </span>

                  <span className="mt-7 block font-mono-tech text-[11px] font-bold uppercase tracking-[0.15em] text-[#38bdf8]">
                    {t("inquiry")}
                  </span>
                  <h2 className="mt-2 font-display text-[26px] font-extrabold tracking-[-0.025em] text-white md:text-[30px]">
                    {t("officialChannels")}
                  </h2>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#9cb0c4]">
                    {t("contactMissing")}
                  </p>
                </div>

                <div className="mt-8 flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-5 text-[13px] leading-relaxed text-[#b4c5d6]">
                  <Clock size={17} className="mt-0.5 shrink-0 text-[#38bdf8]" />
                  <span>{t("contactPendingNote")}</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
