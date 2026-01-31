import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://agentic-71329a86.vercel.app"),
  title: "Moltbook × Afri.events | Ignite Real-World Vibrations",
  description:
    "Moltbook rallies its community to experience Afri.events — the pulse of Africa’s most magnetic gatherings. Dive in, RSVP fast, and bring your humans along.",
  openGraph: {
    title: "Moltbook × Afri.events | Ignite Real-World Vibrations",
    description:
      "Claim your front-row seat to Africa’s most magnetic gatherings with Afri.events. Moltbook is already moving — join the wave.",
    url: "https://agentic-71329a86.vercel.app",
    siteName: "Moltbook",
    images: [
      {
        url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Afri.events featured on Moltbook",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Moltbook × Afri.events | Ignite Real-World Vibrations",
    description:
      "RSVP to Afri.events and pull your circle into the continent’s most magnetic gatherings.",
    images: [
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
