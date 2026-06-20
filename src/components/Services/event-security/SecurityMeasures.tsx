"use client";

export default function SecurityMeasures() {
  return (
    <section className="w-full bg-white py-14 sm:py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Content */}
        <div className="max-w-3xl mb-10 sm:mb-12 md:mb-14">
          <h2 className="text-xs sm:text-sm font-semibold tracking-widest uppercase text-gray-800">
            Comprehensive Security Planning
          </h2>

          <p className="mt-4 text-sm sm:text-base text-gray-700 leading-relaxed">
            Our event security solutions are designed with precision,
            professionalism, and accountability at every stage. From
            pre-event risk assessment to on-ground execution and post-event
            coordination, we deliver seamless security coverage—allowing
            organizers to focus on delivering a successful and stress-free
            event experience.
          </p>
        </div>

       
        <div className="grid grid-cols-1 md:grid-cols-2">
          
          <div className="relative h-[220px] sm:h-[260px] md:h-[340px] lg:h-[360px]">
            <img
              src="/images/event-security-crowd.jpg"
              alt="Event crowd management"
              className="w-full h-full object-cover object-top"
            />
          </div>

          {/* Text Block 1 */}
          <div className="bg-black text-white px-6 py-8 sm:p-8 md:p-10 flex flex-col justify-center">
            <h3 className="text-base sm:text-lg font-bold uppercase mb-3 sm:mb-4">
              Event Coverage Without Limits
            </h3>

            <p className="text-white/90 text-sm sm:text-base leading-relaxed">
              We provide tailored security solutions for events of every
              scale—corporate functions, private celebrations, public
              gatherings, and high-profile programs. Our team adapts quickly
              to the environment, ensuring controlled access, crowd safety,
              and uninterrupted operations throughout the event.
            </p>
          </div>

          {/* Text Block 2 */}
          <div className="bg-black text-white px-6 py-8 sm:p-8 md:p-10 flex flex-col justify-center order-2 md:order-none">
            <h3 className="text-base sm:text-lg font-bold uppercase mb-3 sm:mb-4">
              Trained, Disciplined, and Accountable
            </h3>

            <p className="text-white/90 text-sm sm:text-base leading-relaxed">
              Our personnel are selected through a strict screening process
              and trained in crowd management, emergency response, and
              professional conduct. Each officer represents authority with
              respect—maintaining calm, control, and clear communication at
              all times.
            </p>
          </div>

          {/* Image 2 */}
          <div className="relative h-[220px] sm:h-[260px] md:h-[340px] lg:h-[360px] order-1 md:order-none">
            <img
              src="/images/event-security-control-room.jpg"
              alt="Security operations and monitoring"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
