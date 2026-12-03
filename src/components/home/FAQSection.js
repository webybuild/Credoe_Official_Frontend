"use client";

import { useState } from "react";
import BookingCalendarModal from "../consultation/BookingCalendarModal";

const faqs = [
  {
    question: "What services does Credoe Talent Solutions offer?",
    answer:
      "Credoe Talent Solutions provides five core services: Executive Search and Leadership Recruiting, Executive Talent Mapping and Benchmarking, Executive and Leadership Career Coaching, Succession Planning, and Talent Advisory. Each service is designed to help organizations strengthen leadership, make informed talent decisions, and build long-term organizational capability.",
  },
  {
    question:
      "What is executive search, and when should an organization use it?",
    answer:
      "Executive search is a specialized, relationship-led approach to identifying and recruiting experienced leaders for senior and business-critical positions. Organizations can benefit from executive search when they need leaders whose experience, capabilities, and cultural alignment support their vision, business priorities, and long-term goals.",
  },
  {
    question: "How is executive search different from traditional recruitment?",
    answer:
      "Executive search goes beyond attracting active applicants. It involves understanding the organization's leadership requirements, mapping the relevant talent market, proactively engaging qualified professionals, and evaluating candidates for leadership capability and organizational alignment.",
  },
  {
    question: "What is executive talent mapping and benchmarking?",
    answer:
      "Executive talent mapping provides visibility into the external leadership talent landscape, while benchmarking helps organizations understand leadership capabilities and market expectations. Together, they support succession planning, leadership readiness, competitive intelligence, and better-informed strategic decisions.",
  },
  {
    question: "Why is succession planning important for business continuity?",
    answer:
      "Succession planning helps organizations identify critical leadership roles, evaluate potential successors, understand readiness gaps, and develop future leaders. A structured succession strategy can reduce leadership transition risks and strengthen long-term organizational continuity.",
  },
  {
    question: "What are the benefits of executive and leadership coaching?",
    answer:
      "Executive and leadership coaching helps professionals develop greater self-awareness, strengthen leadership capabilities, build confidence, and navigate career transitions. Through structured coaching and ongoing accountability, leaders can work toward meaningful professional growth and stronger leadership effectiveness.",
  },
  {
    question: "What does Talent Advisory involve?",
    answer:
      "Talent Advisory helps organizations assess organizational readiness, align talent strategy with business priorities, and make more informed talent decisions. This can include evaluating leadership alignment, organizational infrastructure, culture, talent attraction, retention, and integration, followed by practical recommendations for long-term capability.",
  },
  {
    question: "How can an organization get started with Credoe?",
    answer:
      "Getting started begins with a conversation about your organization's leadership requirements, talent challenges, and business priorities. Credoe can help identify an appropriate approach, whether you need executive recruitment, talent mapping, leadership coaching, succession planning, or strategic talent advisory. You can connect with our team through the contact page to discuss your requirements.",
  },
];

function DiamondMarker() {
  return (
    <span
      aria-hidden="true"
      className="h-[7px] w-[7px] shrink-0 rotate-45 rounded-[1px] bg-[#F5A623]"
    />
  );
}

function PlusIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-[18px] w-[18px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

function MinusIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-[18px] w-[18px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M5 12h14" />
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
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3.5" y="5" width="17" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3.5 10h17" />
      <path d="m9 15 2 2 4-4" />
    </svg>
  );
}

