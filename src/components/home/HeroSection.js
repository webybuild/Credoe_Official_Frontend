"use client";

import { useState } from "react";
import Image from "next/image";
import BookingCalendarModal from "../consultation/BookingCalendarModal";

const BRAND_GOLD = "#F5A623";

const stats = [
  { number: "500+", label: "Successful Placements", icon: "placements" },
  {
    number: "C-Suite",
    label: "Executive and Leadership Expertise",
    icon: "leadership",
  },
  { number: "20+", label: "Years of Experience", icon: "building" },
  { number: "Proven", label: "Track Record", icon: "chart" },
  {
    number: "Trusted By",
    label: "Organizations Across Industries",
    icon: "shield",
  },
];

function StatIcon({ type }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.3,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };

  return (
    <svg
      viewBox="0 0 48 48"
      className="h-8 w-8 shrink-0 text-[var(--brand-gold)] sm:h-12 sm:w-12"
      aria-hidden="true"
      {...common}
    >
      {type === "placements" && (
        <>
          <rect x="5" y="15" width="38" height="27" rx="3" />
          <path d="M17 15V10a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v5" />
          <path d="M5 25h38" />
          <path d="M20 25v4h8v-4" />
          <circle cx="35" cy="35" r="8" fill="#050A18" />
          <path d="m31.5 35 2.3 2.3 4.2-4.6" />
        </>
      )}

      {type === "leadership" && (
        <>
          <circle cx="24" cy="13" r="6" />
          <path d="M13 39v-5c0-7 5-11 11-11s11 4 11 11v5z" />
          <circle cx="8" cy="21" r="4" />
          <circle cx="40" cy="21" r="4" />
          <path d="M2 39v-4c0-5 2-8 7-9" />
          <path d="M46 39v-4c0-5-2-8-7-9" />
        </>
      )}

      {type === "building" && (
        <path d="M5 43h38M10 43V12h28v31M17 19h4m6 0h4m-14 8h4m6 0h4m-14 8h4m6 0h4M20 12V5h8v7" />
      )}

      {type === "chart" && (
        <>
          <path d="M5 5v38h39" />
          <path d="m8 32 10-9 8 5 13-17" />
          <path d="m31 11 8 0 0 8" />
        </>
      )}

      {type === "shield" && (
        <>
          <path d="M24 3 42 10v13c0 11-7 18-18 22C13 41 6 34 6 23V10z" />
          <path d="m15 24 6 6 12-13" />
        </>
      )}
    </svg>
  );
}

function ArrowRight() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 12h16" />
      <path d="m13 5 7 7-7 7" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-[18px] w-[18px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3.5" y="5" width="17" height="16" rx="2" />
      <path d="M7.5 3.5V7M16.5 3.5V7M3.5 9.5H20.5" />
      <path d="M8 13h.01M12 13h.01M16 13h.01M8 17h.01M12 17h.01" />
    </svg>
  );
}

