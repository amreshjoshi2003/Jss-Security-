export default function AboutServicePortfolio() {
  return (
    <section className="bg-gray-50 py-16 sm:py-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="max-w-3xl mb-14 animate-fade-up">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">
            Our Comprehensive Service Portfolio
          </h2>
          <p className="mt-4 text-gray-600 leading-relaxed">
            JSS Security Services delivers integrated security and facility
            management solutions by combining trained manpower with modern
            technology to ensure maximum safety, control, and operational
            efficiency.
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {[
            {
              title: "Manned Guarding",
              points: [
                "Armed & Unarmed Security Guards",
                "Access Control & Gate Management",
                "Supervisors & Patrolling Officers",
              ],
              note:
                "Industrial units, offices, factories, banks, residential societies",
            },
            {
              title: "Electronic Security",
              points: [
                "CCTV Surveillance Systems",
                "Biometric & Card Access Control",
                "Fire & Intrusion Alarm Systems",
                "Metal Detection Equipment",
              ],
              note:
                "Commercial buildings, campuses, hospitals, institutions",
            },
            {
              title: "Specialized Services",
              points: [
                "Event Security & Crowd Management",
                "Executive / VIP Protection",
                "Mobile Patrol & QRT",
                "Asset Protection & Loss Prevention",
              ],
              note:
                "Public events, HNI protection, logistics operations",
            },
            {
              title: "Support & Facility Services",
              points: [
                "Clerical & Administrative Staff",
                "Housekeeping & Maintenance",
                "Facility Operations Support",
              ],
              note:
                "Banks, institutions, hospitals, educational campuses",
            },
          ].map((card, index) => (
            <div
              key={index}
              className="bg-white border rounded-2xl p-6 shadow-sm
                         transition-all duration-300
                         hover:-translate-y-2
                         hover:shadow-xl
                         hover:border-blue-600
                         animate-fade-up"
              style={{ animationDelay: `${index * 120}ms` }}
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                {card.title}
              </h3>

              <ul className="space-y-2 text-sm text-gray-700">
                {card.points.map((p, i) => (
                  <li key={i}>• {p}</li>
                ))}
              </ul>

              <p className="mt-5 text-xs text-gray-500">
                {card.note}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
