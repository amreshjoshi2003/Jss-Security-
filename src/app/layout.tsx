import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "JSS Security Services",
    template: "%s | JSS Security Services",
  },
  description:
    "JSS Security Services offers professional security solutions including event security, personal security, office security, and bank security with trained and reliable personnel.",
  keywords: [
    "JSS Security",
    "Security Services",
    "Event Security",
    "Personal Security",
    "Office Security",
    "Bank Security",
    "Security Guard Agency",
  ],
  icons: {
    icon: "/images/JSS-LOGO.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
