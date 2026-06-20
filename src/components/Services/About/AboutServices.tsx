export default function AboutServices() {
  return (
    <section className="bg-black text-white">
      <div
        className="
          max-w-7xl mx-auto
          px-4 sm:px-6 lg:px-8
          py-14 sm:py-16 md:py-20
        "
      >
        {/* Heading */}
        <div className="max-w-3xl mb-10 sm:mb-12">
          <h2
            className="
              text-xl sm:text-2xl md:text-3xl
              font-bold tracking-wide
            "
          >
            Our Core Security Services
          </h2>
          <p className="mt-3 text-sm sm:text-base text-white/80 leading-relaxed">
            We deliver reliable and structured security solutions designed to
            protect people, property, and operations across multiple sectors.
          </p>
        </div>

        {/* Services List */}
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3">
          <ul className="space-y-3 text-sm sm:text-base">
            <li>• Event Security & Crowd Management</li>
            <li>• Bank & Financial Institution Security</li>
            <li>• Office & Corporate Security</li>
            <li>• Personal & Executive Security</li>
          </ul>

          <ul className="space-y-3 text-sm sm:text-base">
            <li>• Gunman & Armed Security Services</li>
            <li>• Vehicle Escort & Convoy Protection</li>
            <li>• Surveillance & Monitoring Support</li>
            <li>• Access Control & Site Patrolling</li>
          </ul>

          <ul className="space-y-3 text-sm sm:text-base">
            <li>• Facility Management Services</li>
            <li>• Security Supervision & Inspections</li>
            <li>• Emergency Response Coordination</li>
            <li>• Risk Assessment & Loss Prevention</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
