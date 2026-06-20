"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Download,
  Diamond,
  HandHeart,
  Shield,
  Award,
  Handshake,
  BadgeCheck,
} from "lucide-react";

const services = [
  { label: "Office Security", href: "/services/office-security" },
  { label: "Personal Security", href: "/services/personal-security" },
  { label: "Event Security", href: "/services/event-security" },
  { label: "Bank Security", href: "/services/bank-security" },
];

const values = [
  { label: "Commitment", icon: Diamond },
  { label: "Value", icon: HandHeart },
  { label: "Compassion", icon: Shield },
  { label: "Excellence", icon: Award },
  { label: "Team Work", icon: Handshake },
  { label: "Ethnicity", icon: BadgeCheck },
];

export default function FacilityDetails() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const text = encodeURIComponent(
      `Hello JSS Security,

I am interested in your security services.

Name: ${name}
Message: ${message}`
    );

    window.open(`https://wa.me/919973750329?text=${text}`, "_blank");
  };

  return (
    <section className="w-full bg-white py-10 sm:py-14 lg:py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">

          {/* ===== LEFT CONTENT ===== */}
          <div className="lg:col-span-2 space-y-10">

            {/* RESPONSIVE IMAGE */}
            <div className="relative w-full aspect-[16/9] sm:aspect-[3/1] md:aspect-[16/7] rounded-lg overflow-hidden">
              <Image
                src="/images/event-security.jpg"
                alt="Event Security"
                fill
                className="object-cover"
                priority
              />
            </div>

            {/* VALUES */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6">
              {values.map(({ label, icon: Icon }) => (
                <div
                  key={label}
                  className="bg-gray-50 border border-gray-200 rounded-lg p-5 sm:p-7 text-center"
                >
                  <Icon
                    size={30}
                    strokeWidth={1.5}
                    className="mx-auto mb-3 text-blue-700"
                  />
                  <p className="font-medium text-gray-900 text-sm sm:text-base">
                    {label}
                  </p>
                </div>
              ))}
            </div>

          </div>

          {/* ===== SIDEBAR ===== */}
          <aside className="space-y-8 w-full">

            {/* SERVICES */}
            <div className="border border-gray-200 rounded-lg p-5 sm:p-6">
              {services.map((service) => (
                <Link
                  key={service.label}
                  href={service.href}
                  className="flex items-center justify-between w-full p-4 mb-3 rounded-md bg-gray-50 text-gray-800 text-sm sm:text-base font-medium transition hover:bg-blue-600 hover:text-white"
                >
                  <span className="truncate">{service.label}</span>
                  <ArrowRight size={18} />
                </Link>
              ))}
            </div>

            {/* DOWNLOAD */}
            <div className="border border-gray-200 rounded-lg p-5 sm:p-6">
              <h3 className="font-semibold mb-4 text-gray-900 uppercase text-sm">
                Download
              </h3>

              <a
                href="/pdf/jss-brochure.pdf"
                download
                className="flex items-center justify-between w-full mb-3 py-3 px-4 rounded-md bg-[#020617] text-white text-sm hover:bg-blue-700 transition"
              >
                Download Our Brochure
                <Download size={18} />
              </a>

              <a
                href="/pdf/company-details.pdf"
                download
                className="flex items-center justify-between w-full py-3 px-4 rounded-md bg-[#020617] text-white text-sm hover:bg-blue-700 transition"
              >
                Company Details
                <Download size={18} />
              </a>
            </div>

            {/* CONTACT FORM */}
            <div className="bg-[#0b1220] text-white rounded-lg p-5 sm:p-6">
              <h3 className="font-semibold text-base sm:text-lg mb-2 uppercase">
                Get In Touch
              </h3>

              <p className="text-xs sm:text-sm text-gray-400 mb-5">
                For more information please contact us.
              </p>

              <form className="space-y-4" onSubmit={handleSubmit}>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your Name*"
                  className="w-full p-3 text-sm rounded bg-[#020617] border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500"
                />

                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write message*"
                  className="w-full p-3 text-sm rounded bg-[#020617] border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500"
                />

                <button
                  type="submit"
                  className="w-full py-3 rounded-md bg-green-600 text-white text-sm font-medium active:scale-[0.98] transition"
                >
                  SEND ON WHATSAPP
                </button>
              </form>
            </div>

          </aside>
        </div>
      </div>
    </section>
  );
}
