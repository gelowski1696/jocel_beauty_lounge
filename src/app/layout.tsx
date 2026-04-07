import type { Metadata } from "next";
import {
  Playfair_Display,
  Cormorant_Garamond,
  Manrope,
} from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Jocel Beauty Lounge | Hair · Nails · Lashes · Skin",
  description:
    "Your sanctuary for beauty in Metro Manila. Expert hair styling, nail art, lash extensions, and skin treatments. Book your appointment today.",
  keywords: [
    "beauty lounge",
    "hair salon",
    "nail art",
    "lash extensions",
    "facial treatment",
    "Metro Manila",
    "Philippines",
    "Jocel Beauty Lounge",
  ],
  openGraph: {
    title: "Jocel Beauty Lounge | Where Beauty Meets Artistry",
    description:
      "Hair · Nails · Lashes · Skin — Your sanctuary for beauty in Metro Manila.",
    type: "website",
    locale: "en_PH",
    siteName: "Jocel Beauty Lounge",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jocel Beauty Lounge",
    description: "Where beauty meets artistry — Hair · Nails · Lashes · Skin",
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
      className={`${playfair.variable} ${cormorant.variable} ${manrope.variable}`}
    >
      <body className="bg-warm-white text-charcoal antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
