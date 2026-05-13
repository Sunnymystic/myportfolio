import type { Metadata } from "next";
import { Inter, Fraunces, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  style: ["normal", "italic"],
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sunny Dogra — Product Owner | Travel & Media Domain Expert",
  description:
    "12+ years bridging business and technology across Travel, Airlines, GDS, and Print Media. Certified SAFe6 Product Owner / Product Manager.",
  keywords: [
    "Product Owner",
    "Product Manager",
    "Business Analyst",
    "Travel",
    "Airlines",
    "GDS",
    "Amadeus",
    "TPF",
    "SAFe",
    "Capgemini",
  ],
  authors: [{ name: "Sunny Dogra" }],
  openGraph: {
    title: "Sunny Dogra — Product Owner",
    description:
      "Bridging business and technology across Travel, Airlines & Media for 12+ years.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${display.variable} ${mono.variable}`}
    >
      <body className="bg-ink-950 text-white antialiased">{children}</body>
    </html>
  );
}
