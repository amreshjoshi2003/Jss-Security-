"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [mobileServices, setMobileServices] = useState(false);

  const whatsappMessage = encodeURIComponent(
    `Hello JSS Security Team,

I am interested in your security services and would like to get more information.

Please guide me with details and next steps.

Thank you.`
  );

  return (
    <header className="w-full">
      {/* ===== TOP INFO BAR ===== */}
      <div className="bg-[#020b2d] text-white text-xs sm:text-sm">
        <div className="max-w-7xl mx-auto px-4 py-2 flex justify-between items-center">
          <div className="flex gap-4">
            <a
              href="https://www.facebook.com/share/1CPJSDEHJx/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-400 transition"
            >
              Facebook
            </a>

            <a
              href="https://www.instagram.com/jagadhar_security_2003/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-400 transition"
            >
              Instagram
            </a>
          </div>

          <div className="hidden sm:flex gap-6 items-center">
            <span>📍 Manjhali Chowk, Madhubani Bazar, Purnea</span>
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=jss.p.ltd@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-400 transition"
            >
              ✉ jss.p.ltd@gmail.com
            </a>
          </div>
        </div>
      </div>

      {/* ===== MAIN NAVBAR ===== */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          {/* LOGO */}
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/images/JSS-LOGO.png"
              alt="JSS Security Services Logo"
              width={44}
              height={44}
              className="object-contain"
              priority
            />
            <div className="leading-tight">
              <p className="text-lg sm:text-xl font-extrabold text-blue-700">
                Jagadhar
              </p>
              <p className="text-[10px] sm:text-xs font-semibold tracking-widest text-gray-600">
                SECURITY SERVICES
              </p>
            </div>
          </Link>

          {/* ===== DESKTOP NAV ===== */}
          <nav className="hidden md:flex gap-8 text-sm font-semibold text-gray-800">
            <Link href="/about" className="hover:text-blue-700 transition">
              ABOUT COMPANY
            </Link>

            <div className="relative group">
              <Link href="/services" className="hover:text-blue-700 transition">
                SERVICES
              </Link>

              <div
                className="absolute left-1/2 top-full mt-5 w-[720px] -translate-x-1/2
                bg-white border rounded-xl shadow-2xl
                opacity-0 invisible translate-y-3
                group-hover:opacity-100 group-hover:visible group-hover:translate-y-0
                transition-all duration-200"
              >
                <div className="grid grid-cols-3 gap-4 p-6">
                  {[
                    ["Event Security", "/services/event-security"],
                    ["Bank Security", "/services/bank-security"],
                    ["Office Security", "/services/office-security"],
                    ["Gunman Security", "/services/gunman-security"],
                    ["Personal Security", "/services/personal-security"],
                    ["Vehicle Escort", "/services/vehicle-escort"],
                  ].map(([name, link]) => (
                    <Link
                      key={name}
                      href={link}
                      className="rounded-lg border px-4 py-4 hover:border-blue-600 hover:bg-blue-50 transition"
                    >
                      <p className="font-semibold text-gray-800">{name}</p>
                      <p className="text-xs text-gray-500 mt-1">
                        Trained & Verified Staff
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Link href="/clients" className="hover:text-blue-700 transition">
              OUR CLIENTS
            </Link>

            {/* ✅ ADDED HERE */}
            <Link href="/team" className="hover:text-blue-700 transition">
              OUR TEAM
            </Link>

            <Link href="/contact" className="hover:text-blue-700 transition">
              CONTACT US
            </Link>
          </nav>

          {/* EMERGENCY – DESKTOP */}
          <div className="hidden md:block text-right">
            <p className="text-xs font-semibold text-gray-600 mb-1">
              For Emergency!
            </p>
            <a
              href={`https://wa.me/919835494131?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-md bg-green-500 px-5 py-2 text-xs font-semibold text-white hover:bg-green-600 transition"
            >
              WhatsApp Now
            </a>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-2xl text-gray-700"
          >
            ☰
          </button>
        </div>

        {/* ===== MOBILE MENU ===== */}
        {open && (
          <div className="md:hidden bg-white border-t px-4 py-4 space-y-3 text-sm font-semibold text-gray-800">
            <Link href="/" onClick={() => setOpen(false)} className="block">
              Home
            </Link>
            <Link href="/about" onClick={() => setOpen(false)} className="block">
              About Us
            </Link>

            <button
              onClick={() => setMobileServices(!mobileServices)}
              className="w-full flex justify-between items-center"
            >
              <span>Services</span>
              <span>{mobileServices ? "−" : "+"}</span>
            </button>

            {mobileServices && (
              <div className="ml-4 mt-2 flex flex-col gap-2 border-l pl-4">
                <Link href="/services/event-security" onClick={() => setOpen(false)}>Event Security</Link>
                <Link href="/services/bank-security" onClick={() => setOpen(false)}>Bank Security</Link>
                <Link href="/services/office-security" onClick={() => setOpen(false)}>Office Security</Link>
                <Link href="/services/gunman-security" onClick={() => setOpen(false)}>Gunman Security</Link>
                <Link href="/services/personal-security" onClick={() => setOpen(false)}>Personal Security</Link>
                <Link href="/services/vehicle-escort" onClick={() => setOpen(false)}>Vehicle Escort</Link>
              </div>
            )}

            <Link href="/clients" onClick={() => setOpen(false)} className="block">
              Our Clients
            </Link>

            <Link href="/team" onClick={() => setOpen(false)} className="block">
              Our Team
            </Link>

            <Link href="/contact" onClick={() => setOpen(false)} className="block">
              Contact Us
            </Link>

            <div className="pt-3 border-t">
              <a
                href={`https://wa.me/919973750329?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-center bg-green-500 text-white px-4 py-3 rounded-md font-semibold"
              >
                WhatsApp Now
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
