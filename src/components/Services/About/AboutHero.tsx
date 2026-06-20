export default function AboutHero() {
  return (
    <section className="relative bg-black text-white">
      <div
        className="
          max-w-7xl mx-auto
          px-4 sm:px-6 lg:px-8
          py-16 sm:py-20 md:py-24
        "
      >
        <div className="max-w-3xl">
          {/* Heading */}
          <h1
            className="
              text-2xl sm:text-3xl md:text-4xl lg:text-5xl
              font-bold uppercase tracking-wide
            "
          >
            An Experienced Security Team
          </h1>

          {/* Description */}
          <p
            className="
              mt-4 sm:mt-5
              text-sm sm:text-base md:text-lg
              text-white/90
              leading-relaxed
            "
          >
            JSS Security Services is a professionally managed security and
            facility management company dedicated to protecting people,
            property, and operations with discipline, accountability, and
            structured security practices.
          </p>
        </div>
      </div>
    </section>
  );
}
