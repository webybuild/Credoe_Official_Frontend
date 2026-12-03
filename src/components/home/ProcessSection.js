"use client";

const GOLD = "#F5A623";

const processSteps = [
  {
    number: "01",
    title: "Understand the Challenge",
    description:
      "Critical roles, unclear hiring needs, or leadership gaps? We understand your business, the position, and what success really looks like before starting the search.",
    outcome: "Clarity before the search",
    icon: "discover",
  },
  {
    number: "02",
    title: "Build the Right Strategy",
    description:
      "Stop wasting time on unsuitable candidates. We create a focused search strategy based on your requirements, company culture, and long-term business goals.",
    outcome: "A focused talent strategy",
    icon: "strategize",
  },
  {
    number: "03",
    title: "Find Exceptional Talent",
    description:
      "Access carefully identified professionals who bring the right experience, leadership ability, and cultural alignment, not just another résumé.",
    outcome: "Quality over quantity",
    icon: "deliver",
  },
  {
    number: "04",
    title: "Support Long-Term Success",
    description:
      "A successful hire is more than an accepted offer. We stay engaged beyond placement to help create lasting relationships and stronger teams.",
    outcome: "Partnership beyond placement",
    icon: "support",
  },
];

function ProcessIcon({ type }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };

  return (
    <svg
      viewBox="0 0 64 64"
      className="h-9 w-9 sm:h-10 sm:w-10"
      aria-hidden="true"
      {...common}
    >
      {type === "discover" && (
        <>
          <rect x="8" y="10" width="21" height="15" rx="2" />
          <path d="M14 25v5l5-5" />
          <rect x="35" y="10" width="21" height="15" rx="2" />
          <path d="M48 25v5l-5-5" />
          <path d="M14 17h3m5 0h2m16 0h3m5 0h2" />
          <circle cx="20" cy="39" r="5" />
          <circle cx="32" cy="37" r="5" />
          <circle cx="44" cy="39" r="5" />
          <path d="M10 53c0-6 4-9 10-9m24 0c6 0 10 3 10 9v2H10z" />
          <path d="M22 55v-3m20 3v-3" />
          <path d="M23 48c1-5 4-7 9-7s8 2 9 7" />
        </>
      )}

      {type === "strategize" && (
        <>
          <circle cx="28" cy="27" r="18" />
          <circle cx="28" cy="21" r="5" />
          <path d="M18 36c1-7 5-10 10-10s9 3 10 10" />
          <path d="m41 41 12 12" />
          <circle cx="43" cy="43" r="7" />
          <path d="m48 48 7 7" />
        </>
      )}

      {type === "deliver" && (
        <>
          <circle cx="32" cy="15" r="6" />
          <circle cx="17" cy="23" r="5" />
          <circle cx="47" cy="23" r="5" />
          <path d="M21 40c0-9 4-14 11-14s11 5 11 14" />
          <path d="M6 43c0-7 4-11 11-11 4 0 7 2 9 5" />
          <path d="M58 43c0-7-4-11-11-11-4 0-7 2-9 5" />
          <path d="M12 44h40v11H12z" />
          <path d="M27 44v11m10-11v11" />
          <path d="m10 12 3 2 4-1-2 4 1 4-4-2-4 2 1-4-2-4z" />
          <path d="m47 5 2 3 4 1-3 3-1 4-3-3-4 1 2-4-1-4z" />
        </>
      )}

      {type === "support" && (
        <>
          <path d="m7 23 9-11 13 8-8 13z" />
          <path d="m57 23-9-11-13 8 8 13z" />
          <path d="m19 29 9 10c2 2 5-1 3-3l-5-6" />
          <path d="m26 30 12 13c2 2 6-1 4-4l-9-11" />
          <path d="m34 29 10 10c2 2 5-1 3-3l-8-10" />
          <path d="m41 27 7 7c3 2 6-2 3-4L39 19" />
          <path d="m20 34-5 6c-2 3 2 6 4 3l5-5" />
          <path d="m27 39-5 6c-2 3 2 5 4 3l6-6" />
          <path d="m34 43-4 5c-2 2 2 5 4 2l5-5" />
        </>
      )}
    </svg>
  );
}