export default function FAQSection() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <section
        id="faqs"
        aria-labelledby="faq-heading"
        className="relative isolate overflow-hidden bg-white text-[#0C1F43]"
      >
        {/* Subtle background details */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-36 -top-40 -z-10 h-[420px] w-[420px] rounded-full border border-[#F5A623]/[0.10]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-24 -z-10 h-[290px] w-[290px] rounded-full border border-[#F5A623]/[0.08]"
        />

        <div className="relative mx-auto max-w-[1350px] px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-[76px] xl:px-14">
          {/* Section heading */}
          <div className="grid gap-5 pb-7 sm:pb-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-12">
            <div>
              <div className="flex items-center gap-3">
                <DiamondMarker />
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#B87812] sm:text-[11px]">
                  Frequently Asked Questions
                </p>
              </div>

              <h2
                id="faq-heading"
                className="mt-4 font-heading text-[34px] font-semibold leading-[1.12] tracking-[-0.035em] text-[#0C1F43] sm:text-[42px] lg:text-[46px] xl:text-[50px]"
              >
                Clarity begins
                <br />
                with the <span className="text-[#D9911D]">right answers.</span>
              </h2>

              <div className="mt-4 h-[2px] w-11 bg-[#F5A623]" />
            </div>

            <div className="max-w-[480px] lg:justify-self-end lg:pb-1">
              <p className="text-[14px] leading-[1.85] text-[#536176] sm:text-[15px]">
                Explore answers about executive search, leadership development,
                talent mapping, succession planning, and strategic talent
                advisory. Find the clarity you need to make stronger talent
                decisions.
              </p>
            </div>
          </div>

          {/* FAQ accordion */}
          <div className="mt-5">
            {faqs.map((faq, index) => (
              <details
                key={faq.question}
                className="group border-b border-[#0C1F43]/[0.10] last:border-b-0"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-[19px] outline-none marker:hidden [&::-webkit-details-marker]:hidden focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#F5A623] sm:py-5">
                  <span className="flex min-w-0 items-start gap-4 sm:gap-5">
                    <span className="mt-[3px] shrink-0 font-heading text-[13px] font-semibold tracking-wide text-[#C18A32] sm:text-[14px]">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="font-[var(--font-body)] text-[16px] font-semibold leading-[1.55] text-[#0C1F43] transition-colors duration-200 group-hover:text-[#B87812] sm:text-[17px] lg:text-[18px]">
                      {faq.question}
                    </span>
                  </span>

                  <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#0C1F43]/[0.14] bg-white text-[#0C1F43]/70 transition-all duration-200 group-hover:border-[#F5A623] group-hover:text-[#B87812] group-open:border-[#F5A623] group-open:bg-[#FFF8EC] group-open:text-[#B87812]">
                    <span className="group-open:hidden">
                      <PlusIcon />
                    </span>
                    <span className="hidden group-open:block">
                      <MinusIcon />
                    </span>
                  </span>
                </summary>

                <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-300 ease-out group-open:grid-rows-[1fr]">
                  <div className="overflow-hidden">
                    <div className="pb-6 pl-9 pr-2 sm:pb-7 sm:pl-11">
                      <p className="max-w-[950px] font-[var(--font-body)] text-[14px] leading-[1.9] text-[#536176] sm:text-[15px] lg:text-[16px]">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </details>
            ))}
          </div>

          {/* Compact consultation CTA */}
          <div className="mt-7 flex flex-col gap-4 rounded-lg border border-[#0C1F43]/[0.08] bg-[#F8FAFC] p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-5">
            <div>
              <p className="font-heading text-[19px] font-semibold tracking-[-0.02em] text-[#0C1F43] sm:text-[21px]">
                Have a question about your talent strategy?
              </p>
              <p className="mt-1.5 text-[13px] leading-[1.7] text-[#647187] sm:text-[14px]">
                Let's discuss how Credoe can help your organization move
                forward.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsBookingOpen(true)}
              className="group inline-flex min-h-[50px] w-fit shrink-0 cursor-pointer items-center justify-center gap-3 rounded-md border border-[#FFD078]/70 bg-gradient-to-b from-[#FFBB42] to-[#F5A623] px-5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#071426] shadow-[0_5px_18px_rgba(245,166,35,0.14)] transition-all duration-300 hover:border-[#FFE0A3] hover:from-[#FFD078] hover:to-[#F5A623] hover:shadow-[0_8px_24px_rgba(245,166,35,0.24)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#071426]/20 bg-[#071426]/[0.06] transition-colors duration-300 group-hover:bg-[#071426]/10">
                <CalendarIcon />
              </span>
              Schedule a Consultation
            </button>
          </div>
        </div>

        {/* FAQ structured data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
          }}
        />
      </section>

      {/* Existing Cal.com consultation modal */}
      <BookingCalendarModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
      />
    </>
  );
}
