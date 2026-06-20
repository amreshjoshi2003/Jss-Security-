"use client";

import React from "react";
import Link from "next/link";
import {
  MapPin,
  Mail,
  Phone,
  Facebook,
  Instagram,
  Dot,
} from "lucide-react";

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#020617] text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div
          className="
            grid grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-4
            gap-10
            text-center sm:text-left
          "
        >

          {/* ABOUT */}
          <div>
            <h4 className="text-white font-semibold mb-4 flex items-center justify-center sm:justify-start gap-2">
              <Dot className="text-red-500" />
              ABOUT US
            </h4>

            <p className="text-sm leading-relaxed max-w-sm mx-auto sm:mx-0">
              Jagadhar Security Services Private Limited provides reliable
              security solutions for events, offices, institutions, and
              private clients with discipline and professionalism.
            </p>

            <div className="flex gap-4 mt-6 justify-center sm:justify-start">
              <a
                href="https://www.instagram.com/JAGADHAR_SECURITY_2003"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://www.facebook.com/share/1CPJSDEHJx/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition"
              >
                <Facebook size={18} />
              </a>
            </div>
          </div>

          {/* COMPANY */}
          <div>
            <h4 className="text-white font-semibold mb-4 flex items-center justify-center sm:justify-start gap-2">
              <Dot className="text-red-500" />
              OUR COMPANY
            </h4>

            <ul className="space-y-3 text-sm">
              {[
                { name: "Home", href: "/" },
                { name: "About Us", href: "/about" },
                { name: "Services", href: "/services" },
                { name: "Training", href: "/training" },
                { name: "Our Team", href: "/team" },
              ].map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="hover:text-white transition"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* SERVICES */}
          <div>
            <h4 className="text-white font-semibold mb-4 flex items-center justify-center sm:justify-start gap-2">
              <Dot className="text-red-500" />
              OUR SERVICES
            </h4>

            <ul className="space-y-3 text-sm">
              {[
                { name: "Event Security", href: "/services/event-security" },
                { name: "Office Security", href: "/services/office-security" },
                { name: "Personal Security", href: "/services/personal-security" },
                { name: "Bank Security", href: "/services/bank-security" },
                { name: "Vehicle Escort", href: "/services/vehicle-escort" },
                { name: "Gunman Security", href: "/services/gunman-security" },
              ].map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="hover:text-white transition"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <div className="flex items-center justify-center sm:justify-start gap-2 mb-4">
              <img
                src="/images/JSS-LOGO.png"
                alt="Jagadhar Security"
                className="h-8"
              />
              <span className="text-white font-semibold text-sm leading-tight">
                JAGADHAR SECURITY SERVICES PVT. LTD.
              </span>
            </div>

            <ul className="space-y-4 text-sm">
              <li className="flex items-start justify-center sm:justify-start gap-3">
                <MapPin size={16} className="text-blue-500 mt-1" />
                <span className="leading-relaxed">
                  Manjhali Chowk, Madhubani Bazar,
                  <br />
                  Purnea, Bihar – 854301
                </span>
              </li>

              <li className="flex items-center justify-center sm:justify-start gap-3">
                <Mail size={16} className="text-blue-500" />
                <a
                  href="mailto:jss.p.ltd@gmail.com"
                  className="hover:text-white transition"
                >
                  jss.p.ltd@gmail.com
                </a>
              </li>

              <li className="flex items-center justify-center sm:justify-start gap-3">
                <Phone size={16} className="text-blue-500" />
                <a href="tel:9835494131" className="hover:text-white transition">
                  9835494131
                </a>
                <span>,</span>
                <a href="tel:9973750329" className="hover:text-white transition">
                  9973750329
                </a>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="border-t border-white/10 text-center py-4 text-xs sm:text-sm text-gray-400 px-4">
        © {new Date().getFullYear()} Jagadhar Security Services Pvt. Ltd.
      </div>
    </footer>
  );
};

export default Footer;