function GrowthIcon() {
  return (
    <svg
      viewBox="0 0 64 64"
      className="h-9 w-9"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M9 53h47" />
      <path d="M13 53V39h10v14" />
      <path d="M28 53V30h10v23" />
      <path d="M43 53V20h10v33" />
      <path d="m11 30 14-12 11 5L53 8" />
      <path d="M43 8h10v10" />
    </svg>
  );
}

function ArrowRight() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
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

function LockIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-3.5 w-3.5 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="5" y="10" width="14" height="11" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
      <path d="m11 15 1 1 2-3" />
    </svg>
  );
}

export default function ProcessSection() {
  return (
    <section
      id="our-process"
      className="relative isolate overflow-hidden bg-white text-[#07172B]"
    >
      {/* Background details */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 -z-10 h-[520px] w-[520px] rounded-full border border-[#F5A623]/[0.10]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 -z-10 h-[360px] w-[360px] rounded-full border border-[#F5A623]/[0.08]"
      />

      <div className="relative mx-auto max-w-[1450px] px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-[84px] xl:px-14">
        {/* Section heading */}
        <div className="grid grid-cols-1 items-end gap-6 border-b border-[#07172B]/[0.10] pb-8 sm:pb-9 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          <div className="max-w-[740px]">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-[7px] w-[7px] shrink-0 rotate-45 rounded-[1px] bg-[#F5A623]"
              />

              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D9941E] sm:text-[11px]">
                A Better Way to Hire
              </p>
            </div>

            <h2 className="mt-5 font-heading text-[36px] font-semibold leading-[1.12] tracking-[-0.035em] text-[#0C1F43] sm:text-[46px] lg:text-[50px] xl:text-[54px]">
              The right people.
              <br className="hidden sm:block" />
              <span className="text-[#F5A623]">The right impact.</span>
            </h2>

            <div className="mt-5 h-[2px] w-12 bg-[#F5A623]" />
          </div>

          <div className="max-w-[510px] lg:justify-self-end lg:pb-1">
            <p className="text-[14px] leading-[1.85] text-[#626E7C] sm:text-[15px]">
              Hiring the wrong person costs more than time. It affects
              performance, team morale, and business momentum. Credoe helps
              organizations find exceptional talent through a thoughtful,
              relationship-led search process.
            </p>

            <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.13em] text-[#0C1F43]/65">
              A strategic partner, not just another recruiter.
            </p>
          </div>
        </div>

        {/* Client challenges */}
        <div className="mb-5 mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 sm:mt-10">
          <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#D9941E]">
            Built around your challenges
          </span>

          <span className="hidden h-px w-8 bg-[#F5A623]/60 sm:block" />

          <p className="text-[11px] text-[#68727E] sm:text-[12px]">
            Hard-to-fill roles
            <span className="mx-2 text-[#F5A623]">•</span>
            Hiring delays
            <span className="mx-2 text-[#F5A623]">•</span>
            Leadership gaps
            <span className="mx-2 text-[#F5A623]">•</span>
            Poor culture fit
          </p>
        </div>

        {/* Four-step process */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {processSteps.map((step) => (
            <article
              key={step.number}
              className="group relative flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-[0_6px_24px_rgba(7,23,43,0.035)] transition-all duration-300 hover:-translate-y-1 hover:border-[#F5A623]/60 hover:shadow-[0_16px_35px_rgba(7,23,43,0.08)] sm:p-6 lg:p-5 xl:p-6"
            >
              {/* Card top */}
              <div className="flex items-center justify-between">
                <div className="flex h-[58px] w-[58px] items-center justify-center rounded-full border border-[#F5A623]/20 bg-[#F5A623]/[0.08] text-[#D9941E] transition-colors duration-300 group-hover:border-[#F5A623]/50 group-hover:bg-[#F5A623]/[0.14]">
                  <ProcessIcon type={step.icon} />
                </div>

                <span className="font-heading text-[26px] font-medium leading-none text-[#F5A623]/45 transition-colors duration-300 group-hover:text-[#F5A623]">
                  {step.number}
                </span>
              </div>

              {/* Card content */}
              <div className="mt-6 flex flex-1 flex-col">
                <h3 className="min-h-[52px] font-heading text-[21px] font-semibold leading-[1.25] tracking-[-0.025em] text-[#07172B] sm:text-[22px]">
                  {step.title}
                </h3>

                <div className="mt-3 h-[2px] w-9 bg-[#F5A623] transition-all duration-300 group-hover:w-14" />

                <p className="mt-4 flex-1 text-[12px] leading-[1.85] text-[#68727E] sm:text-[13px]">
                  {step.description}
                </p>

                {/* Outcome */}
                <div className="mt-5 border-t border-[#07172B]/[0.08] pt-4">
                  <p className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.12em] text-[#0C1F43]/75">
                    <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[#F5A623]" />
                    {step.outcome}
                  </p>
                </div>
              </div>

              {/* Bottom accent */}
              <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#F5A623] transition-all duration-300 group-hover:w-full" />
            </article>
          ))}
        </div>

        {/* Closing CTA */}
        <div className="relative mt-7 overflow-hidden rounded-xl bg-[#07172B] px-5 py-7 shadow-[0_14px_38px_rgba(7,23,43,0.12)] sm:px-7 lg:mt-9 lg:px-9 lg:py-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-36 h-[320px] w-[320px] rounded-full border border-white/[0.07]"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -top-28 h-[230px] w-[230px] rounded-full border border-[#F5A623]/[0.12]"
          />

          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-4 sm:items-center sm:gap-5">
              <div className="flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-full border border-[#F5A623]/40 bg-white/[0.04] text-[#F5A623] sm:h-[62px] sm:w-[62px]">
                <GrowthIcon />
              </div>

              <div className="min-w-0">
                <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#F5A623]">
                  Your next great hire starts here
                </p>

                <h3 className="mt-2 font-heading text-[21px] font-medium leading-tight tracking-[-0.025em] text-white sm:text-[25px] lg:text-[27px]">
                  Ready to solve your talent challenges?
                </h3>

                <p className="mt-2 max-w-[600px] text-[12px] leading-[1.75] text-white/55 sm:text-[13px]">
                  Let’s discuss the people your business needs to move forward
                  with confidence.
                </p>
              </div>
            </div>

            <div className="flex w-full shrink-0 flex-col items-start gap-3 sm:w-auto sm:flex-row sm:items-center lg:flex-col lg:items-end">
              <a
                href="/contact"
                className="group inline-flex min-h-[50px] w-full items-center justify-center gap-3 rounded-md border border-[#FFD078]/60 bg-gradient-to-b from-[#FFBB42] to-[#F5A623] px-5 text-[11px] font-bold uppercase tracking-[0.11em] text-[#071426] shadow-[0_8px_24px_rgba(245,166,35,0.16)] transition-all duration-300 hover:border-[#FFE0A3] hover:from-[#FFD078] hover:to-[#F5A623] hover:shadow-[0_12px_30px_rgba(245,166,35,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623] focus-visible:ring-offset-2 focus-visible:ring-offset-[#07172B] sm:w-auto sm:min-w-[190px]"
              >
                <span>Let’s Connect</span>

                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  <ArrowRight />
                </span>
              </a>

              <p className="flex items-center gap-1.5 text-[10px] text-white/45">
                <LockIcon />
                Your information is always confidential.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
