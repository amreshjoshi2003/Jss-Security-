export default function AboutCompany() {
  return (
    <section className="bg-white">
      <div
        className="
          max-w-7xl mx-auto
          px-4 sm:px-6 lg:px-8
          py-14 sm:py-16 md:py-20
        "
      >
        <div className="grid gap-10 md:grid-cols-2 md:gap-12">

          {/* Left Content */}
          <div>
            <h2
              className="
                text-xl sm:text-2xl md:text-3xl
                font-bold text-gray-900
                mb-4 sm:mb-5
              "
            >
              About JSS Security Services
            </h2>

            <p
              className="
                text-sm sm:text-base
                text-gray-700
                leading-relaxed
              "
            >
              JSS Security Services provides professional security solutions
              supported by trained manpower, structured supervision, and
              real-time operational coordination. Our leadership team brings
              years of practical field experience, ensuring each deployment
              meets strict safety and quality standards.
            </p>
          </div>

          {/* Right Content */}
          <div>
            <p
              className="
                text-sm sm:text-base
                text-gray-700
                leading-relaxed
              "
            >
              We focus on prevention, control, and rapid response. Our systems
              are designed to identify potential risks early, maintain strict
              discipline, and ensure consistent security performance across all
              operational environments.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
