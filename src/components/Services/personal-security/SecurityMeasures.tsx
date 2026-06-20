"use client";

export default function SecurityMeasures() {
  return (
    <section className="w-full bg-white py-14 sm:py-16 md:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Top Content */}
        <div className="max-w-3xl mb-10 sm:mb-12 md:mb-14">
          <h2 className="text-xs sm:text-sm font-semibold tracking-widest uppercase text-gray-800">
            Personal Security Management
          </h2>

          <p className="mt-4 text-sm sm:text-base text-gray-700 leading-relaxed">
            Our personal security services are designed to provide discreet,
            reliable, and professional protection for individuals who require
            a higher level of safety and privacy. We focus on prevention,
            awareness, and controlled response—ensuring complete peace of mind
            without disrupting your personal or professional routine.
          </p>
        </div>

        {/* Grid Section */}
        <div className="grid grid-cols-1 md:grid-cols-2">

          {/* Image 1 */}
          <div
            className="relative
            h-[220px]
            sm:h-[260px]
            md:h-[340px]
            lg:h-[380px]
            xl:h-[400px]"
          >
            <img
              src="/images/personal-security.jpeg"
              alt="Personal security risk assessment"
              className="w-full h-full object-cover object-top"
            />
          </div>

          {/* Text Block 1 */}
          <div
            className="bg-black text-white
            px-5 py-8
            sm:px-7 sm:py-10
            md:px-10 md:py-12
            lg:px-12 lg:py-14
            flex flex-col justify-center"
          >
            <h3 className="text-base sm:text-lg font-bold uppercase mb-3 sm:mb-4">
              Risk Assessment & Protective Planning
            </h3>

            <p className="text-white/90 text-sm sm:text-base leading-relaxed">
              Every assignment begins with a detailed risk assessment and
              security planning. Our professionals evaluate potential threats,
              movement patterns, locations, and daily routines to design a
              protection strategy that minimizes risk while maintaining
              comfort, privacy, and discretion.
            </p>
          </div>

          {/* Text Block 2 */}
          <div
            className="bg-black text-white
            px-5 py-8
            sm:px-7 sm:py-10
            md:px-10 md:py-12
            lg:px-12 lg:py-14
            flex flex-col justify-center
            order-2 md:order-none"
          >
            <h3 className="text-base sm:text-lg font-bold uppercase mb-3 sm:mb-4">
              Close Protection & Situational Awareness
            </h3>

            <p className="text-white/90 text-sm sm:text-base leading-relaxed">
              Our personal security officers remain alert, composed, and
              responsive at all times. Through continuous situational
              awareness, controlled positioning, and calm intervention, we
              prevent potential incidents before they escalate—ensuring
              seamless protection in both public and private environments.
            </p>
          </div>

          {/* Image 2 (FACE FIXED UP) */}
          <div
            className="relative
            h-[220px]
            sm:h-[260px]
            md:h-[340px]
            lg:h-[380px]
            xl:h-[400px]
            order-1 md:order-none"
          >
            <img
              src="/images/gunman-security-3.jpeg"
              alt="Close protection personal security"
              className="w-full h-full object-cover object-[center_20%] md:object-[center_25%]"
            />
          </div>

        </div>
      </div>
    </section>
  );
}