export default function HeroSection() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  return (
    <>
      {/* HERO SECTION */}
      <section
        className="relative isolate min-h-0 overflow-hidden lg:h-[min(780px,84vh)] lg:min-h-[680px]"
        style={{ "--brand-gold": BRAND_GOLD }}
      >
        {/* Background image */}
        <Image
          src="/images/bg-hero.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="absolute inset-0 -z-30 object-cover object-center"
        />

        {/* Dark overlay */}
        <div className="absolute inset-0 -z-20 bg-gradient-to-r from-[#05070B]/95 via-[#071020]/80 to-[#100D0B]/60" />
        <div className="absolute inset-0 -z-10 bg-[#050A18]/20" />

        {/* Gold decorative circles, desktop only */}
        <div className="pointer-events-none absolute -right-[120px] top-[108px] -z-10 hidden h-[700px] w-[700px] rounded-full border border-[color:var(--brand-gold)]/35 sm:-right-[60px] lg:right-[-50px] lg:top-[108px] lg:block lg:h-[700px] lg:w-[700px]" />

        <div className="pointer-events-none absolute -right-[50px] top-[178px] -z-10 hidden h-[560px] w-[560px] rounded-full border border-[color:var(--brand-gold)]/25 sm:right-[10px] lg:right-[20px] lg:top-[178px] lg:block lg:h-[560px] lg:w-[560px]" />

        {/* Hero content */}
        <div className="relative mx-auto flex max-w-[1800px] flex-col items-stretch px-6 pb-0 pt-32 sm:px-10 sm:pt-36 lg:h-full lg:flex-row lg:items-center lg:px-16 lg:pb-12 lg:pt-36 xl:pt-40">
          {/* Left content */}
          <div className="relative z-20 w-full max-w-[600px] lg:w-[52%] lg:pb-4">
            {/* Premium brand eyebrow */}
            <div className="mb-5 flex items-center gap-3 sm:mb-7">
              <span
                aria-hidden="true"
                className="h-[7px] w-[7px] shrink-0 rotate-45 rounded-[1px] bg-[var(--brand-gold)] shadow-[0_0_10px_rgba(245,166,35,0.35)]"
              />

              <p className="text-[9px] font-semibold uppercase leading-none tracking-[0.19em] text-[var(--brand-gold)] sm:text-[11px] sm:tracking-[0.23em]">
                Right Talent. Real Leaders. Remarkable Results.
              </p>
            </div>

            {/* Original main heading restored */}
            <h1 className="max-w-[610px] font-serif text-[37px] font-semibold leading-[1.12] tracking-[0.005em] sm:text-5xl lg:text-[52px] lg:tracking-[0.01em] xl:text-[54px]">
              Connecting
              <br className="hidden sm:block" /> Exceptional Talent
              <br className="hidden sm:block" /> with{" "}
              <span className="text-[var(--brand-gold)]">Extraordinary</span>
              <br className="hidden sm:block" /> Organizations.
            </h1>

            <div className="mt-5 h-px w-16 bg-[var(--brand-gold)]/80 sm:mt-6 sm:w-20" />

            {/* Supporting text */}
            <p className="mt-5 max-w-[540px] text-[13px] leading-[24px] tracking-[0.01em] text-gray-200 sm:text-base sm:leading-[29px] sm:tracking-[0.015em]">
              Executive search and talent advisory for organizations building
              stronger leadership teams.
            </p>

            {/* CTA buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-3 sm:mt-8 sm:gap-4">
              {/* Primary booking button */}
              <button
                type="button"
                onClick={() => setIsBookingModalOpen(true)}
                className="group relative inline-flex min-h-[54px] w-full max-w-[310px] cursor-pointer items-center justify-center gap-4 overflow-hidden rounded-md border border-[#FFD078]/60 bg-gradient-to-b from-[#FFBB42] to-[#F5A623] px-6 text-[11px] font-bold tracking-[0.12em] text-[#071426] shadow-[0_8px_28px_rgba(245,166,35,0.22),inset_0_1px_0_rgba(255,255,255,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#FFE0A3] hover:from-[#FFD078] hover:to-[#F5A623] hover:shadow-[0_12px_34px_rgba(245,166,35,0.3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623] focus-visible:ring-offset-2 focus-visible:ring-offset-[#071020] sm:w-auto sm:min-w-[285px]"
              >
                <span className="whitespace-nowrap">
                  SCHEDULE A CONSULTATION
                </span>

                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#071426]/20 bg-[#071426]/[0.06] transition-colors duration-300 group-hover:bg-[#071426]/10">
                  <CalendarIcon />
                </span>
              </button>

              {/* Secondary button */}
              <a
                href="/about"
                className="group inline-flex min-h-[54px] w-full max-w-[310px] cursor-pointer items-center justify-center gap-3 rounded-md border border-white/30 bg-white/[0.035] px-6 text-[11px] font-semibold tracking-[0.12em] text-white backdrop-blur-sm transition-all duration-300 hover:border-[var(--brand-gold)]/70 hover:bg-white/[0.08] hover:text-[var(--brand-gold)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-gold)] focus-visible:ring-offset-2 focus-visible:ring-offset-[#071020] sm:w-auto sm:min-w-[210px]"
              >
                ABOUT CREDOE
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  <ArrowRight />
                </span>
              </a>
            </div>
          </div>

          {/* Mobile and tablet founder presentation */}
          <div className="relative -mx-6 mt-3 h-[270px] w-[calc(100%+3rem)] overflow-hidden sm:-mx-10 sm:mt-5 sm:h-[350px] sm:w-[calc(100%+5rem)] lg:hidden">
            {/* Existing subtle glow */}
            <div
              className="pointer-events-none absolute bottom-0 right-0 h-[90%] w-[85%]"
              style={{
                background: `radial-gradient(ellipse at 70% 70%, color-mix(in srgb, var(--brand-gold) 16%, transparent), transparent 68%)`,
              }}
            />

            {/* Andre's portrait */}
            <div
              className="absolute -bottom-[20px] right-0 h-[calc(100%+20px)] w-[290px] sm:w-[370px]"
              style={{
                WebkitMaskImage:
                  "linear-gradient(to bottom, black 0%, black 66%, rgba(0,0,0,0.85) 78%, transparent 100%)",
                maskImage:
                  "linear-gradient(to bottom, black 0%, black 66%, rgba(0,0,0,0.85) 78%, transparent 100%)",
              }}
            >
              <Image
                src="/images/AndreDyer2026c.png"
                alt="Andre Dyer, Founder and CEO of Credoe Talent"
                fill
                sizes="(max-width: 640px) 290px, 370px"
                className="object-contain object-right-bottom"
              />
            </div>

            {/* Existing bottom blend */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[65px] bg-gradient-to-t from-[#050A18] via-[#050A18]/65 to-transparent" />

            {/* Founder identity */}
            <div className="absolute bottom-5 left-6 z-10 sm:left-10">
              <div className="mb-2 h-px w-10 bg-[var(--brand-gold)]" />

              <p className="text-[9px] font-medium uppercase tracking-[0.2em] text-white/80">
                Andre Dyer
              </p>

              <p className="mt-1 text-[9px] uppercase tracking-[0.15em] text-[var(--brand-gold)]">
                Founder & CEO
              </p>
            </div>
          </div>

          {/* Desktop founder portrait */}
          <div className="pointer-events-none absolute -bottom-30 -right-16 z-10 hidden h-full w-[50%] lg:block">
            <Image
              src="/images/AndreDyer2026c.png"
              alt="Credoe Talent founder"
              fill
              priority
              sizes="(min-width: 1024px) 68vw, 0px"
              className="object-contain object-bottom lg:object-right"
            />
          </div>

          {/* Desktop founder signature */}
          <div className="pointer-events-none absolute bottom-0 right-4 z-20 hidden w-[280px] sm:block lg:bottom-10 lg:right-6 xl:right-8 2xl:right-10">
            <div
              className="absolute -inset-x-29 -inset-y-31 -z-10 blur-2xl"
              style={{
                background:
                  "linear-gradient(125deg, #00000000 5%, #050a18d1 40%, #050a18d1 65%, #000000 100%)",
              }}
            />

            <Image
              src="/images/AndreSign.png"
              alt="Andre Dyer signature"
              width={500}
              height={580}
              className="h-auto w-full object-contain"
            />

            <div className="mt-2 h-px w-[40%] bg-[var(--brand-gold)]/60" />

            <div className="mt-2 text-left text-sm tracking-[0.12em] text-white sm:text-base">
              FOUNDER &amp; CEO
            </div>
          </div>
        </div>
      </section>

      {/* Reusable booking modal */}
      <BookingCalendarModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
      />

      {/* STATISTICS BAR */}
      <section
        className="relative z-20 border-t border-white/10 bg-[#050A18]"
        style={{ "--brand-gold": BRAND_GOLD }}
      >
        <div className="mx-auto grid max-w-[1800px] grid-cols-2 gap-3 px-4 py-6 sm:gap-x-5 sm:gap-y-8 sm:px-10 sm:py-7 md:grid-cols-3 lg:grid-cols-5 lg:gap-5 lg:px-16 lg:py-7">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`
                flex min-h-[94px] min-w-0 items-center gap-3
                rounded-lg border border-white/[0.08]
                bg-white/[0.025] px-3 py-4
                sm:gap-4
                lg:min-h-0 lg:rounded-none lg:border-0
                lg:bg-transparent lg:p-0
                ${
                  index === 4
                    ? "col-span-2 mx-auto w-full max-w-[250px] justify-center md:col-span-1 md:max-w-none lg:col-span-1 lg:justify-start"
                    : ""
                }
              `}
            >
              <StatIcon type={stat.icon} />

              <div className="min-w-0">
                <h2 className="font-heading text-[21px] leading-tight text-white sm:text-[30px] lg:text-[29px] xl:text-[31px]">
                  {stat.number}
                </h2>

                <p className="mt-1 text-[9px] leading-[14px] tracking-wide text-gray-300 sm:text-xs">
                  {stat.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
