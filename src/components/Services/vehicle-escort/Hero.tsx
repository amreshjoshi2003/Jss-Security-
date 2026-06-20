"use client";

export default function Hero() {
  const whatsappMessage = encodeURIComponent(
    `Hello JSS Security Team,

I came across your Vehicle Escort & Convoy Security Services and would like to know more.

Service Required: Vehicle Escort / Convoy Protection
Purpose: Secure movement of personnel / assets / consignments

Please guide me with details and next steps.

Thank you.`
  );

  return (
    <section
      className="
        relative w-full overflow-hidden
        min-h-[380px]
        h-[60vh]
        sm:h-[65vh]
        md:h-[70vh]
        lg:h-[75vh]
        xl:h-[80vh]
        2xl:h-[85vh]
        max-h-[820px]
      "
    >
      <div
        className="
          absolute inset-0
          bg-no-repeat bg-cover
          bg-[center_45%]
          sm:bg-[center_42%]
          md:bg-[center_40%]
          lg:bg-[center_38%]
          xl:bg-[center_36%]
          2xl:bg-[center_34%]
        "
        style={{
          backgroundImage: "url('/images/vehicle-escort-hero.jpg')",
        }}
      />

      <div className="absolute inset-0 bg-black/60" />

      <div className="relative z-10 max-w-7xl mx-auto h-full flex items-center px-4 sm:px-6 lg:px-8">
        <div
          className="
            bg-[#0b3a5b]/95
            max-w-xl
            w-full
            p-5
            sm:p-7
            md:p-9
            lg:p-12
            border-l-4 border-white
            shadow-2xl
          "
        >
          <p className="text-white/80 text-[11px] sm:text-xs uppercase tracking-widest mb-3">
            Trusted Vehicle Escort & Convoy Security
          </p>

          <h1
            className="
              text-white font-bold leading-tight
              text-[22px]
              sm:text-3xl
              md:text-4xl
              lg:text-[42px]
            "
          >
            Secure Vehicle Escort <br className="hidden sm:block" />
            & Convoy Protection Services
          </h1>

          <p className="text-white/90 mt-4 text-sm sm:text-base leading-relaxed">
            We deliver professional vehicle escort services for the safe and
            controlled movement of personnel, high-value assets, cash
            consignments, and sensitive cargo. Our trained teams operate with
            strict convoy protocols, route planning, and real-time coordination
            to ensure security, continuity, and complete operational control.
          </p>

          <div className="mt-6 flex flex-wrap gap-3 sm:gap-4">
            <a
              href="tel:+919973750329"
              className="
                bg-white text-[#0b3a5b]
                px-5 py-3
                sm:px-6
                text-sm font-semibold tracking-wide
                hover:bg-gray-200 transition
              "
            >
              Call for Escort Service
            </a>

            <a
              href={`https://wa.me/919973750329?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="
                bg-green-600 text-white
                px-5 py-3
                sm:px-6
                text-sm font-semibold tracking-wide
                hover:bg-green-700 transition
              "
            >
              WhatsApp Consultation
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
