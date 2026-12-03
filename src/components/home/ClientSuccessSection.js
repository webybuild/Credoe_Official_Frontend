"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const GOLD = "#F5A623";
const SLIDE_DURATION = 6500;

const defaultTestimonials = [
  {
    quote:
      "Andre Dyer of Credoe Talent Solutions is an exceptional recruiting partner. His ability to attract top talent, understand business needs, and build lasting relationships has strengthened WC Bradley’s talent acquisition efforts. His professionalism, responsiveness, and commitment to excellence are unmatched.",
    shortQuote:
      "Andre Dyer of Credoe Talent Solutions is an exceptional recruiting partner. His ability to attract top talent, understand business needs, and build lasting relationships has strengthened WC Bradley’s talent acquisition efforts…",
    name: "A. Fair",
    role: "Sr. HR. Director, Talent, L&D",
    company: "W.C. Bradley",
  },
  {
    quote:
      "Andre invests in people. He took the time to truly understand me, and he does the same with every company he works with, from its culture to what each role requires. When I was deciding between two opportunities, he helped me see which one was the right fit. That trust has lasted long after the search, and he's still the first person I turn to for career advice.",
    shortQuote:
      "Andre invests in people. He took the time to truly understand me, and he does the same with every company he works with, from its culture to what each role requires…",
    name: "L. Raymond",
    role: "Enterprise Marketing & AI, Digital Executive",
    company: "Formerly Prudential, Bank of America",
  },
  {
    quote:
      "Andre Dyer is an exceptional recruiting partner who combines deep business insight, thoughtful candidate assessment, and genuine commitment to identifying leaders who align with organizational culture, strengthen teams, and deliver lasting business impact.",
    shortQuote:
      "Andre Dyer is an exceptional recruiting partner who combines deep business insight, thoughtful candidate assessment, and genuine commitment to identifying leaders who align with organizational culture…",
    name: "J. Meraz",
    role: "VP, Finance & Accounting",
    company: "W.C. Bradley",
  },
];

function formatNumber(number) {
  return String(number).padStart(2, "0");
}

