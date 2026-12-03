"use client";

const GOLD = "#F5A623";

function DiamondMarker() {
  return (
    <span
      aria-hidden="true"
      className="relative top-[-1px] h-[7px] w-[7px] shrink-0 rotate-45 rounded-[1px] bg-[#F5A623] shadow-[0_0_10px_rgba(245,166,35,0.3)]"
    />
  );
}

function ArrowRight() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-[19px] w-[19px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 12h16" />
      <path d="m13 5 7 7-7 7" />
    </svg>
  );
}

export default function ContactCTASection() {
  return (
    <section className="bg-white px-4 py-9 sm:px-8 sm:py-14 lg:px-12 lg:py-16">
      <div className="relative mx-auto max-w-[1440px] overflow-hidden rounded-[12px] border border-[#13243A]/10 bg-[#020D19] text-white shadow-[0_14px_40px_rgba(2,13,25,0.12)] sm:rounded-[14px]">
        {/* Background atmosphere */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 88% 50%, rgba(245,166,35,0.13) 0%, rgba(2,13,25,0) 38%), linear-gradient(110deg, #020D19 0%, #07182A 100%)",
          }}
        />

        {/* Decorative rings */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-[190px] top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full border border-[#F5A623]/[0.10] transition-transform duration-[1200ms] ease-out group-hover:scale-105 sm:-right-[130px] sm:h-[540px] sm:w-[540px] lg:h-[610px] lg:w-[610px]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-[125px] top-1/2 h-[310px] w-[310px] -translate-y-1/2 rounded-full border border-[#F5A623]/[0.13] sm:-right-[65px] sm:h-[420px] sm:w-[420px] lg:h-[480px] lg:w-[480px]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-[65px] top-1/2 h-[200px] w-[200px] -translate-y-1/2 rounded-full border border-[#F5A623]/[0.16] sm:right-0 sm:h-[300px] sm:w-[300px] lg:right-[15px] lg:h-[340px] lg:w-[340px]"
        />

        {/* Soft gold light */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[13%] top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-[#F5A623] shadow-[0_0_18px_6px_rgba(245,166,35,0.28)]"
        />

        {/* Main content */}
        <div className="relative z-10 grid items-center gap-8 px-6 py-9 sm:px-10 sm:py-11 lg:grid-cols-[1.1fr_0.9fr] lg:gap-0 lg:px-14 lg:py-12 xl:px-[76px]">
          {/* Left content */}
          <div className="relative z-10 max-w-[620px]">
            <div className="flex items-center gap-3">
              <DiamondMarker />

              <p
                className="font-[var(--font-body)] text-[10px] font-semibold uppercase leading-none tracking-[0.2em] sm:text-[11px]"
                style={{ color: GOLD }}
              >
                Ready to Get Started?
              </p>
            </div>

            <h2 className="mt-5 font-heading text-[36px] font-semibold leading-[1.12] tracking-[-0.035em] text-white sm:text-[46px] lg:text-[50px] xl:text-[54px]">
              Let’s Build a Stronger
              <br className="hidden sm:block" />
              <span className="sm:hidden"> </span>
              Future <span className="text-[#F5A623]">Together.</span>
            </h2>

            <p className="mt-4 max-w-[510px] font-[var(--font-body)] text-[13px] leading-[1.8] text-white/65 sm:mt-5 sm:text-[14px] lg:text-[15px]">
              Partner with Credoe Talent Solutions and turn your talent strategy
              into a competitive advantage.
            </p>
          </div>

          {/* Compact CTA area */}
          <div className="relative z-10 flex items-center border-t border-white/[0.12] pt-6 sm:pt-7 lg:min-h-[170px] lg:justify-center lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0 xl:pl-14">
            <div className="flex flex-col items-start gap-4">
              <p className="text-[9px] font-medium uppercase tracking-[0.19em] text-white/40">
                Start a Conversation
              </p>

              <a
                href="/contact"
                aria-label="Contact Credoe Talent Solutions"
                className="group inline-flex min-h-[54px] cursor-pointer items-center gap-4 rounded-full border border-[#F5A623]/55 bg-[#F5A623]/[0.08] py-1.5 pl-5 pr-2 text-white shadow-[0_5px_22px_rgba(0,0,0,0.12)] transition-all duration-300 hover:border-[#F5A623] hover:bg-[#F5A623]/[0.16] hover:shadow-[0_8px_30px_rgba(245,166,35,0.14)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623] focus-visible:ring-offset-4 focus-visible:ring-offset-[#020D19]"
              >
                <span className="text-[11px] font-bold uppercase tracking-[0.12em] sm:text-[12px]">
                  Let’s Connect
                </span>

                <span className="flex h-[39px] w-[39px] shrink-0 items-center justify-center rounded-full bg-[#F5A623] text-[#071426] shadow-[0_3px_12px_rgba(245,166,35,0.2)] transition-all duration-300 group-hover:scale-105 group-hover:shadow-[0_0_20px_rgba(245,166,35,0.32)]">
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    <ArrowRight />
                  </span>
                </span>
              </a>

              <p className="text-[10px] tracking-wide text-white/40">
                Let’s discuss what your organization needs next.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
