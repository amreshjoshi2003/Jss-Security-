"use client";

export default function SecurityMeasures() {
  return (
    <section className="w-full bg-white py-14 sm:py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Content */}
        <div className="max-w-3xl mb-10 sm:mb-12 md:mb-14">
          <h2 className="text-xs sm:text-sm font-semibold tracking-widest uppercase text-gray-800">
            Bank Security Framework
          </h2>

          <p className="mt-4 text-sm sm:text-base text-gray-700 leading-relaxed">
            Our bank security services are built on strict compliance,
            disciplined operations, and continuous vigilance. We work
            closely with banking authorities to implement security
            measures that protect customers, employees, cash assets,
            and infrastructure—while maintaining a calm and professional
            banking environment.
          </p>
        </div>

        
        <div className="grid grid-cols-1 md:grid-cols-2">
          
          {/* Image 1 */}
          <div className="relative h-[220px] sm:h-[260px] md:h-[340px] lg:h-[360px] overflow-hidden bg-black">
            <img
              src="/images/bank-security-branch.jpg"
              alt="Bank branch security"
              className="w-full h-full object-cover object-top"
            />
          </div>

          {/* Text Block 1 */}
          <div className="bg-black text-white px-6 py-8 sm:p-8 md:p-10 flex flex-col justify-center">
            <h3 className="text-base sm:text-lg font-bold uppercase mb-3 sm:mb-4">
              Branch & ATM Protection
            </h3>

            <p className="text-white/90 text-sm sm:text-base leading-relaxed">
              We provide dedicated security personnel for bank branches
              and ATM locations to manage access control, monitor
              surroundings, prevent unauthorized activities, and ensure
              customer safety. Our guards remain alert, visible, and
              responsive at all times.
            </p>
          </div>

          {/* Text Block 2 */}
          <div className="bg-black text-white px-6 py-8 sm:p-8 md:p-10 flex flex-col justify-center order-2 md:order-none">
            <h3 className="text-base sm:text-lg font-bold uppercase mb-3 sm:mb-4">
              Trained & Compliant Security Personnel
            </h3>

            <p className="text-white/90 text-sm sm:text-base leading-relaxed">
              All security staff are professionally trained in banking
              protocols, emergency response, customer interaction, and
              threat handling. Our team operates with discipline,
              integrity, and full compliance with banking and regulatory
              standards.
            </p>
          </div>

          {/* Image 2 (PROFESSIONAL FIX) */}
          <div className="relative h-[220px] sm:h-[260px] md:h-[340px] lg:h-[360px] order-1 md:order-none overflow-hidden bg-black">
            <img
              src="/images/gunman-security-3.jpeg"
              alt="Bank security operations"
              className="w-full h-full object-cover object-[50%_18%]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
