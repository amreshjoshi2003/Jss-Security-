"use client";

export default function Hero() {
  const whatsappMessage = encodeURIComponent(
    `Hello JSS Security Team,

I came across your Bank Security Services and would like to know more.

Service Required: Bank Security
Purpose: Branch / ATM / Financial Institution Security

Please guide me with details and next steps.

Thank you.`
  );

  return (
    <section
      className="
        relative w-full overflow-hidden
        h-[360px]
        xs:h-[420px]
        sm:h-[480px]
        md:h-[540px]
        lg:h-[600px]
        xl:h-[660px]
        2xl:h-[720px]
      "
    >
      {/* Background Image */}
      <div
        className="
          absolute inset-0
          bg-cover bg-no-repeat
          bg-[50%_35%]
          xs:bg-[50%_33%]
          sm:bg-[50%_31%]
          md:bg-[50%_29%]
          lg:bg-[50%_27%]
          xl:bg-[50%_25%]
        "
        style={{
          backgroundImage: "url('/images/bank-security-hero.jpg')",
        }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto h-full flex items-center px-4 sm:px-6 lg:px-8">
        <div
          className="
            bg-[#0b3a5b]/95
            max-w-xl
            p-5
            xs:p-6
            sm:p-8
            md:p-10
            lg:p-12
            border-l-4 border-white
            shadow-2xl
          "
        >
          {/* Tagline */}
          <p className="text-white/80 text-[11px] xs:text-xs uppercase tracking-widest mb-2 sm:mb-3">
            Professional Bank & Financial Security Services
          </p>

          {/* Heading */}
          <h1
            className="
              text-white font-bold leading-tight
              text-xl
              xs:text-2xl
              sm:text-3xl
              md:text-4xl
            "
          >
            Reliable Bank Security <br className="hidden sm:block" />
            You Can Trust
          </h1>

          {/* Description */}
          <p className="text-white/90 mt-3 sm:mt-4 text-xs xs:text-sm sm:text-base leading-relaxed">
            We provide trained and disciplined bank security personnel for
            branches, ATMs, cash counters, vault areas, and financial
            institutions. Our guards ensure controlled access, continuous
            vigilance, and secure banking operations while maintaining a
            professional and customer-friendly environment.
          </p>

          {/* CTA */}
          <div className="mt-5 sm:mt-6 flex flex-wrap gap-3 sm:gap-4">
            <a
              href="tel:+919973750329"
              className="
                bg-white text-[#0b3a5b]
                px-5 py-3
                sm:px-6
                text-xs sm:text-sm font-semibold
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
                bg-green-600 text-white
                px-5 py-3
                sm:px-6
                text-xs sm:text-sm font-semibold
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
