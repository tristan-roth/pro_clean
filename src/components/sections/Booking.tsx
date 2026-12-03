import BookingFlow from "@/components/booking/BookingFlow";
import SectionHeading from "@/components/fx/SectionHeading";
import { DotGrid } from "@/components/fx/Ambient";

export default function Booking() {
  return (
    <section id="reserver" aria-label="Réservation en ligne" className="relative scroll-mt-20 overflow-hidden bg-paper-2 px-5 py-20 md:px-10 md:py-28">
      <DotGrid opacity={0.3} />
      <div className="relative mx-auto mb-10 max-w-6xl">
        <SectionHeading
          index="04"
          total="08"
          title={
            <>
              Réservez votre <em>créneau</em>
            </>
          }
        />
      </div>
      <div className="relative">
        <BookingFlow />
      </div>
    </section>
  );
}
