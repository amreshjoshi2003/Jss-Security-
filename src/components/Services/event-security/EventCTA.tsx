"use client";

export default function EventCTA() {
  const whatsappMessage = encodeURIComponent(
    `Hello JSS Security Team,

I came across your Event Security Services and would like to know more.

Service Required: Event Security
Purpose: Crowd Management / Event Safety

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
      {/* Background Image */}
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
          backgroundImage: "url('/images/event-security-cta.jpg')",
        }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/55" />

      {/* Top Black Strip */}
      <div className="absolute top-0 left-0 w-full bg-black py-3 z-10">
        <p className="text-center text-xs sm:text-sm uppercase tracking-widest text-white">
          WE ARE FLEXIBLE IN REGARDS TO CONTRACT TERMS, UNIFORMS, INVOICING AND MORE
        </p>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto h-full flex items-center justify-end px-4 sm:px-6 lg:px-8">
        <div className="text-right max-w-md sm:max-w-lg text-white">
          
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold leading-tight">
            HIRE A RELIABLE <br className="hidden sm:block" />
            SECURITY TEAM
          </h2>

          {/* CTA Buttons */}
          <div className="mt-6 flex justify-end gap-4 flex-wrap">
            <a
              href="tel:+919973750329"
              className="bg-[#0b3a5b] text-white px-6 py-3 text-sm font-semibold tracking-wide hover:bg-[#092c45] transition"
            >
              Call Now
            </a>

            <a
              href={`https://wa.me/919973750329?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 text-white px-6 py-3 text-sm font-semibold tracking-wide hover:bg-green-700 transition"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
