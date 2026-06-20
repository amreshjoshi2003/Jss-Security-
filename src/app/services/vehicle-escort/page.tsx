import Hero from "@/components/Services/vehicle-escort/Hero";
import SecurityMeasures from "@/components/Services/vehicle-escort/SecurityMeasures";
import EventCTA from "@/components/Services/event-security/EventCTA";
export const metadata = {
  title: "Vehicle Escort Services | Jagadhar Security Services Pvt. Ltd.",
  description:
    "Professional vehicle escort services for secure movement of personnel, cash consignments, valuables, and sensitive cargo. Trained escort teams with disciplined convoy protocols.",
};

export default function VehicleEscortPage() {
  return (
    <main className="min-h-screen bg-white">
      <Hero />
      <SecurityMeasures />
      <EventCTA />
    </main>
  );
}
