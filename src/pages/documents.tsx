import { FileText, ShieldCheck, Lock, Info } from "lucide-react";
import { PageIntro } from "@/components/page-intro";
import { Reveal } from "@/components/motion-primitives";
import { useLocale } from "@/lib/i18n";

export default function DocumentsPage() {
  const { t } = useLocale();

  return (
    <>
      <PageIntro
        eyebrow={t("documentsNav").toUpperCase()}
        title={t("documentsTitle")}
        description={t("documentsDesc")}
      />

      <section className="surface-page water-texture py-16 md:py-24">
        <div className="container-shell">
          <Reveal>
            <div className="surface-panel grid gap-8 rounded-2xl p-7 shadow-[0_18px_50px_rgba(2,8,20,0.4)] lg:grid-cols-[auto_1fr_0.75fr] lg:items-center md:p-10">
              <div className="grid h-16 w-16 place-items-center rounded-2xl bg-[#0095ff]/15 text-[#38bdf8]">
                <FileText size={30} strokeWidth={1.6} />
              </div>

              <div>
                <span className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.15em] text-[#38bdf8]">
                  {t("primaryDocEyebrow")}
                </span>
                <h2 className="mt-2 font-display text-[22px] font-extrabold tracking-[-0.02em] text-[#f2f7fc] md:text-[26px]">
                  {t("charter")}
                </h2>
                <p className="mt-2.5 max-w-xl text-[14px] leading-relaxed text-[#a9bccf]">
                  {t("documentNote")}
                </p>
                <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1 text-[12px] font-semibold text-emerald-300">
                  <ShieldCheck size={15} />
                  {t("documentSafe")}
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-5 text-[13px] leading-relaxed text-[#c3d3e2]">
                <Lock size={17} className="mt-0.5 shrink-0 text-[#38bdf8]" />
                <span>{t("documentPending")}</span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="mt-8 flex items-start gap-4 rounded-2xl border border-[#38bdf8]/25 bg-[#0d1e36]/60 p-6 md:p-8">
              <Info size={20} className="mt-0.5 shrink-0 text-[#38bdf8]" />
              <p className="text-[13.5px] leading-relaxed text-[#a9bccf]">
                {t("documentPrivacyNote")}
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
