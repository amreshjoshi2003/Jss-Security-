"use client";

export default function SecurityMeasures() {
  return (
    <section className="w-full bg-white py-12 sm:py-16 md:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Top Content */}
        <div className="max-w-3xl mb-10 sm:mb-14">
          <h2 className="text-xs sm:text-sm font-semibold tracking-widest uppercase text-gray-800">
            Armed Gunman Security Operations
          </h2>

          <p className="mt-4 text-sm sm:text-base text-gray-700 leading-relaxed">
            Our armed gunman security services are designed for environments
            requiring enhanced protection and immediate response capability.
            We deploy trained, licensed, and disciplined personnel to safeguard
            people, assets, and high-risk locations with complete professionalism
            and operational control.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2">

          {/* Image 1 */}
          <div className="relative w-full aspect-[4/3] overflow-hidden bg-black">
            <img
              src="/images/gunman-security.jpeg"
              alt="Armed gunman security on duty"
              className="w-full h-full object-cover object-top"
            />
          </div>

          {/* Text 1 */}
          <div className="bg-black text-white px-6 py-8 sm:px-10 sm:py-12 flex flex-col justify-center">
            <h3 className="text-sm sm:text-base md:text-lg font-bold uppercase mb-3">
              Armed Protection & Threat Deterrence
            </h3>

            <p className="text-white/90 text-sm sm:text-base leading-relaxed">
              Our armed personnel serve as a strong visual and operational
              deterrent against threats and unauthorized activities. They are
              trained to maintain high alertness, control situations calmly,
              and respond decisively when required—ensuring safety without
              unnecessary escalation.
            </p>
          </div>

          {/* Text 2 */}
          <div className="bg-black text-white px-6 py-8 sm:px-10 sm:py-12 flex flex-col justify-center order-2 md:order-none">
            <h3 className="text-sm sm:text-base md:text-lg font-bold uppercase mb-3">
              Compliance, Discipline & Rapid Response
            </h3>

            <p className="text-white/90 text-sm sm:text-base leading-relaxed">
              All gunman deployments strictly follow legal compliance,
              licensing requirements, and operational protocols. Our teams
              coordinate closely with management and local authorities,
              ensuring rapid response, accountability, and controlled
              security operations at all times.
            </p>
          </div>

          {/* Image 2 */}
          <div className="relative w-full aspect-[4/3] order-1 md:order-none overflow-hidden bg-black">
            <img
              src="/images/gunman-security-2.jpeg"
              alt="Gunman security patrol and monitoring"
              className="w-full h-full object-cover object-[50%_12%]"
            />
          </div>

        </div>
      </div>
    </section>
  );
}
