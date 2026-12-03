"use client";

import { useEffect, useRef, useState } from "react";
import Cal, { getCalApi } from "@calcom/embed-react";

export default function BookingCalendarModal({ isOpen, onClose }) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [retryKey, setRetryKey] = useState(0);

  const embedContainerRef = useRef(null);

  const handleRetry = () => {
    setHasError(false);
    setIsLoaded(false);
    setRetryKey((current) => current + 1);
  };

  useEffect(() => {
    if (!isOpen) return;

    setIsLoaded(false);
    setHasError(false);
  }, [isOpen]);

  // Lock background scrolling and support Escape key.
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  // Match the working BookingCalendar iframe behavior.
  useEffect(() => {
    if (!isOpen) return;

    const container = embedContainerRef.current;

    if (!container) return;

    const disableIframeScrolling = () => {
      const iframes = container.querySelectorAll("iframe");

      iframes.forEach((iframe) => {
        iframe.setAttribute("scrolling", "no");
        iframe.style.overflow = "hidden";
      });
    };

    disableIframeScrolling();

    const observer = new MutationObserver(() => {
      disableIframeScrolling();
    });

    observer.observe(container, {
      childList: true,
      subtree: true,
    });

    return () => {
      observer.disconnect();
    };
  }, [isOpen, retryKey]);

  // Initialize Cal.com.
  useEffect(() => {
    if (!isOpen) return;

    let isActive = true;
    let errorTimer;

    const initializeCalendar = async () => {
      try {
        const cal = await getCalApi({
          namespace: "consultation",
        });

        if (!isActive) return;

        cal("ui", {
          hideEventTypeDetails: false,
          layout: "month_view",
        });

        cal("on", {
          action: "linkReady",
          callback: () => {
            if (!isActive) return;

            clearTimeout(errorTimer);
            setIsLoaded(true);
            setHasError(false);
          },
        });

        cal("on", {
          action: "linkFailed",
          callback: () => {
            if (!isActive) return;

            clearTimeout(errorTimer);
            setIsLoaded(false);
            setHasError(true);
          },
        });

        errorTimer = setTimeout(() => {
          if (!isActive) return;

          setIsLoaded(false);
          setHasError(true);
        }, 25000);
      } catch (error) {
        console.error("Cal.com initialization failed:", error);

        if (!isActive) return;

        setIsLoaded(false);
        setHasError(true);
      }
    };

    initializeCalendar();

    return () => {
      isActive = false;
      clearTimeout(errorTimer);
    };
  }, [isOpen, retryKey]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#020914]/85 px-3 py-4 backdrop-blur-sm sm:px-5 sm:py-5"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="consultation-modal-title"
    >
      {/* Modal, original desktop dimensions preserved */}
      <div className="relative flex h-[92dvh] max-h-[92dvh] w-full max-w-[960px] flex-col overflow-hidden rounded-xl border border-[#F5A623]/25 bg-[#071321] shadow-[0_24px_90px_rgba(0,0,0,0.55)] sm:h-[90dvh] sm:max-h-[620px]">
        {/* Modal header */}
        <div className="flex shrink-0 items-center justify-between border-b border-white/10 px-4 py-3 sm:px-6">
          <div>
            <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#F5A623] sm:text-[10px]">
              Let&apos;s Connect
            </p>

            <h2
              id="consultation-modal-title"
              className="mt-1 font-heading text-lg text-white sm:text-xl"
            >
              Schedule a Consultation
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close consultation calendar"
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/15 text-xl leading-none text-white/75 transition-colors hover:border-[#F5A623] hover:text-[#F5A623]"
          >
            &times;
          </button>
        </div>

        {/* Calendar area */}
        <div className="relative min-h-0 flex-1 overflow-y-auto overscroll-contain p-2 sm:overflow-hidden sm:p-4">
          {/* Loading screen */}
          {!isLoaded && !hasError && (
            <div
              className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#071321] px-6 text-center"
              aria-live="polite"
            >
              <div className="relative mb-6 flex h-12 w-12 shrink-0 items-center justify-center">
                <div className="absolute inset-0 animate-spin rounded-full border-2 border-[#F5A623]/15 border-t-[#F5A623]" />

                <div className="h-2 w-2 rounded-full bg-[#F5A623] shadow-[0_0_15px_rgba(245,166,35,0.8)]" />
              </div>

              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F5A623]">
                Credoe Talent Solutions
              </p>

              <h3 className="mt-4 font-heading text-xl text-white sm:text-2xl">
                Preparing Your Consultation Calendar
              </h3>

              <p className="mt-3 max-w-md text-sm leading-7 text-gray-400">
                Please wait while we connect to our scheduling system and
                prepare your available consultation times.
              </p>
            </div>
          )}

          {/* Error fallback */}
          {hasError && (
            <div className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden px-6 text-center">
              <div className="mb-5 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#F5A623]/40 text-[#F5A623]">
                <svg
                  viewBox="0 0 24 24"
                  className="h-7 w-7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 8v4m0 4h.01" />
                  <circle cx="12" cy="12" r="9" />
                </svg>
              </div>

              <h3 className="font-heading text-2xl text-white">
                Calendar Unavailable
              </h3>

              <p className="mt-3 max-w-md text-sm leading-7 text-gray-400">
                We&apos;re having trouble displaying the booking calendar. You
                can still schedule your consultation directly through our
                booking page.
              </p>

              <a
                href="https://credoe-talent-solutions.cal.com/adyer2/consultation"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex min-h-[46px] items-center justify-center gap-3 rounded-md bg-[#F5A623] px-6 text-xs font-bold uppercase tracking-wider text-[#061426] transition-colors hover:bg-white"
              >
                Open Booking Calendar
                <span aria-hidden="true">↗</span>
              </a>

              <button
                type="button"
                onClick={handleRetry}
                className="mt-5 cursor-pointer text-xs text-gray-400 underline underline-offset-4 transition-colors hover:text-[#F5A623]"
              >
                Try again
              </button>
            </div>
          )}

          {/* Cal.com React embed */}
          <div
            ref={embedContainerRef}
            className={`w-full overflow-hidden transition-opacity duration-500 ${
              isLoaded && !hasError ? "opacity-100" : "opacity-0"
            } sm:absolute sm:inset-4 sm:h-auto sm:w-auto`}
          >
            <Cal
              key={retryKey}
              namespace="consultation"
              calLink="adyer2/consultation"
              calOrigin="https://credoe-talent-solutions.cal.com"
              style={{
                width: "100%",
                height: "100%",
                overflow: "hidden",
              }}
              config={{
                layout: "month_view",
                useSlotsViewOnSmallScreen: "false",
                theme: "dark",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
