import "./globals.css";
import type { Metadata } from "next";
import { Great_Vibes, Dancing_Script, Poppins, Inter } from "next/font/google";

const greatVibes = Great_Vibes({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-logo",
  display: "swap",
});

const dancingScript = Dancing_Script({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-detail",
  display: "swap",
});

export const metadata: Metadata = {
  title: "BlessCraft LK - Handcrafted Decor & Gifts",
  description:
    "Sri Lankan handmade decor brand specializing in blessing items, cement decor, potti crafts, home decoration, and custom handmade creations.",
  openGraph: {
    title: "BlessCraft LK - Handcrafted Decor & Gifts",
    description:
      "Sri Lankan handmade decor brand specializing in blessing items, cement decor, potti crafts, home decoration, and custom handmade creations.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${greatVibes.variable} ${dancingScript.variable} ${poppins.variable} ${inter.variable} font-body antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
