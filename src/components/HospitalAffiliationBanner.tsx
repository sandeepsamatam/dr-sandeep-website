import Image from "next/image";
import { Reveal } from "@/components/reveal";
import { SmartLink } from "@/components/SmartLink";
import { doctor } from "@/lib/site";
import { routePaths } from "@/lib/seo-pages";

type HospitalAffiliationBannerProps = {
  compact?: boolean;
};

export function HospitalAffiliationBanner({ compact = false }: HospitalAffiliationBannerProps) {
  return (
    <section
      aria-label="Hospital Affiliation"
      className={`mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${compact ? "pb-6" : "py-4 sm:py-6"}`}
    >
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] border border-brand-200/80 bg-gradient-to-br from-brand-900 via-brand-800 to-brand-700 p-6 text-white shadow-premium sm:p-8">
          <div className="medical-grid pointer-events-none absolute inset-0 opacity-15" />
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-brand-500/20 blur-3xl" />

          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <div className="flex shrink-0 items-center justify-center rounded-2xl border border-white/80 bg-white px-5 py-4 shadow-card">
                <Image
                  src={doctor.hospital.logo}
                  alt="HCG Hospitals official logo"
                  width={132}
                  height={90}
                  className="h-14 w-auto object-contain sm:h-16"
                />
              </div>

              <div className="min-w-0">
                <span className="inline-flex items-center rounded-full border border-accent-500/40 bg-accent-500/15 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.22em] text-accent-500">
                  Practice Location Update
                </span>
                <h2 className="mt-2 font-display text-2xl leading-tight text-white sm:text-3xl">
                  Now Consulting at {doctor.hospital.name}, {doctor.city}
                </h2>
                <p className="mt-1 text-sm font-medium text-brand-100">
                  {doctor.fullName} · {doctor.roleTitle} (Regd. No. {doctor.registrationNumber})
                </p>
                <p className="mt-2 text-sm leading-6 text-white/90">
                  <span className="font-semibold">{doctor.hospital.name}</span> ({doctor.hospital.unit})
                  <br className="hidden sm:inline" />{" "}
                  {doctor.hospital.addressLine}
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center">
              <SmartLink
                href={compact ? "#book-appointment-form" : routePaths.book}
                className="inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-full bg-white px-6 py-2.5 text-sm font-bold text-brand-900 shadow-card transition hover:bg-brand-50"
              >
                Book at HCG
              </SmartLink>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
