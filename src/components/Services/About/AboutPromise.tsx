export default function AboutPromise() {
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
              Our Commitment to Excellence
            </h2>

            <p
              className="
                text-sm sm:text-base
                text-gray-700
                leading-relaxed
              "
            >
              We maintain strict quality control through supervision, routine
              inspections, and continuous performance monitoring. Our teams
              operate under clearly defined SOPs to ensure consistent reliability,
              professionalism, and accountability at every level of deployment.
            </p>
          </div>

          {/* Right List */}
          <div>
            <ul className="space-y-3 sm:space-y-4 text-sm sm:text-base text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-green-600 mt-0.5">✔</span>
                <span>Background-verified security personnel</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 mt-0.5">✔</span>
                <span>Structured training & disciplined deployment</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 mt-0.5">✔</span>
                <span>24/7 operational & supervisory support</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 mt-0.5">✔</span>
                <span>Customized security planning for each site</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 mt-0.5">✔</span>
                <span>Transparent coordination with clients</span>
              </li>
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}
