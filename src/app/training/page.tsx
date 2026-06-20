"use client";

import Image from "next/image";

export default function TrainingPage() {
  return (
    <main className="w-full overflow-x-hidden bg-white dark:bg-[#020617] transition-colors duration-300">

      {/* ===== HERO SECTION ===== */}
      <section className="bg-[#020617] text-white py-10 sm:py-14 md:py-20 min-h-[240px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <h1
            className="
              font-bold
              text-[22px]
              sm:text-3xl
              md:text-4xl
              lg:text-5xl
              leading-tight
              mb-4
            "
          >
            Security Training Program
          </h1>

          <p
            className="
              max-w-3xl
              mx-auto
              text-gray-300
              text-[13px]
              sm:text-sm
              md:text-base
              leading-relaxed
            "
          >
            At JSS Security Services, we believe effective security begins with
            disciplined, professional, and continuous training of our personnel.
          </p>
        </div>
      </section>

      {/* ===== TRAINING OVERVIEW ===== */}
      <section className="py-10 sm:py-14 md:py-20">
        <div
          className="
            max-w-7xl
            mx-auto
            px-4
            sm:px-6
            grid
            gap-10
            lg:grid-cols-2
            items-center
          "
        >
          {/* TEXT */}
          <div className="text-center lg:text-left">
            <h2
              className="
                font-bold
                text-lg
                sm:text-xl
                md:text-2xl
                lg:text-3xl
                mb-4
                text-gray-900
                dark:text-white
              "
            >
              Professional & Certified Training
            </h2>

            <p
              className="
                text-[13px]
                sm:text-sm
                md:text-base
                leading-relaxed
                mb-4
                text-gray-700
                dark:text-gray-300
              "
            >
              Our structured training programs are designed as per industry
              standards and real-world operational requirements. Every security
              guard is trained to respond with discipline, alertness, and
              responsibility.
            </p>

            <p
              className="
                text-[13px]
                sm:text-sm
                md:text-base
                leading-relaxed
                text-gray-700
                dark:text-gray-300
              "
            >
              Training focuses on physical fitness, emergency handling,
              communication skills, legal awareness, and ethical conduct.
            </p>
          </div>

          {/* IMAGE */}
          <div
            className="
              relative
              w-full
              h-[220px]
              sm:h-[260px]
              md:h-[320px]
              lg:h-[380px]
              rounded-xl
              overflow-hidden
              shadow-lg
            "
          >
            <Image
              src="/images/bank-security-branch.jpg"
              alt="Security Guard Training"
              fill
              sizes="(max-width: 640px) 100vw,
                     (max-width: 1024px) 50vw,
                     40vw"
              className="object-cover"
              priority
            />
          </div>
        </div>
      </section>

      {/* ===== TRAINING MODULES ===== */}
      <section className="py-10 sm:py-14 md:py-20 bg-gray-50 dark:bg-[#020617]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2
            className="
              text-center
              font-bold
              text-lg
              sm:text-xl
              md:text-2xl
              lg:text-3xl
              mb-10
              text-gray-900
              dark:text-white
            "
          >
            Our Training Modules
          </h2>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ["Physical Fitness Training", "Strength, stamina, agility, and endurance development."],
              ["Security Procedures", "Access control, patrolling, surveillance & reporting."],
              ["Emergency Response", "Fire safety, first aid & evacuation handling."],
              ["Weapon Handling", "Safe handling with legal compliance (if applicable)."],
              ["Soft Skills & Conduct", "Professional behavior and communication skills."],
              ["Legal & Ethical Awareness", "Understanding laws, duties, and ethical conduct."],
            ].map(([title, desc]) => (
              <div
                key={title}
                className="
                  p-6
                  rounded-xl
                  border
                  transition
                  hover:-translate-y-1
                  hover:shadow-xl
                  bg-white
                  dark:bg-[#0b1220]
                  border-gray-200
                  dark:border-white/10
                "
              >
                <h3
                  className="
                    font-semibold
                    mb-2
                    text-sm
                    sm:text-base
                    text-gray-900
                    dark:text-white
                  "
                >
                  {title}
                </h3>

                <p
                  className="
                    text-[13px]
                    sm:text-sm
                    leading-relaxed
                    text-gray-600
                    dark:text-gray-400
                  "
                >
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TRAINING STANDARDS ===== */}
      <section className="py-10 sm:py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <h2
            className="
              font-bold
              text-lg
              sm:text-xl
              md:text-2xl
              lg:text-3xl
              mb-8
              text-gray-900
              dark:text-white
            "
          >
            Our Training Standards
          </h2>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              ["Government Guidelines", "Training aligned with national security regulations."],
              ["Continuous Skill Upgrade", "Regular refresher programs & evaluations."],
              ["Real-World Simulations", "Practical drills based on actual security scenarios."],
            ].map(([title, desc]) => (
              <div
                key={title}
                className="
                  p-6
                  rounded-xl
                  border
                  transition
                  hover:shadow-md
                  bg-white
                  dark:bg-[#0b1220]
                  border-gray-200
                  dark:border-white/10
                "
              >
                <h3
                  className="
                    font-semibold
                    mb-2
                    text-sm
                    sm:text-base
                    text-gray-900
                    dark:text-white
                  "
                >
                  {title}
                </h3>

                <p
                  className="
                    text-[13px]
                    sm:text-sm
                    text-gray-600
                    dark:text-gray-400
                  "
                >
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