function ArrowIcon({ direction = "right" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={`h-[17px] w-[17px] ${
        direction === "left" ? "rotate-180" : ""
      }`}
    >
      <path
        d="M5 12h14m-6-7 7 7-7 7"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function QuoteMark({ className = "h-10 w-10" }) {
  return (
    <svg
      viewBox="0 0 60 48"
      fill="currentColor"
      aria-hidden="true"
      className={className}
      style={{ color: GOLD }}
    >
      <path d="M4 23C4 9 12 2 27 0v9C19 11 15 16 15 23h12v25H3V24zm32 0C36 9 44 2 59 0v9c-8 2-12 7-12 14h12v25H35V24z" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-5 w-5">
      <path
        d="m6 6 12 12M18 6 6 18"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

/* Full testimonial modal */
function TestimonialModal({ testimonial, onClose }) {
  const closeButtonRef = useRef(null);

  useEffect(() => {
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKeyDown);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[100] flex cursor-pointer items-center justify-center overflow-y-auto bg-[#020914]/85 p-3 backdrop-blur-md sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="testimonial-modal-title"
        className="relative my-auto w-full max-w-[700px] cursor-auto overflow-hidden rounded-xl border border-white/[0.12] bg-[#08192B] shadow-[0_28px_100px_rgba(0,0,0,0.62)] sm:rounded-2xl"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-28 -top-28 h-80 w-80 rounded-full border border-[#F5A623]/10"
        />

        {/* Modal header */}
        <div className="relative flex items-center justify-between gap-4 border-b border-white/[0.08] px-5 py-5 sm:px-9 sm:py-6">
          <div>
            <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#F5A623] sm:text-[10px]">
              Client Testimonial
            </span>

            <h2
              id="testimonial-modal-title"
              className="mt-2 font-heading text-[22px] font-medium text-white sm:text-[29px]"
            >
              A Client Perspective
            </h2>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close testimonial"
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/15 text-white/70 transition-all duration-300 hover:border-[#F5A623] hover:bg-[#F5A623] hover:text-[#061426]"
          >
            <CloseIcon />
          </button>
        </div>

        {/* Modal content with custom scrollbar */}
        <div className="relative max-h-[65vh] overflow-y-auto overscroll-contain px-5 py-6 sm:px-9 sm:py-8 [scrollbar-width:thin] [scrollbar-color:#526579_#08192B] [&::-webkit-scrollbar]:w-[8px] [&::-webkit-scrollbar-track]:rounded-full [&::-webkit-scrollbar-track]:bg-[#08192B] [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:border-2 [&::-webkit-scrollbar-thumb]:border-solid [&::-webkit-scrollbar-thumb]:border-[#08192B] [&::-webkit-scrollbar-thumb]:bg-[#526579] [&::-webkit-scrollbar-thumb:hover]:bg-[#F5A623]">
          <QuoteMark className="h-9 w-10" />

          <blockquote className="mt-5">
            <p className="font-sans text-[15px] font-normal leading-[1.85] tracking-[0.005em] text-white/90 sm:text-[16px] sm:leading-[1.9]">
              “{testimonial.quote}”
            </p>
          </blockquote>

          <div className="mt-7 h-px w-10 bg-white/30" />

          <div className="mt-5">
            <p className="font-heading text-[19px] font-semibold leading-tight text-white sm:text-[22px]">
              {testimonial.company}
            </p>

            <div className="mt-4">
              <h3 className="font-heading text-[19px] font-medium text-white sm:text-[22px]">
                {testimonial.name}
              </h3>

              <p className="mt-1 text-[11px] leading-relaxed text-white/55 sm:text-[12px]">
                {testimonial.role}
              </p>
            </div>
          </div>
        </div>

        {/* Modal footer */}
        <div className="relative flex items-center justify-between border-t border-white/[0.08] px-5 py-4 sm:px-9">
          <span className="text-[8px] font-medium uppercase tracking-[0.17em] text-white/35 sm:text-[9px]">
            Credoe Talent Solutions
          </span>

          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer text-[10px] font-semibold uppercase tracking-[0.13em] text-[#F5A623] transition-colors hover:text-white sm:text-[11px]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

/* Testimonial transition */
function AnimatedTestimonial({ testimonial, slideDirection, onReadFull }) {
  const contentRef = useRef(null);

  useEffect(() => {
    const element = contentRef.current;

    if (!element || typeof element.animate !== "function") return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reducedMotion) return;

    const startX = slideDirection === "previous" ? -18 : 18;

    const animation = element.animate(
      [
        {
          opacity: 0,
          transform: `translate3d(${startX}px, 0, 0)`,
        },
        {
          opacity: 1,
          transform: "translate3d(0, 0, 0)",
        },
      ],
      {
        duration: 500,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        fill: "both",
      },
    );

    return () => animation.cancel();
  }, [testimonial, slideDirection]);

  return (
    <div ref={contentRef} className="relative">
      <div className="grid gap-7 lg:grid-cols-[minmax(0,1fr)_245px] lg:gap-11">
        {/* Short testimonial preview */}
        <div className="flex min-w-0 flex-col items-start">
          <QuoteMark className="mb-4 h-8 w-9 sm:mb-5 sm:h-9 sm:w-10" />

          <blockquote>
            <p className="max-w-[850px] font-sans text-[16px] font-normal leading-[1.8] tracking-[0.005em] text-[#172B46] sm:text-[18px] sm:leading-[1.8] lg:text-[19px]">
              “{testimonial.shortQuote || testimonial.quote}”
            </p>
          </blockquote>

          <button
            type="button"
            onClick={onReadFull}
            aria-label="Read full testimonial"
            className="group mt-6 inline-flex cursor-pointer items-center gap-2.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#A96C08] transition-colors duration-300 hover:text-[#07172B] sm:mt-7 sm:text-[11px]"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F5A623]/45 bg-[#F5A623]/[0.10] transition-all duration-300 group-hover:border-[#07172B] group-hover:bg-[#07172B] group-hover:text-white">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <circle
                  cx="12"
                  cy="12"
                  r="9"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
                <path
                  d="M12 11v5M12 8h.01"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            Read the full story
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              <ArrowIcon />
            </span>
          </button>
        </div>

        {/* Compact client signature */}
        <aside className="flex min-w-0 flex-col justify-center border-t border-[#E8EBF0] pt-6 lg:border-l lg:border-t-0 lg:pl-9 lg:pt-0">
          <span className="text-[8px] font-semibold uppercase tracking-[0.2em] text-[#B77912] sm:text-[9px]">
            Shared by
          </span>

          <h3 className="mt-2 font-heading text-[24px] font-semibold leading-tight text-[#0C1F43] sm:text-[27px]">
            {testimonial.name}
          </h3>

          <p className="mt-2 font-sans text-[11px] leading-[1.75] text-[#687586] sm:text-[12px]">
            {testimonial.role}
          </p>

          <div className="my-4 h-px w-10 bg-[#F5A623]/80" />

          <span className="text-[8px] font-semibold uppercase tracking-[0.18em] text-[#8993A1]">
            Organization
          </span>

          <p className="mt-2 break-words font-heading text-[18px] font-semibold leading-snug text-[#B77912] sm:text-[20px]">
            {testimonial.company}
          </p>
        </aside>
      </div>
    </div>
  );
}

export default function ClientSuccessSection({
  testimonials: testimonialItems = defaultTestimonials,
}) {
  const testimonials = Array.isArray(testimonialItems)
    ? testimonialItems.filter((item) => item && item.quote && item.name)
    : [];

  const [activeIndex, setActiveIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState("next");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const progressRef = useRef(null);

  const totalTestimonials = testimonials.length;

  // Keep the active index valid if CMS content changes.
  useEffect(() => {
    setActiveIndex((current) =>
      totalTestimonials === 0 ? 0 : current % totalTestimonials,
    );
  }, [totalTestimonials]);

  const closeModal = useCallback(() => {
    setIsModalOpen(false);
  }, []);

  const openModal = useCallback(() => {
    setIsModalOpen(true);
  }, []);

  const next = useCallback(() => {
    if (totalTestimonials <= 1) return;

    setSlideDirection("next");
    setActiveIndex((current) => (current + 1) % totalTestimonials);
  }, [totalTestimonials]);

  const previous = useCallback(() => {
    if (totalTestimonials <= 1) return;

    setSlideDirection("previous");
    setActiveIndex(
      (current) => (current - 1 + totalTestimonials) % totalTestimonials,
    );
  }, [totalTestimonials]);

  // Automatically change testimonials every 6.5 seconds.
  useEffect(() => {
    if (isModalOpen || totalTestimonials <= 1) {
      return undefined;
    }

    const timer = setTimeout(next, SLIDE_DURATION);

    return () => clearTimeout(timer);
  }, [activeIndex, isModalOpen, next, totalTestimonials]);

  // Animated autoplay progress.
  useEffect(() => {
    const bar = progressRef.current;

    if (!bar || typeof bar.animate !== "function") return undefined;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reducedMotion) {
      bar.style.transform = "scaleX(1)";
      return undefined;
    }

    const animation = bar.animate(
      [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }],
      {
        duration: SLIDE_DURATION,
        easing: "linear",
        fill: "forwards",
      },
    );

    if (isModalOpen) {
      animation.pause();
    }

    return () => animation.cancel();
  }, [activeIndex, isModalOpen]);

  if (totalTestimonials === 0) return null;

  const activeTestimonial = testimonials[activeIndex] || testimonials[0];

  return (
    <>
      <section
        id="testimonials"
        className="relative isolate overflow-hidden bg-[#061426] text-white"
      >
        {/* Subtle background atmosphere */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_50%,rgba(25,56,88,0.38),transparent_60%)]" />

          <div className="absolute -right-48 -top-64 h-[520px] w-[520px] rounded-full border border-white/[0.035] lg:h-[650px] lg:w-[650px]" />

          <div className="absolute -right-32 -top-48 h-[400px] w-[400px] rounded-full border border-[#F5A623]/[0.06] lg:h-[500px] lg:w-[500px]" />
        </div>

        <div className="mx-auto max-w-[1380px] px-5 py-10 sm:px-8 sm:py-12 lg:px-12 lg:py-14 xl:px-14">
          {/* Heading and navigation */}
          <header className="mb-7 flex flex-col justify-between gap-5 sm:mb-8 sm:flex-row sm:items-end lg:mb-9">
            <div className="max-w-[700px]">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="h-[7px] w-[7px] rotate-45 rounded-[1px] bg-[#F5A623] shadow-[0_0_10px_rgba(245,166,35,0.25)]"
                />

                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F5A623] sm:text-[11px]">
                  Client Success Stories
                </p>
              </div>

              <h2 className="mt-4 font-heading text-[32px] font-medium leading-[1.13] tracking-[-0.04em] text-white sm:text-[43px] lg:text-[49px]">
                The relationships
                <br className="hidden sm:block" /> behind the{" "}
                <span className="text-[#F5A623]">results.</span>
              </h2>
            </div>

            {/* Story navigation */}
            <div className="flex items-center justify-between gap-5 sm:justify-end sm:pb-1">
              <div className="flex items-center gap-3">
                <span className="font-heading text-[32px] leading-none tabular-nums text-[#F5A623] sm:text-[37px]">
                  {formatNumber(activeIndex + 1)}
                </span>

                <div>
                  <div className="mb-1 h-px w-8 bg-white/30" />
                  <span className="whitespace-nowrap text-[8px] font-medium uppercase tracking-[0.17em] text-white/45 sm:text-[9px]">
                    Of {formatNumber(totalTestimonials)} Stories
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={previous}
                  disabled={totalTestimonials <= 1}
                  aria-label="Previous testimonial"
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 text-white/65 transition-all duration-300 hover:border-[#F5A623] hover:bg-[#F5A623] hover:text-[#061426] disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <ArrowIcon direction="left" />
                </button>

                <button
                  type="button"
                  onClick={next}
                  disabled={totalTestimonials <= 1}
                  aria-label="Next testimonial"
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 text-white/65 transition-all duration-300 hover:border-[#F5A623] hover:bg-[#F5A623] hover:text-[#061426] disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <ArrowIcon />
                </button>
              </div>
            </div>
          </header>

          {/* White testimonial card */}
          <div className="relative overflow-hidden rounded-xl border border-[#E7EAF0] bg-white shadow-[0_24px_70px_rgba(0,0,0,0.20)] sm:rounded-2xl">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 h-full w-[3px] bg-gradient-to-b from-[#FFD078] via-[#F5A623] to-[#D9941E]"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-32 h-72 w-72 rounded-full border border-[#F5A623]/[0.07]"
            />

            <div className="relative px-5 py-7 sm:px-9 sm:py-9 lg:px-12 lg:py-10">
              <AnimatedTestimonial
                key={activeTestimonial.name}
                testimonial={activeTestimonial}
                slideDirection={slideDirection}
                onReadFull={openModal}
              />
            </div>

            {/* Panel footer */}
            <div className="relative flex flex-wrap items-center justify-between gap-3 border-t border-[#E9ECF1] bg-[#F7F8FA] px-5 py-3.5 sm:px-9 lg:px-12">
              <div className="flex items-center gap-2.5">
                <span className="h-[5px] w-[5px] rotate-45 bg-[#F5A623]" />
                <span className="text-[8px] font-semibold uppercase tracking-[0.18em] text-[#687586] sm:text-[9px]">
                  Credoe Talent Solutions
                </span>
              </div>

              <span className="text-[8px] font-medium uppercase tracking-[0.15em] text-[#8993A1] sm:text-[9px]">
                A voice of trust
              </span>
            </div>
          </div>

          {/* Slider controls and progress */}
          <div className="mt-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              {testimonials.map((testimonial, index) => (
                <button
                  key={`${testimonial.name}-${index}`}
                  type="button"
                  onClick={() => {
                    setSlideDirection(
                      index < activeIndex ? "previous" : "next",
                    );
                    setActiveIndex(index);
                  }}
                  aria-label={`Show testimonial ${index + 1}`}
                  aria-current={index === activeIndex ? "true" : undefined}
                  className={`h-[3px] cursor-pointer rounded-full transition-all duration-300 ${
                    index === activeIndex
                      ? "w-9 bg-[#F5A623]"
                      : "w-4 bg-white/20 hover:bg-white/50"
                  }`}
                />
              ))}
            </div>

            <span className="text-[8px] uppercase tracking-[0.16em] text-white/35 sm:text-[9px]">
              {formatNumber(activeIndex + 1)} /{" "}
              {formatNumber(totalTestimonials)}
            </span>
          </div>

          <div className="mt-3 h-[2px] w-full overflow-hidden bg-white/[0.07]">
            <div
              ref={progressRef}
              className="h-full origin-left bg-[#F5A623]"
              style={{ transform: "scaleX(0)" }}
            />
          </div>
        </div>
      </section>

      {/* Full testimonial modal */}
      {isModalOpen && (
        <TestimonialModal
          testimonial={activeTestimonial}
          onClose={closeModal}
        />
      )}
    </>
  );
}
