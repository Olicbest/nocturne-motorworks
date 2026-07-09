import type { Metadata } from "next";
import { Instrument_Serif, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jbmono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jbmono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nocturne Motorworks — Rare Cars, After Dark",
  description:
    "A private dealership for collector and performance vehicles. Curated inventory, viewed the way it deserves to be seen.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${instrument.variable} ${inter.variable} ${jbmono.variable}`}>
      <body className="bg-ink text-moonlight font-body antialiased selection:bg-copper/30 selection:text-moonlight">
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
