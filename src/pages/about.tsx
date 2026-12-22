import { Link } from "react-router-dom";
import { ArrowUpRight, Building, Landmark, ShieldCheck } from "lucide-react";
import { PageIntro } from "@/components/page-intro";
import { Reveal } from "@/components/motion-primitives";
import { company } from "@/lib/company";
import { useLocale } from "@/lib/i18n";
import { useWaveNavigate } from "@/components/wave-transition";

export default function AboutPage() {
  const { t, locale } = useLocale();
  const waveNavigate = useWaveNavigate();

  const introParagraphs =
    locale === "uz"
      ? [
          company.purpose.uz,
          "Jamiyat Farg‘ona davlat texnika universitetining spin-off kompaniyasi sifatida tashkil etilgan.",
          "Jamiyat o‘z faoliyatini O‘zbekiston Respublikasi qonunchiligi va ta’sis hujjatlariga muvofiq amalga oshiradi.",
        ]
      : locale === "ru"
        ? [
            company.purpose.ru,
            "Общество создано как спин-офф компания Ферганского государственного технического университета.",
            "Деятельность общества осуществляется в соответствии с законодательством Республики Узбекистан и учредительными документами.",
          ]
        : [
            company.purpose.en,
            "The company was established as an official spin-off enterprise of Fergana State Technical University.",
            "It operates in full compliance with the legislation of the Republic of Uzbekistan and its founding Charter.",
          ];

  const officialRecords = [
    { label: t("fullName"), value: company.legalName[locale] },
    { label: t("shortName"), value: company.shortName[locale] },
    { label: t("founder"), value: company.university[locale] },
    { label: t("capitalLabel"), value: company.registeredCapital[locale] },
    { label: t("term"), value: company.term[locale] },
    { label: t("charterResolutionLabel"), value: t("charterResolutionVal") },
    { label: t("address"), value: company.address[locale], fullSpan: true },
  ];

  return (
    <>
      <PageIntro
        eyebrow={t("aboutEyebrow")}
        title={t("aboutTitlePage")}
        description={t("aboutDesc")}
      />

      {/* Mission & Purpose */}
      <section className="surface-page water-texture py-20 md:py-28">
        <div className="container-shell">
          <div className="grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <Reveal>
              <span className="inline-flex items-center gap-2 font-mono-tech text-[11px] font-bold uppercase tracking-[0.16em] text-[#38bdf8]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#38bdf8]" />
                {t("goal")}
              </span>
              <h2 className="mt-4 font-display text-[clamp(30px,3.6vw,44px)] font-extrabold leading-[1.1] tracking-[-0.035em] text-[#f2f7fc]">
                {t("goalTitle")}
              </h2>

              <div className="surface-card relative mt-8 overflow-hidden rounded-2xl">
                <div className="relative aspect-[16/10] w-full">
                  <img
                    src="/images/research-lab.jpg"
                    alt="FERPI GIDRO PROJ Research Laboratory"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="grid gap-6">
              <div className="surface-panel rounded-2xl p-7 md:p-9">
                <div className="space-y-5 text-[15.5px] leading-[1.85] text-[#c3d3e2]">
                  {introParagraphs.map((paragraph, index) => (
                    <p
                      key={index}
                      className={
                        index === 0 ? "font-medium text-[#f2f7fc]" : ""
                      }
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="surface-card rounded-2xl p-5">
                  <Landmark size={20} className="text-[#38bdf8]" />
                  <div className="mt-3 font-display text-[15px] font-bold text-[#f2f7fc]">
                    {t("aboutCardSpinOff")}
                  </div>
                  <div className="mt-1 text-[12px] text-[#8ea2b5]">
                    {company.charterDate}
                  </div>
                </div>
                <div className="surface-card rounded-2xl p-5">
                  <Building size={20} className="text-[#38bdf8]" />
                  <div className="mt-3 font-display text-[15px] font-bold text-[#f2f7fc]">
                    {t("aboutCardDomains")}
                  </div>
                  <div className="mt-1 text-[12px] text-[#8ea2b5]">
                    {t("statsGroups")}
                  </div>
                </div>
                <div className="surface-card rounded-2xl p-5">
                  <ShieldCheck size={20} className="text-[#38bdf8]" />
                  <div className="mt-3 font-display text-[15px] font-bold text-[#f2f7fc]">
                    {t("aboutCardCountry")}
                  </div>
                  <div className="mt-1 text-[12px] text-[#8ea2b5]">
                    {t("location")}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Official Corporate Data */}
      <section className="surface-page border-t border-white/5 py-20 md:py-28">
        <div className="container-shell">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="inline-flex items-center gap-2 font-mono-tech text-[11px] font-bold uppercase tracking-[0.16em] text-[#38bdf8]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#38bdf8]" />
                  {t("official")}
                </span>
                <h2 className="mt-4 font-display text-[clamp(28px,3.4vw,42px)] font-extrabold tracking-[-0.03em] text-[#f2f7fc]">
                  {t("companyData")}
                </h2>
              </div>

              <Link
                to="/documents"
                onClick={(e) => {
                  e.preventDefault();
                  waveNavigate("/documents");
                }}
                className="group inline-flex items-center gap-2 font-display text-[14px] font-bold text-[#38bdf8] hover:text-[#7dd3fc]"
              >
                {t("documentsNav")}
                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="surface-panel mt-10 grid overflow-hidden rounded-2xl sm:grid-cols-2">
              {officialRecords.map((item) => (
                <div
                  key={item.label}
                  className={`border-b border-white/8 p-6 md:p-8 sm:odd:border-r ${
                    item.fullSpan ? "sm:col-span-2 sm:border-r-0" : ""
                  }`}
                >
                  <div className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.1em] text-[#7f95ab]">
                    {item.label}
                  </div>
                  <div className="mt-2.5 font-display text-[16px] font-bold leading-snug text-[#f2f7fc] md:text-[17px]">
                    {item.value}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
