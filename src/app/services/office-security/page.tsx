import Hero from "@/components/Services/office-security/Hero";
import SecurityMeasures from "@/components/Services/office-security/SecurityMeasures";
import EventCTA from "@/components/Services/event-security/EventCTA";
export const metadata = {
  title: "Office Security Services | Jagadhar Security Services Pvt. Ltd.",
  description:
    "Professional office security services for corporate offices, IT parks, and commercial buildings. Trained guards, controlled access, and reliable workplace protection.",
};

export default function OfficeSecurityPage() {
  return (
    <main className="min-h-screen bg-white">
      <Hero />
      <SecurityMeasures/>
      <EventCTA/>
    </main>
  );
}
