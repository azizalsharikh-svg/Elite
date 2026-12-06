import type { Metadata } from "next";
import { Jost, IBM_Plex_Sans_Arabic } from "next/font/google";
import "./globals.css";

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["400", "500", "600", "800"],
  display: "swap",
});

const plexArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-plex-arabic",
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Elite Swim Academy · Kuwait",
  description: "Swimming for children aged 3 to 12. Three pools. One standard. Built for the water.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" dir="ltr" className={`${jost.variable} ${plexArabic.variable}`}>
      <body>{children}</body>
    </html>
  );
}
