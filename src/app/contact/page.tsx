"use client";

import { useState } from "react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const text = encodeURIComponent(
      `Hello JSS Security,

Name: ${name}
Email: ${email}
Phone: ${phone}
Service Required: ${service}

Message:
${message}`
    );

    window.open(`https://wa.me/919835494131?text=${text}`, "_blank");
  };

  return (
    <main className="bg-white">

      {/* ================= HERO ================= */}
      <section className="bg-[#0b1220] text-white py-14 sm:py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs uppercase tracking-widest text-blue-400 font-semibold">
            Contact Us
          </p>

          <h1 className="mt-3 text-2xl sm:text-3xl md:text-4xl font-bold">
            Let’s Secure What Matters to You
          </h1>

          <p className="mt-4 max-w-3xl text-gray-300 text-sm sm:text-base leading-relaxed">
            JSS Security Services provides professional guarding, event security,
            bank security, and personal protection solutions.  
            Reach out to our team for consultation, deployment planning, or
            immediate assistance.
          </p>
        </div>
      </section>

      {/* ================= MAIN CONTENT ================= */}
      <section className="py-14 sm:py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-12 lg:grid-cols-3">

          {/* ========= LEFT INFO ========= */}
          <div className="lg:col-span-1">
            <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-4">
              Get in Touch
            </h2>

            <p className="text-gray-600 text-sm sm:text-base mb-6 leading-relaxed">
              Our operations team is available to understand your requirements
              and recommend the most effective security solution—tailored to
              your location, risk level, and operational needs.
            </p>

            <ul className="space-y-4 text-sm sm:text-base text-gray-700">
              <li>
                📍 <strong>Address:</strong><br />
                Manjhali Chowk, Madhubani Bazar, Purnea
              </li>

              <li>
                📞 <strong>Call:</strong>{" "}
                <a
                  href="tel:+919835494131"
                  className="text-blue-600 font-semibold hover:underline"
                >
                  +91 98354 94131
                </a>
              </li>

              <li>
                💬 <strong>WhatsApp:</strong>{" "}
                <a
                  href="https://wa.me/919835494131"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-green-600 font-semibold hover:underline"
                >
                  Chat with us
                </a>
              </li>

              <li>
                ✉ <strong>Email:</strong>{" "}
                <a
                  href="mailto:jss.p.ltd@gmail.com"
                  className="text-blue-600 hover:underline"
                >
                  jss.p.ltd@gmail.com
                </a>
              </li>
            </ul>

            {/* Trust Points */}
            <div className="mt-8 space-y-2 text-sm text-gray-600">
              <p>✔ Background-verified security personnel</p>
              <p>✔ Structured supervision & reporting</p>
              <p>✔ 24/7 operational coordination</p>
            </div>
          </div>

          {/* ========= RIGHT FORM ========= */}
          <div className="lg:col-span-2">
            <form
              onSubmit={handleSubmit}
              className="
                border border-gray-200 rounded-xl
                p-6 sm:p-8 md:p-10
                shadow-sm
                space-y-5
              "
            >
              <h3 className="text-lg sm:text-xl font-semibold text-gray-900">
                Request a Callback / Consultation
              </h3>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full border rounded-md px-4 py-3 text-sm focus:outline-none focus:border-blue-600"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full border rounded-md px-4 py-3 text-sm focus:outline-none focus:border-blue-600"
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full border rounded-md px-4 py-3 text-sm focus:outline-none focus:border-blue-600"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Service Required
                  </label>
                  <select
                    required
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full border rounded-md px-4 py-3 text-sm focus:outline-none focus:border-blue-600"
                  >
                    <option value="">Select a service</option>
                    <option>Office Security</option>
                    <option>Bank Security</option>
                    <option>Event Security</option>
                    <option>Personal Security</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Message
                </label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full border rounded-md px-4 py-3 text-sm focus:outline-none focus:border-blue-600"
                />
              </div>

              <button
                type="submit"
                className="
                  w-full sm:w-auto
                  bg-green-600 text-white
                  px-8 py-3 rounded-md
                  text-sm font-semibold
                  hover:bg-green-700 transition
                "
              >
                Send on WhatsApp
              </button>
            </form>
          </div>

        </div>
      </section>

    </main>
  );
}
