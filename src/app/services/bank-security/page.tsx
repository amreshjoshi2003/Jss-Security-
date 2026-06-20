import Hero from "@/components/Services/bank-security/Hero";
import SecurityMeasures from "@/components/Services/bank-security/SecurityMeasures";
import EventCTA from "@/components/Services/event-security/EventCTA";


export const metadata = {
  title: "Bank Security Services | Jagadhar Security Services Pvt. Ltd.",
  description:
    "Professional bank security services including branch security, ATM protection, cash movement security, and access control for banks and financial institutions.",
};

export default function BankSecurityPage() {
  return (
    <main className="min-h-screen bg-white">
      <Hero />
      <SecurityMeasures/>
      <EventCTA/>
      
    </main>
  );
}
