import Hero from "@/components/Services/personal-security/Hero";
import SecurityMeasures from "@/components/Services/personal-security/SecurityMeasures";
import EventCTA from "@/components/Services/event-security/EventCTA";

export const metadata = {
  title: "Personal Security Services | Jagadhar Security Services Pvt. Ltd.",
  description:
    "Professional personal security services for individuals, executives, VIPs, and private clients. Discreet protection, trained bodyguards, and complete peace of mind.",
};

export default function PersonalSecurityPage() {
  return (
    <main className="min-h-screen bg-white">

      <Hero />
      <SecurityMeasures />
      <EventCTA/>
    </main>
  );
}
