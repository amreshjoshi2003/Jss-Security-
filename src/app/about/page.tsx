import AboutHero from "@/components/Services/About/AboutHero";
import AboutCompany from "@/components/Services/About/AboutCompany";
import AboutServices from "@/components/Services/About/AboutServices";
import AboutPromise from "@/components/Services/About/AboutPromise";
import AboutServicePortfolio from "@/components/Services/About/AboutServicePortfolio";

export default function AboutPage() {
  return (
    <main className="bg-white">
      <AboutHero />
      <AboutCompany />
      <AboutServices />
      <AboutPromise />
      <AboutServicePortfolio/>
    </main>
  );
}
