"use client";

import Link from "next/link";

export default function ServicesPage() {
  return (
    <main className="bg-white">

      {/* ===== HERO SECTION ===== */}
      <section className="bg-[#0b1220] text-white py-14 sm:py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] sm:text-xs uppercase tracking-widest text-blue-400 font-semibold">
            Our Services
          </p>

          <h1 className="mt-3 text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold leading-snug">
            Professional Security Services
          </h1>

          <p className="mt-4 max-w-2xl text-gray-300 text-xs sm:text-sm md:text-base leading-relaxed">
            JSS Security Services delivers disciplined manpower, structured
            supervision, and reliable protection solutions for businesses,
            institutions, and individuals.
          </p>
        </div>
      </section>

      {/* ===== SERVICES GRID ===== */}
      <section className="py-12 sm:py-14 md:py-16">
        <div
          className="
            max-w-7xl mx-auto px-4 sm:px-6 lg:px-8
            grid gap-6 sm:gap-8
            grid-cols-1 sm:grid-cols-2
          "
        >
          {/* Office Security */}
          <ServiceCard
            title="Office Security"
            description="Professional guarding services for corporate offices, IT parks, and commercial buildings ensuring discipline, access control, and workplace safety."
            link="/services/office-security"
          />

          {/* Bank Security */}
          <ServiceCard
            title="Bank Security"
            description="Trained and verified security personnel for banks and financial institutions with strict SOPs and regulatory compliance."
            link="/services/bank-security"
          />

          {/* Event Security */}
          <ServiceCard
            title="Event Security"
            description="Crowd control, entry-exit management, and on-ground security solutions for public and private events of all sizes."
            link="/services/event-security"
          />

          {/* Personal Security */}
          <ServiceCard
            title="Personal Security"
            description="Discreet and reliable personal security services for individuals, executives, and high-profile clients."
            link="/services/personal-security"
          />
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <section className="bg-gray-100 py-10 sm:py-12 md:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-base sm:text-lg md:text-xl font-semibold text-gray-900">
            Need a Customized Security Solution?
          </h3>

          <p className="mt-2 text-gray-600 text-xs sm:text-sm md:text-base">
            Speak with our security experts for reliable and professional support.
          </p>

          <div className="mt-6 flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/contact"
              className="
                px-6 py-3 rounded-md
                bg-blue-600 text-white text-sm font-semibold
                hover:bg-blue-700 transition
              "
            >
              Contact Us
            </Link>

            <a
              href="https://wa.me/919835494131"
              target="_blank"
              rel="noopener noreferrer"
              className="
                px-6 py-3 rounded-md
                bg-green-600 text-white text-sm font-semibold
                hover:bg-green-700 transition
              "
            >
              WhatsApp Now
            </a>
          </div>
        </div>
      </section>

    </main>
  );
}

/* ===== SERVICE CARD COMPONENT ===== */
function ServiceCard({
  title,
  description,
  link,
}: {
  title: string;
  description: string;
  link: string;
}) {
  return (
    <div
      className="
        border border-gray-200 rounded-xl
        p-5 sm:p-6
        hover:shadow-md hover:border-blue-600
        transition-all duration-300
      "
    >
      <h2 className="text-base sm:text-lg font-semibold text-gray-900 mb-2">
        {title}
      </h2>

      <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-4">
        {description}
      </p>

      <Link
        href={link}
        className="text-blue-600 font-semibold text-sm hover:underline"
      >
        View Details →
      </Link>
    </div>
  );
}
