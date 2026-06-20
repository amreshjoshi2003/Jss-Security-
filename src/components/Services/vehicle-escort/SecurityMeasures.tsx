"use client";

export default function SecurityMeasures() {
  return (
    <section className="w-full bg-white py-12 sm:py-16 md:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Top Content */}
        <div className="max-w-3xl mb-8 sm:mb-12 md:mb-14">
          <h2 className="text-xs sm:text-sm font-semibold tracking-widest uppercase text-gray-800">
            Vehicle Escort Security Operations
          </h2>

          <p className="mt-3 sm:mt-4 text-sm sm:text-base text-gray-700 leading-relaxed">
            Our vehicle escort services are designed to ensure the safe,
            controlled, and uninterrupted movement of personnel, valuables,
            cash consignments, and sensitive cargo. We follow disciplined
            escort procedures and operational planning to minimize risk and
            maintain complete control throughout the journey.
          </p>
        </div>

        {/* Grid Section */}
        <div className="grid grid-cols-1 md:grid-cols-2">

          {/* Image 1 – Route Planning */}
          <div
            className="
              relative w-full
              h-[200px]
              xs:h-[220px]
              sm:h-[260px]
              md:h-[340px]
              lg:h-[380px]
              xl:h-[420px]
            "
          >
            <img
              src="/images/vehicle-escort-planning.jpg"
              alt="Vehicle escort route planning and coordination"
              className="
                w-full h-full object-cover
                object-[50%_45%]
                sm:object-[50%_43%]
                md:object-[50%_42%]
                lg:object-[50%_41%]
                xl:object-[50%_40%]
              "
            />
          </div>

          {/* Text Block 1 */}
          <div
            className="
              bg-black text-white
              px-4 py-7
              sm:px-7 sm:py-10
              md:px-10 md:py-12
              lg:px-12 lg:py-14
              flex flex-col justify-center
            "
          >
            <h3 className="text-sm sm:text-lg font-bold uppercase mb-3 sm:mb-4">
              Route Planning & Risk Assessment
            </h3>

            <p className="text-white/90 text-sm sm:text-base leading-relaxed">
              Each escort assignment begins with a detailed route analysis and
              risk assessment. Our team evaluates traffic conditions, threat
              exposure, alternate routes, and timing to develop a secure
              movement plan that reduces vulnerability and ensures smooth
              execution.
            </p>
          </div>

          {/* Text Block 2 */}
          <div
            className="
              bg-black text-white
              px-4 py-7
              sm:px-7 sm:py-10
              md:px-10 md:py-12
              lg:px-12 lg:py-14
              flex flex-col justify-center
              order-2 md:order-none
            "
          >
            <h3 className="text-sm sm:text-lg font-bold uppercase mb-3 sm:mb-4">
              Convoy Control & Real-Time Coordination
            </h3>

            <p className="text-white/90 text-sm sm:text-base leading-relaxed">
              Our escort personnel maintain disciplined convoy formation and
              continuous communication throughout transit. With real-time
              monitoring, situational awareness, and rapid response
              capabilities, we ensure immediate action in case of delays,
              threats, or route changes—maintaining security and continuity at
              all times.
            </p>
          </div>

          {/* Image 2 – Convoy Operation */}
          <div
            className="
              relative w-full
              h-[200px]
              xs:h-[220px]
              sm:h-[260px]
              md:h-[340px]
              lg:h-[380px]
              xl:h-[420px]
              order-1 md:order-none
            "
          >
            <img
              src="/images/vehicle-escort-convoy.jpg"
              alt="Vehicle escort convoy operation"
              className="
                w-full h-full object-cover
                object-[50%_36%]
                sm:object-[50%_34%]
                md:object-[50%_33%]
                lg:object-[50%_32%]
                xl:object-[50%_30%]
              "
            />
          </div>

        </div>
      </div>
    </section>
  );
}
