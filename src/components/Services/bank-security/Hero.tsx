"use client";

export default function Hero() {
  const whatsappMessage = encodeURIComponent(
    `Hello JSS Security Team,

I am interested in your Bank Security Services and would like to get more information.

Please guide me with details and next steps.

Thank you.`
  );

  return (
    <section
      className="
        relative w-full overflow-hidden
        h-[480px]
        sm:h-[540px]
        md:h-[600px]
        lg:h-[640px]
        xl:h-[680px]
      "
    >
      {/* Background Image */}
      <div
        className="
          absolute inset-0 
          bg-cover
          bg-[50%_22%]
          sm:bg-[50%_20%]
          md:bg-[50%_18%]
          lg:bg-[50%_16%]
          xl:bg-[50%_14%]
        "
        style={{
          backgroundImage: "url('/images/bank-security-hero.jpg')",
        }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/55" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto h-full flex items-center px-4 sm:px-6 lg:px-8">
        <div className="bg-[#0b3a5b]/95 max-w-xl p-8 sm:p-10 md:p-12 border-l-4 border-white shadow-2xl">
          
          <p className="text-white/80 text-xs sm:text-sm uppercase tracking-widest mb-3">
            Trusted Banking & Financial Security
          </p>

          <h1
            className="text-white font-bold leading-tight
              text-3xl sm:text-4xl md:text-[40px]"
          >
            Professional Bank <br className="hidden sm:block" />
            Security Services
          </h1>

          <p className="text-white/90 mt-4 text-sm sm:text-base leading-relaxed">
            We deliver disciplined and reliable security services for banks,
            ATM locations, and financial institutions. Our trained personnel
            ensure secure access, vigilant monitoring, and complete protection
            of staff, customers, and assets at all times.
          </p>

          <div className="mt-6 flex flex-wrap gap-4">
            <a
              href="tel:+919973750329"
              className="
                inline-block bg-white text-[#0b3a5b]
                px-6 py-3 text-sm font-semibold tracking-wide
                hover:bg-gray-200 transition
              "
            >
              Call Now
            </a>

            <a
              href={`https://wa.me/919973750329?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="
                inline-block bg-green-600 text-white
                px-6 py-3 text-sm font-semibold tracking-wide
                hover:bg-green-700 transition
              "
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
