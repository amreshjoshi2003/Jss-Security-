"use client";

import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative w-full min-h-[420px] sm:min-h-[460px] md:min-h-[520px] overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/event-seccurity-bg-hero.jpg')",
        }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto min-h-[inherit] flex items-center px-4 sm:px-6 lg:px-8">
        <div className="bg-[#0b3a5b]/95 p-6 sm:p-8 md:p-12 max-w-full sm:max-w-xl border-l-4 border-white/80 shadow-2xl">
          
          {/* Tagline */}
          <p className="text-white/80 text-xs sm:text-sm uppercase tracking-widest mb-2 sm:mb-3">
            Event Security Specialists
          </p>

          {/* Heading */}
          <h1 className="text-white text-2xl sm:text-3xl md:text-4xl font-bold leading-tight md:leading-snug">
            Reliable Event Security{" "}
            <br className="hidden sm:block" />
            You Can Trust
          </h1>

          {/* Description */}
          <p className="text-white/90 mt-3 sm:mt-4 text-sm sm:text-base md:text-lg leading-relaxed">
            We provide professional, well-trained security personnel for
            corporate events, weddings, concerts, political programs, and
            private gatherings—ensuring complete safety, discipline, and
            crowd control at all times.
          </p>

          {/* CTA Buttons */}
          <div className="mt-6 sm:mt-7 flex flex-col sm:flex-row gap-3 sm:gap-4">
            
            {/* WhatsApp */}
            <a
              href="https://wa.me/919835494131?text=Hello%20JSS%20Security,%20I%20need%20event%20security%20services."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto text-center bg-green-500 text-white px-6 sm:px-7 py-3 text-sm font-semibold tracking-wide hover:bg-green-600 transition"
            >
              WhatsApp Now
            </a>

            {/* Email */}
            <a
              href="mailto:jss.p.ltd@gmail.com?subject=Event Security Enquiry"
              className="w-full sm:w-auto text-center border border-white/90 text-white px-6 sm:px-7 py-3 text-sm font-semibold tracking-wide hover:bg-white hover:text-[#0b3a5b] transition"
            >
              Send Email
            </a>

          </div>
        </div>
      </div>
    </section>
  );
}
