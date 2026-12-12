"use client";

import {
  ArrowRight,
  GraduationCap,
  Wallet,
  ShieldCheck,
  Image as ImageIcon,
} from "lucide-react";

import { countryImageSources } from "@/data/countryImageSources";


const highlights = [
  {
    icon: GraduationCap,
    title: "University options",
    subtitle: "Requirements and fees vary",
  },
  {
    icon: Wallet,
    title: "Scholarship guidance",
    subtitle: "Check annual regional calls",
  },
  {
    icon: ShieldCheck,
    title: "Visa preparation",
    subtitle: "No outcome guarantee",
  },
];

export default function HeroSection() {
  return () => window.clearTimeout(timer);
  }, []);
  return (
    <section
      id="home"
      className="relative flex min-h-0 items-center overflow-hidden bg-blue-50"
    >

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 md:py-20 lg:px-8">
        <div className="mx-auto max-w-4xl text-center flex flex-col items-center">
          <div className="mb-4 inline-flex md:mb-7 flex-wrap items-center justify-center gap-2 rounded-full border border-blue-100 bg-white/95 px-4 py-2 shadow-sm">
            <img
              src={countryImageSources.italy.flag}
              srcSet={countryImageSources.italy.flagSrcSet}
              sizes="20px"
              alt="Italy flag"
              className="h-5 w-5 rounded-full object-cover ring-1 ring-blue-200"
              width={countryImageSources.italy.flagWidth}
              height={countryImageSources.italy.flagHeight}
              loading="eager"
              fetchPriority="low"
              decoding="async"
            />
            <span className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-blue-900 sm:text-xs">
              Italy study guidance for Nepali students
            </span>
          </div>

          <h1 className="mb-4 text-balance text-3xl md:mb-7 md:text-4xl font-extrabold leading-[1.12] tracking-tight text-blue-900 [text-shadow:0_2px_20px_rgba(255,255,255,0.9)] sm:text-5xl lg:text-6xl">
            Study in Italy with{" "}
            <span className="text-brand-red">
              Kashyap Advisors
            </span>
          </h1>

          <p className="mx-auto mb-5 max-w-2xl text-balance text-sm md:mb-9 md:text-base font-medium leading-relaxed text-blue-800 [text-shadow:0_1px_12px_rgba(255,255,255,0.9)] sm:text-lg">
            Kashyap Advisors helps Nepali students research universities, prepare
            applications, understand regional scholarship calls, and organize
            visa documents. Requirements and decisions vary by institution and
            the relevant public authority.
          </p>

          <div className="mx-auto order-5 sm:order-none mb-0 mt-5 grid w-full max-w-3xl gap-2 sm:mb-10 sm:mt-0 sm:gap-3 sm:grid-cols-3">
            {highlights.map(({ icon: Icon, title, subtitle }) => (
              <div
                key={title}
                className="flex items-center gap-2.5 rounded-2xl border border-blue-100 bg-white/95 p-3 text-left shadow-[4px_4px_12px_rgba(59,130,246,0.08)]"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100">
                  <Icon size={19} className="text-blue-700" />
                </div>
                <div className="min-w-0">
                  <div className="break-words text-xs font-bold text-blue-900">
                    {title}
                  </div>
                  <div className="break-words text-[11px] font-medium text-blue-600">
                    {subtitle}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex w-full flex-col items-center justify-center gap-2 sm:w-auto sm:gap-4 sm:flex-row">
            <a
              href="https://tally.so/r/BzEERK"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-red px-6 py-3 text-base sm:px-8 sm:py-4 font-semibold text-white shadow-lg hover:bg-brand-red-dark hover:shadow-xl motion-safe:transition-all motion-safe:duration-300 motion-safe:hover:-translate-y-1 sm:w-auto"
            >
              <span>Start Your Italy Journey</span>
              <ArrowRight
                size={20}
                className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
              />
            </a>
            <a
              href="/guides/italy/"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-xl border-2 border-blue-600 bg-white/95 px-6 py-3 text-base sm:px-8 sm:py-4 font-semibold text-blue-700 hover:bg-blue-600 hover:text-white motion-safe:transition-all motion-safe:duration-300 motion-safe:hover:-translate-y-1 sm:w-auto"
            >
              <ImageIcon size={18} />
              <span>Explore Italy Study Guides</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
