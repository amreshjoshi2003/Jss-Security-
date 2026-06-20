"use client";

import Link from "next/link";

export default function Hero() {
  const whatsappMessage = encodeURIComponent(
    `Hello JSS Security Team,

I came across your Facility Management & Security Services and would like to know more.

Service Required: Facility Management
Purpose: Business / Commercial Security

Please guide me with details and next steps.

Thank you.`
  );

  return (
    <section
      className="
        relative w-full overflow-hidden
        pt-[160px] lg:pt-[180px]
        pb-24 lg:pb-32
        bg-[#020617]
      "
    >
      {/* Background */}
      <div
        className="
          absolute inset-0 bg-cover bg-center
          scale-105
          transition-transform duration-[3000ms] ease-out
          hover:scale-[1.08]
        "
        style={{ backgroundImage: "url('/security-man.png')" }}
      />
      <div className="absolute inset-0 bg-black/75" />

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          {/* LEFT CONTENT */}
          <div className="text-white max-w-xl animate-[fadeUp_0.8s_ease-out]">
            <p className="text-xs tracking-widest uppercase text-blue-500 mb-5">
              Trusted Security & Facility Services
            </p>

            <h1 className="text-4xl lg:text-5xl xl:text-6xl font-semibold leading-tight">
              Facility Management
              <span className="block text-blue-600 mt-2">
                Solutions
              </span>
            </h1>

            <p className="mt-7 text-base lg:text-lg text-gray-300 leading-relaxed">
              Reliable facility management and professional security services
              built to ensure safety, discipline, and uninterrupted operations
              for commercial and institutional environments.
            </p>

            {/* Breadcrumb */}
            <div className="mt-7 text-base lg:text-lg text-gray-300 leading-relaxed">
              <Link href="/" className="hover:text-white transition">
                Home
              </Link>
              <span className="mx-2">/</span>
              <span>Facility Management</span>
            </div>

            {/* CTA */}
            <div className="mt-12 flex gap-5">
              <a
                href="tel:+919973750329"
                className="
                  px-9 py-3.5 text-sm font-medium
                  bg-blue-600 text-white
                  transition-all duration-300
                  hover:bg-blue-700
                  hover:-translate-y-0.5
                  hover:shadow-lg hover:shadow-blue-600/30
                "
              >
                Call Now
              </a>

              <a
                href={`https://wa.me/919973750329?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  px-9 py-3.5 text-sm font-medium
                  border border-green-500 text-green-500
                  transition-all duration-300
                  hover:bg-green-500 hover:text-white
                  hover:-translate-y-0.5
                  hover:shadow-lg hover:shadow-green-500/20
                "
              >
                WhatsApp Now
              </a>
            </div>
          </div>

          {/* RIGHT CONTENT */}
          <div className="hidden lg:flex flex-col gap-8 animate-[fadeUp_1s_ease-out]">

            {/* Stats */}
            <div className="grid grid-cols-3 gap-5">
              {[
                ["10+", "Years Experience"],
                ["500+", "Trained Staff"],
                ["24/7", "Active Support"],
              ].map(([value, label]) => (
                <div
                  key={label}
                  className="
                    bg-[#0b1220]/80 p-6 text-center
                    border border-gray-700
                    transition-all duration-300
                    hover:border-blue-500/50
                    hover:-translate-y-1
                    hover:shadow-md hover:shadow-black/40
                  "
                >
                  <p className="text-2xl font-semibold text-blue-500">
                    {value}
                  </p>
                  <p className="text-xs text-gray-300 mt-2">
                    {label}
                  </p>
                </div>
              ))}
            </div>

            {/* Trust Box */}
            <div className="bg-[#0b1220]/70 p-7 border border-gray-700">
              <ul className="space-y-3 text-sm text-gray-200">
                <li>✓ Background-verified personnel</li>
                <li>✓ Rapid emergency response teams</li>
                <li>✓ Compliance with safety standards</li>
              </ul>
            </div>

            {/* Emergency Box */}
            <div className="bg-[#0b1220]/80 p-7 border border-blue-500/30">
              <p className="text-sm text-gray-300 mb-4">
                Emergency Support
              </p>

              <div className="flex flex-col gap-2 text-sm font-medium">
                <a
                  href="tel:+919973750329"
                  className="text-blue-500 hover:underline"
                >
                  Call Immediately
                </a>
                <a
                  href={`https://wa.me/919973750329?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-green-500 hover:underline"
                >
                  WhatsApp Emergency
                </a>
              </div>

              <p className="mt-4 text-xs text-gray-400">
                Available 24/7 · Quick Deployment
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
