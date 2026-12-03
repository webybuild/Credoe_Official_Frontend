import BookingCalendar from "@/components/consultation/BookingCalendar";

export const metadata = {
  title: "Schedule a Consultation | Credoe Talent",
  description:
    "Schedule a confidential consultation with Credoe Talent Solutions.",
};

export default function ScheduleConsultationPage() {
  return (
    <main className="min-h-screen bg-[#050A18]">
      {/* Compact Page Heading */}
      <section className="px-5 pb-5 pt-24 text-center sm:px-6 sm:pb-7 sm:pt-28 lg:pt-28">
        <h1 className="font-heading text-[30px] font-medium leading-tight tracking-[-0.025em] text-white sm:text-[38px] lg:text-[42px]">
          Schedule a <span className="text-[#F5A623]">Consultation</span>
        </h1>

        <p className="mx-auto mt-3 max-w-xl text-[13px] leading-6 text-gray-300 sm:text-[15px]">
          Book a confidential conversation with our team.
        </p>
      </section>

      {/* Cal.com Booking Calendar */}
      <section className="mx-auto max-w-7xl px-3 pb-10 sm:px-6 sm:pb-14 lg:px-8">
        <BookingCalendar />
      </section>
    </main>
  );
}
