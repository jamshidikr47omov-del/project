import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useLocale } from "@/lib/i18n";
import { useWaveNavigate } from "@/components/wave-transition";

export default function NotFoundPage() {
  const { t } = useLocale();
  const waveNavigate = useWaveNavigate();

  return (
    <section className="relative flex min-h-[68vh] items-center overflow-hidden bg-[#040b16] py-24 text-white">
      <div className="bg-engineering-grid pointer-events-none absolute inset-0 opacity-50" />
      <div className="container-shell relative">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#38bdf8]/30 bg-[#0095ff]/10 px-3.5 py-1.5 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.16em] text-[#38bdf8]">
          {t("notFoundEyebrow")}
        </span>
        <h1 className="mt-6 max-w-2xl font-display text-[clamp(34px,5vw,56px)] font-extrabold leading-tight tracking-[-0.035em]">
          {t("notFoundTitle")}
        </h1>
        <p className="mt-4 max-w-lg text-[16px] text-[#9cb0c4]">
          {t("notFoundDesc")}
        </p>
        <div className="mt-8">
          <Link
            to="/"
            onClick={(e) => {
              e.preventDefault();
              waveNavigate("/");
            }}
            className="inline-flex items-center gap-2 rounded-xl bg-[#0095ff] px-6 py-3.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#0080e0]"
          >
            <ArrowLeft size={17} />
            {t("backHome")}
          </Link>
        </div>
      </div>
    </section>
  );
}
