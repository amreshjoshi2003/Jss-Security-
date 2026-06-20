"use client";

export default function Hero() {
  const whatsappMessage = encodeURIComponent(
    `Hello JSS Security Team,

I came across your Office Security Services and would like to know more.

Service Required: Office Security
Purpose: Corporate / Commercial Workplace Security

Please guide me with details and next steps.

Thank you.`
  );

  return (
    <section
      className="
        relative w-full overflow-hidden
        h-[460px]
        sm:h-[520px]
        md:h-[580px]
        lg:h-[620px]
        xl:h-[660px]
      "
    >
      <div
        className="
          absolute inset-0
          bg-cover
          bg-[50%_30%]
          sm:bg-[50%_28%]
          md:bg-[50%_26%]
          lg:bg-[50%_24%]
          xl:bg-[50%_22%]
        "
        style={{
          backgroundImage: "url('/images/office-security-hero.jpg')",
        }}
      />

      <div className="absolute inset-0 bg-black/55" />

      <div className="relative z-10 max-w-7xl mx-auto h-full flex items-center px-4 sm:px-6 lg:px-8">
        <div className="bg-[#0b3a5b]/95 max-w-xl p-8 sm:p-10 md:p-12 border-l-4 border-white shadow-2xl">
          
          <p className="text-white/80 text-xs sm:text-sm uppercase tracking-widest mb-3">
            Professional Office Security Services
          </p>

          <h1 className="text-white font-bold leading-tight text-3xl sm:text-4xl md:text-[40px]">
            Secure Your Workplace <br className="hidden sm:block" />
            With Trained Security Personnel
          </h1>

          <p className="text-white/90 mt-4 text-sm sm:text-base leading-relaxed">
            We provide reliable office security services for corporate offices,
            IT parks, commercial buildings, and business premises. Our trained
            guards ensure controlled access, disciplined monitoring, and a
            safe working environment for employees, visitors, and assets.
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
