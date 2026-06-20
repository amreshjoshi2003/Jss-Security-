"use client";

import Image from "next/image";

export default function OurClientsPage() {
  const clients = [
    { name: "Raymond", tag: "Lifestyle & Apparel", logo: "/images/clients/raymond.png" },
    { name: "Tanishq", tag: "Jewellery Brand", logo: "/images/clients/tanishq.png" },
    { name: "Hero", tag: "Automobile Leader", logo: "/images/clients/hero.png" },
    { name: "Honda", tag: "Two-Wheeler Major", logo: "/images/clients/honda.png" },
    { name: "Macawber", tag: "Industrial Solutions", logo: "/images/clients/macawber-beekay.png" },
    { name: "NTPC", tag: "Public Sector Power", logo: "/images/clients/ntpc.png" },
    { name: "Central Coop Bank", tag: "Banking Sector", logo: "/images/clients/central-cooperative-bank.jpg" },
    { name: "Indian Bank", tag: "National Bank", logo: "/images/clients/indian-bank.jpg" },
    { name: "Panorama Group", tag: "Real Estate Group", logo: "/images/clients/panorama-group.png" },
    { name: "Patanjali", tag: "FMCG Brand", logo: "/images/clients/patanjali.png" },
  ];

  return (
    <section className="bg-white py-14 sm:py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* HEADER */}
        <div className="max-w-3xl mb-10 sm:mb-12 md:mb-14">
          <p className="text-[11px] sm:text-xs tracking-widest uppercase text-blue-700 font-semibold">
            Our Clients
          </p>

          <h2 className="mt-3 text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 leading-snug">
            Trusted by <span className="text-blue-700">Corporates, Banks & PSUs</span>
          </h2>

          <p className="mt-3 sm:mt-4 text-gray-600 text-xs sm:text-sm md:text-base leading-relaxed">
            We safeguard operations for leading corporate houses, banks,
            and public sector organizations through disciplined manpower
            and structured supervision.
          </p>
        </div>

        {/* CLIENT GRID (NO SCROLL) */}
        <div className="
          grid
          grid-cols-2
          sm:grid-cols-3
          md:grid-cols-4
          lg:grid-cols-5
          gap-4 sm:gap-6 md:gap-8
        ">
          {clients.map((client, index) => (
            <div
              key={index}
              className="
                rounded-xl
                border border-gray-200
                bg-white
                px-4 py-6
                text-center
                hover:border-blue-600
                hover:shadow-md
                transition-all duration-300
              "
            >
              {/* LOGO */}
              <div className="
                w-16 h-16 sm:w-18 sm:h-18 md:w-20 md:h-20
                mx-auto
                rounded-full
                bg-gray-50
                flex items-center justify-center
                shadow-inner
              ">
                <Image
                  src={client.logo}
                  alt={client.name}
                  width={64}
                  height={64}
                  className="object-contain"
                  unoptimized
                />
              </div>

              {/* NAME */}
              <p className="mt-3 text-xs sm:text-sm font-semibold text-gray-900">
                {client.name}
              </p>

              {/* TAG */}
              <p className="mt-1 text-[10px] sm:text-xs text-gray-500">
                {client.tag}
              </p>
            </div>
          ))}
        </div>

        {/* FOOTER NOTE */}
        <div className="mt-10 sm:mt-12 md:mt-14 border-t pt-5 sm:pt-6">
          <p className="text-gray-500 text-xs sm:text-sm md:text-base max-w-4xl">
            Our long-term partnerships are built on reliability, preventive
            security planning, and responsive supervision — ensuring safety,
            compliance, and peace of mind.
          </p>
        </div>

      </div>
    </section>
  );
}
