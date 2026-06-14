import type { Metadata } from "next";
import { Playfair_Display, Outfit } from "next/font/google";
import "./globals.css";

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Aura Botanica | High-End Ornamental Plants",
  description: "Sculptural living decor cultivated for your space.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfairDisplay.variable} ${outfit.variable} h-full antialiased smooth-scroll`}
    >
      <body className="min-h-full flex flex-col bg-botanical-bg text-botanical-text selection:bg-botanical-accent/20 selection:text-botanical-text font-sans">
        {children}
      </body>
    </html>
  );
}
