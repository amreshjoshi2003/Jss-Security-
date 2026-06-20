"use client";

export default function SecurityMeasures() {
  return (
    <section className="w-full bg-white py-12 sm:py-14 md:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Top Content */}
        <div className="max-w-3xl mb-8 sm:mb-10 md:mb-14">
          <h2 className="text-xs sm:text-sm font-semibold tracking-widest uppercase text-gray-800">
            Professional Office Security Services
          </h2>

          <p className="mt-4 text-sm sm:text-base text-gray-700 leading-relaxed">
            Our office security solutions are designed to support a safe,
            organized, and professional workplace environment. We focus on
            protecting people, sensitive information, and physical assets
            while ensuring smooth daily operations and a positive experience
            for employees, visitors, and management.
          </p>
        </div>

        {/* Grid Section */}
        <div className="grid grid-cols-1 md:grid-cols-2">

          {/* Image 1 */}
          <div
            className="
              relative
              h-[200px]
              sm:h-[240px]
              md:h-[340px]
              lg:h-[380px]
              xl:h-[400px]
            "
          >
            <img
              src="/images/office-security-entry.jpg"
              alt="Office entrance security management"
              className="w-full h-full object-cover object-top"
            />
          </div>

          {/* Text Block 1 */}
          <div
            className="
              bg-black text-white
              px-5 py-8
              sm:px-7 sm:py-10
              md:px-10 md:py-12
              lg:px-12 lg:py-14
              flex flex-col justify-center
            "
          >
            <h3 className="text-base sm:text-lg font-bold uppercase mb-3 sm:mb-4">
              Access Control & Visitor Coordination
            </h3>

            <p className="text-white/90 text-sm sm:text-base leading-relaxed">
              Our trained security personnel manage entry and exit points,
              verify visitor credentials, and maintain accurate visitor logs.
              This structured access control process ensures that only
              authorized individuals enter the premises while preserving a
              professional and welcoming front-desk presence.
            </p>
          </div>

          {/* Text Block 2 */}
          <div
            className="
              bg-black text-white
              px-5 py-8
              sm:px-7 sm:py-10
              md:px-10 md:py-12
              lg:px-12 lg:py-14
              flex flex-col justify-center
              order-2 md:order-none
            "
          >
            <h3 className="text-base sm:text-lg font-bold uppercase mb-3 sm:mb-4">
              Surveillance, Patrolling & Incident Management
            </h3>

            <p className="text-white/90 text-sm sm:text-base leading-relaxed">
              Our security team conducts routine patrols, monitors surveillance
              systems, and responds promptly to any security-related incidents.
              With a strong focus on prevention, reporting, and coordination,
              we ensure workplace safety, rapid incident resolution, and
              minimal disruption to business operations.
            </p>
          </div>

          {/* Image 2 */}
          <div
            className="
              relative
              h-[200px]
              sm:h-[240px]
              md:h-[340px]
              lg:h-[380px]
              xl:h-[400px]
              order-1 md:order-none
            "
          >
            <img
              src="/images/office-security-patrol.jpg"
              alt="Office security patrol and monitoring"
              className="w-full h-full object-cover object-top"
            />
          </div>

        </div>
      </div>
    </section>
  );
}
