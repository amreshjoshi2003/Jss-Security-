"use client";

export default function Hero() {
  const whatsappMessage = encodeURIComponent(
    `Hello JSS Security Team,

I came across your Personal & Executive Security Services and would like to know more.

Service Required: Personal Security
Purpose: Individual / Executive / Private Protection

Please guide me with details and next steps.

Thank you.`
  );

  return (
    <section
      className="
        relative w-full overflow-hidden
        h-[420px]
        xs:h-[460px]
        sm:h-[520px]
        md:h-[580px]
        lg:h-[640px]
        xl:h-[700px]
        2xl:h-[760px]
      "
    >
      {/* Background Image */}
      <div
        className="
          absolute inset-0
          bg-cover
          bg-[50%_42%]
          xs:bg-[50%_40%]
          sm:bg-[50%_38%]
          md:bg-[50%_36%]
          lg:bg-[50%_34%]
          xl:bg-[50%_32%]
          2xl:bg-[50%_30%]
        "
        style={{
          backgroundImage: "url('/images/personal-security-hero.jpg')",
        }}
      />

      {/* Overlay */}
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
          <p className="text-white/80 text-[11px] sm:text-xs uppercase tracking-widest mb-3">
            Trusted Personal & Executive Security
          </p>

          {/* Heading */}
          <h1
            className="
              text-white font-bold leading-tight
              text-2xl
              xs:text-[26px]
              sm:text-3xl
              md:text-4xl
            "
          >
            Professional Personal <br className="hidden sm:block" />
            Protection Services
          </h1>

          {/* Description */}
          <p className="text-white/90 mt-4 text-sm sm:text-base leading-relaxed">
            We provide discreet and highly trained personal security
            professionals for individuals, executives, and private clients.
            Our disciplined approach focuses on prevention, situational
            awareness, and calm protection—ensuring safety without disruption.
          </p>

          {/* CTA Buttons */}
          <div className="mt-6 flex flex-wrap gap-3 sm:gap-4">
            <a
              href="tel:+919973750329"
              className="
                inline-block bg-white text-[#0b3a5b]
                px-5 py-3
                sm:px-6
                text-sm font-semibold tracking-wide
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
                px-5 py-3
                sm:px-6
                text-sm font-semibold tracking-wide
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
